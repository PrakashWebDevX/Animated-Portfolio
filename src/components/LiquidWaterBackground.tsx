import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useIsTouchDevice } from '../hooks/useIsTouchDevice';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const BASE_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform vec2 texelSize;

  void main() {
    vUv = uv;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const SPLAT_FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform float aspectRatio;
  uniform vec3 color;
  uniform vec2 point;
  uniform float radius;

  void main() {
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    vec3 splat = exp(-dot(p, p) / radius) * color;
    vec3 base = texture2D(uTarget, vUv).xyz;
    gl_FragColor = vec4(base + splat, 1.0);
  }
`;

const ADVECTION_FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform vec2 texelSize;
  uniform float dt;
  uniform float dissipation;

  void main() {
    vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
    vec4 result = texture2D(uSource, coord);
    float decay = 1.0 + dissipation * dt;
    gl_FragColor = result / decay;
  }
`;

const CURL_FRAGMENT = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uVelocity;

  void main() {
    float L = texture2D(uVelocity, vL).y;
    float R = texture2D(uVelocity, vR).y;
    float T = texture2D(uVelocity, vT).x;
    float B = texture2D(uVelocity, vB).x;
    float vorticity = R - L - T + B;
    gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
  }
`;

const VORTICITY_FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uVelocity;
  uniform sampler2D uCurl;
  uniform float curl;
  uniform float dt;

  void main() {
    float L = texture2D(uCurl, vL).x;
    float R = texture2D(uCurl, vR).x;
    float T = texture2D(uCurl, vT).x;
    float B = texture2D(uCurl, vB).x;
    float C = texture2D(uCurl, vUv).x;

    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curl * C;
    force.y *= -1.0;

    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity += force * dt;
    velocity = clamp(velocity, -1000.0, 1000.0);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

const DIVERGENCE_FRAGMENT = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uVelocity;

  void main() {
    float L = texture2D(uVelocity, vL).x;
    float R = texture2D(uVelocity, vR).x;
    float T = texture2D(uVelocity, vT).y;
    float B = texture2D(uVelocity, vB).y;
    vec2 C = texture2D(uVelocity, vUv).xy;

    if (vL.x < 0.0) L = -C.x;
    if (vR.x > 1.0) R = -C.x;
    if (vT.y > 1.0) T = -C.y;
    if (vB.y < 0.0) B = -C.y;

    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`;

const PRESSURE_FRAGMENT = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;

  void main() {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    float divergence = texture2D(uDivergence, vUv).x;
    float pressure = (L + R + B + T - divergence) * 0.25;
    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
  }
`;

const GRADIENT_SUBTRACT_FRAGMENT = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;

  void main() {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity.xy -= vec2(R - L, T - B);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

const LIQUID_DISPLAY_FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uDye;
  uniform sampler2D uVelocity;
  uniform float uTime;

  void main() {
    vec2 vel = texture2D(uVelocity, vUv).xy;

    // Compute liquid surface normal from dye gradients for soft reflections & subtle refraction
    float dL = length(texture2D(uDye, vL).rgb);
    float dR = length(texture2D(uDye, vR).rgb);
    float dT = length(texture2D(uDye, vT).rgb);
    float dB = length(texture2D(uDye, vB).rgb);

    vec3 normal = normalize(vec3((dL - dR) * 2.1, (dB - dT) * 2.1, 0.42));
    vec2 refractedUv = clamp(vUv + normal.xy * 0.012, 0.001, 0.999);
    vec3 dye = texture2D(uDye, refractedUv).rgb;

    vec3 lightDir = normalize(vec3(0.4, 0.65, 1.0));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfDir = normalize(lightDir + viewDir);

    float spec = pow(max(dot(normal, halfDir), 0.0), 36.0);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.8);

    // Calm deep black (#050608) base with very subtle ambient water undulation
    float ambientWave =
      sin(vUv.x * 5.0 + uTime * 0.25 + vel.x * 0.01) *
      cos(vUv.y * 4.5 - uTime * 0.2 + vel.y * 0.01);
    vec3 baseVoid = vec3(0.0196, 0.0235, 0.0314) + vec3(0.004, 0.01, 0.022) * max(0.0, ambientWave);

    // Muted midnight blue (#102B50) & deep navy (#163D68) liquid body with controlled intensity
    float dyeStrength = clamp(length(dye), 0.0, 1.0);
    vec3 liquidColor = clamp(dye * 0.55, 0.0, 0.42);

    // Subtle steel blue (#477CA8) rim & very low-intensity cool blue-white reflection
    vec3 steelRim = vec3(0.2784, 0.4863, 0.6588) * fresnel * clamp(dyeStrength * 0.85, 0.0, 0.35) * 0.38;
    vec3 softReflection = vec3(0.58, 0.74, 0.90) * spec * clamp(dyeStrength * 1.1, 0.0, 0.6) * 0.16;

    vec3 finalColor = baseVoid + liquidColor + steelRim + softReflection;
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

function createDoubleFBO(
  width: number,
  height: number,
  type: THREE.TextureDataType,
  filter: THREE.MagnificationTextureFilter
) {
  const options: THREE.RenderTargetOptions = {
    type,
    minFilter: filter,
    magFilter: filter,
    format: THREE.RGBAFormat,
    depthBuffer: false,
    stencilBuffer: false,
  };
  let read = new THREE.WebGLRenderTarget(width, height, options);
  let write = new THREE.WebGLRenderTarget(width, height, options);

  return {
    get read() {
      return read;
    },
    get write() {
      return write;
    },
    swap() {
      const temp = read;
      read = write;
      write = temp;
    },
    dispose() {
      read.dispose();
      write.dispose();
    },
  };
}

export function LiquidWaterBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchDevice();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      return; // Graceful fallback if WebGL is unavailable
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isTouch ? 1.25 : 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const simRes = isTouch ? 96 : 144;
    const dyeRes = isTouch ? 256 : 512;
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const simWidth = Math.max(64, Math.round(simRes * aspect));
    const simHeight = simRes;
    const dyeWidth = Math.max(128, Math.round(dyeRes * aspect));
    const dyeHeight = dyeRes;

    const floatType = THREE.HalfFloatType;
    const velocity = createDoubleFBO(simWidth, simHeight, floatType, THREE.LinearFilter);
    const dye = createDoubleFBO(dyeWidth, dyeHeight, floatType, THREE.LinearFilter);
    const divergence = new THREE.WebGLRenderTarget(simWidth, simHeight, {
      type: floatType,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      format: THREE.RGBAFormat,
      depthBuffer: false,
      stencilBuffer: false,
    });
    const curl = new THREE.WebGLRenderTarget(simWidth, simHeight, {
      type: floatType,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      format: THREE.RGBAFormat,
      depthBuffer: false,
      stencilBuffer: false,
    });
    const pressure = createDoubleFBO(simWidth, simHeight, floatType, THREE.NearestFilter);

    const simTexel = new THREE.Vector2(1 / simWidth, 1 / simHeight);
    const dyeTexel = new THREE.Vector2(1 / dyeWidth, 1 / dyeHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quadGeo = new THREE.PlaneGeometry(2, 2);

    const splatMat = new THREE.ShaderMaterial({
      vertexShader: BASE_VERTEX,
      fragmentShader: SPLAT_FRAGMENT,
      uniforms: {
        texelSize: { value: simTexel },
        uTarget: { value: null },
        aspectRatio: { value: aspect },
        color: { value: new THREE.Vector3() },
        point: { value: new THREE.Vector2() },
        radius: { value: 0.0025 },
      },
    });

    const advectionMat = new THREE.ShaderMaterial({
      vertexShader: BASE_VERTEX,
      fragmentShader: ADVECTION_FRAGMENT,
      uniforms: {
        texelSize: { value: simTexel },
        uVelocity: { value: null },
        uSource: { value: null },
        dt: { value: 0.016 },
        dissipation: { value: 0.98 },
      },
    });

    const curlMat = new THREE.ShaderMaterial({
      vertexShader: BASE_VERTEX,
      fragmentShader: CURL_FRAGMENT,
      uniforms: {
        texelSize: { value: simTexel },
        uVelocity: { value: null },
      },
    });

    const vorticityMat = new THREE.ShaderMaterial({
      vertexShader: BASE_VERTEX,
      fragmentShader: VORTICITY_FRAGMENT,
      uniforms: {
        texelSize: { value: simTexel },
        uVelocity: { value: null },
        uCurl: { value: null },
        curl: { value: 14 },
        dt: { value: 0.016 },
      },
    });

    const divergenceMat = new THREE.ShaderMaterial({
      vertexShader: BASE_VERTEX,
      fragmentShader: DIVERGENCE_FRAGMENT,
      uniforms: {
        texelSize: { value: simTexel },
        uVelocity: { value: null },
      },
    });

    const pressureMat = new THREE.ShaderMaterial({
      vertexShader: BASE_VERTEX,
      fragmentShader: PRESSURE_FRAGMENT,
      uniforms: {
        texelSize: { value: simTexel },
        uPressure: { value: null },
        uDivergence: { value: null },
      },
    });

    const gradientSubtractMat = new THREE.ShaderMaterial({
      vertexShader: BASE_VERTEX,
      fragmentShader: GRADIENT_SUBTRACT_FRAGMENT,
      uniforms: {
        texelSize: { value: simTexel },
        uPressure: { value: null },
        uVelocity: { value: null },
      },
    });

    const displayMat = new THREE.ShaderMaterial({
      vertexShader: BASE_VERTEX,
      fragmentShader: LIQUID_DISPLAY_FRAGMENT,
      uniforms: {
        texelSize: { value: dyeTexel },
        uDye: { value: null },
        uVelocity: { value: null },
        uTime: { value: 0 },
      },
    });

    const quadMesh = new THREE.Mesh(quadGeo, displayMat);
    scene.add(quadMesh);

    const blit = (target: THREE.WebGLRenderTarget | null, material: THREE.ShaderMaterial) => {
      quadMesh.material = material;
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
    };

    const splat = (
      x: number,
      y: number,
      dx: number,
      dy: number,
      color: THREE.Vector3,
      radius: number
    ) => {
      splatMat.uniforms.uTarget.value = velocity.read.texture;
      splatMat.uniforms.aspectRatio.value = window.innerWidth / Math.max(1, window.innerHeight);
      splatMat.uniforms.point.value.set(x, y);
      splatMat.uniforms.color.value.set(dx, dy, 0);
      splatMat.uniforms.radius.value = radius;
      blit(velocity.write, splatMat);
      velocity.swap();

      splatMat.uniforms.uTarget.value = dye.read.texture;
      splatMat.uniforms.color.value.copy(color);
      splatMat.uniforms.radius.value = radius * 1.4;
      blit(dye.write, splatMat);
      dye.swap();
    };

    // Initial calm midnight-blue ripples on load
    splat(0.32, 0.62, 90, 45, new THREE.Vector3(0.03, 0.08, 0.16), 0.004);
    splat(0.72, 0.42, -80, 60, new THREE.Vector3(0.04, 0.11, 0.19), 0.004);

    const pointer = { x: 0.5, y: 0.5, prevX: 0.5, prevY: 0.5, moved: false };
    let lastScrollY = window.scrollY;
    let colorPhase = 0;

    // Muted midnight blue (#102B50) to deep navy (#163D68) with subtle steel-blue tint
    const paletteColor = (phase: number, speedScale: number) => {
      const mixVal = 0.5 + 0.5 * Math.sin(phase);
      const r = THREE.MathUtils.lerp(0.0627, 0.0863, mixVal);
      const g = THREE.MathUtils.lerp(0.1686, 0.2392, mixVal);
      const b = THREE.MathUtils.lerp(0.3137, 0.4078, mixVal);
      return new THREE.Vector3(r * speedScale, g * speedScale, b * speedScale);
    };

    const onMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / Math.max(1, window.innerWidth);
      const ny = 1.0 - e.clientY / Math.max(1, window.innerHeight);
      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x = nx;
      pointer.y = ny;
      pointer.moved = true;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!e.touches.length) return;
      const t = e.touches[0];
      const nx = t.clientX / Math.max(1, window.innerWidth);
      const ny = 1.0 - t.clientY / Math.max(1, window.innerHeight);
      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x = nx;
      pointer.y = ny;
      pointer.moved = true;
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      if (Math.abs(dy) < 3) return;

      const clamped = Math.max(-140, Math.min(140, dy));
      colorPhase += 0.2;
      const sx = 0.22 + ((window.scrollY * 0.0011) % 0.56);
      splat(
        sx,
        clamped > 0 ? 0.18 : 0.82,
        Math.sin(colorPhase) * 55,
        clamped * 1.4,
        paletteColor(colorPhase, 0.28),
        0.0045
      );
    };

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.025, Math.max(0.008, (now - lastTime) / 1000));
      lastTime = now;

      if (pointer.moved) {
        pointer.moved = false;
        const dx = (pointer.x - pointer.prevX) * 3200;
        const dy = (pointer.y - pointer.prevY) * 3200;
        const speed = Math.min(1.1, Math.hypot(dx, dy) / 260);
        if (speed > 0.02) {
          colorPhase += 0.14;
          splat(
            pointer.x,
            pointer.y,
            dx,
            dy,
            paletteColor(colorPhase, 0.22 + speed * 0.25),
            0.0028 + speed * 0.0014
          );
        }
      }

      // 1. Curl & Vorticity confinement
      curlMat.uniforms.uVelocity.value = velocity.read.texture;
      blit(curl, curlMat);

      vorticityMat.uniforms.uVelocity.value = velocity.read.texture;
      vorticityMat.uniforms.uCurl.value = curl.texture;
      vorticityMat.uniforms.dt.value = dt;
      blit(velocity.write, vorticityMat);
      velocity.swap();

      // 2. Divergence
      divergenceMat.uniforms.uVelocity.value = velocity.read.texture;
      blit(divergence, divergenceMat);

      // 3. Pressure Jacobi iterations
      pressureMat.uniforms.uDivergence.value = divergence.texture;
      const iterations = isTouch ? 12 : 18;
      for (let i = 0; i < iterations; i++) {
        pressureMat.uniforms.uPressure.value = pressure.read.texture;
        blit(pressure.write, pressureMat);
        pressure.swap();
      }

      // 4. Gradient subtract
      gradientSubtractMat.uniforms.uPressure.value = pressure.read.texture;
      gradientSubtractMat.uniforms.uVelocity.value = velocity.read.texture;
      blit(velocity.write, gradientSubtractMat);
      velocity.swap();

      // 5. Advect velocity
      advectionMat.uniforms.texelSize.value = simTexel;
      advectionMat.uniforms.uVelocity.value = velocity.read.texture;
      advectionMat.uniforms.uSource.value = velocity.read.texture;
      advectionMat.uniforms.dt.value = dt;
      advectionMat.uniforms.dissipation.value = 0.95;
      blit(velocity.write, advectionMat);
      velocity.swap();

      // 6. Advect dye
      advectionMat.uniforms.texelSize.value = dyeTexel;
      advectionMat.uniforms.uVelocity.value = velocity.read.texture;
      advectionMat.uniforms.uSource.value = dye.read.texture;
      advectionMat.uniforms.dissipation.value = 1.25;
      blit(dye.write, advectionMat);
      dye.swap();

      // 7. Render glossy liquid water surface to screen
      displayMat.uniforms.uDye.value = dye.read.texture;
      displayMat.uniforms.uVelocity.value = velocity.read.texture;
      displayMat.uniforms.uTime.value = now * 0.001;
      blit(null, displayMat);

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      velocity.dispose();
      dye.dispose();
      divergence.dispose();
      curl.dispose();
      pressure.dispose();
      quadGeo.dispose();
      splatMat.dispose();
      advectionMat.dispose();
      curlMat.dispose();
      vorticityMat.dispose();
      divergenceMat.dispose();
      pressureMat.dispose();
      gradientSubtractMat.dispose();
      displayMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isTouch, reducedMotion]);

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_30%_30%,rgba(16,43,80,0.28),rgba(5,6,8,1)_72%)]"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050608]"
    />
  );
}
