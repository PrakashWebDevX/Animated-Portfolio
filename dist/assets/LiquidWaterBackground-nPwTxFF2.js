import{j as ne}from"./motion-vendor-CCvC6oeq.js";import{a as le}from"./ui-vendor-Ce4V1Zu6.js";import{W as se,a as P,R as X,N as C,H as ce,S as de,O as me,P as fe,b as f,V as H,d as z,M as ye,L as ve,e as I}from"./three-vendor-B4CP_aGL.js";import{u as xe,a as pe}from"./index-YLh_2cIK.js";const y=`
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
`,ge=`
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
`,he=`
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
`,we=`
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
`,De=`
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
`,Re=`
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
`,Te=`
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
`,Se=`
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
`,Me=`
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
`;function q(D,s,R,x){const o={type:R,minFilter:x,magFilter:x,format:X,depthBuffer:!1,stencilBuffer:!1};let g=new P(D,s,o),p=new P(D,s,o);return{get read(){return g},get write(){return p},swap(){const b=g;g=p,p=b},dispose(){g.dispose(),p.dispose()}}}function be(){const D=le.useRef(null),s=xe(),R=pe();return le.useEffect(()=>{const x=D.current;if(!x||R)return;let o;try{o=new se({antialias:!1,powerPreference:"high-performance",alpha:!1})}catch{return}const g=Math.min(window.devicePixelRatio||1,s?1.25:1.5);o.setPixelRatio(g),o.setSize(window.innerWidth,window.innerHeight),o.domElement.style.width="100%",o.domElement.style.height="100%",o.domElement.style.display="block",x.appendChild(o.domElement);const p=s?96:144,b=s?256:512,_=window.innerWidth/Math.max(1,window.innerHeight),T=Math.max(64,Math.round(p*_)),S=p,O=Math.max(128,Math.round(b*_)),j=b,M=ce,t=q(T,S,M,ve),c=q(O,j,M,ve),A=new P(T,S,{type:M,minFilter:C,magFilter:C,format:X,depthBuffer:!1,stencilBuffer:!1}),N=new P(T,S,{type:M,minFilter:C,magFilter:C,format:X,depthBuffer:!1,stencilBuffer:!1}),L=q(T,S,M,C),d=new H(1/T,1/S),k=new H(1/O,1/j),Q=new de,ue=new me(-1,1,1,-1,0,1),J=new fe(2,2),l=new f({vertexShader:y,fragmentShader:ge,uniforms:{texelSize:{value:d},uTarget:{value:null},aspectRatio:{value:_},color:{value:new z},point:{value:new H},radius:{value:.0025}}}),n=new f({vertexShader:y,fragmentShader:he,uniforms:{texelSize:{value:d},uVelocity:{value:null},uSource:{value:null},dt:{value:.016},dissipation:{value:.98}}}),G=new f({vertexShader:y,fragmentShader:we,uniforms:{texelSize:{value:d},uVelocity:{value:null}}}),V=new f({vertexShader:y,fragmentShader:De,uniforms:{texelSize:{value:d},uVelocity:{value:null},uCurl:{value:null},curl:{value:14},dt:{value:.016}}}),W=new f({vertexShader:y,fragmentShader:Re,uniforms:{texelSize:{value:d},uVelocity:{value:null}}}),E=new f({vertexShader:y,fragmentShader:Te,uniforms:{texelSize:{value:d},uPressure:{value:null},uDivergence:{value:null}}}),U=new f({vertexShader:y,fragmentShader:Se,uniforms:{texelSize:{value:d},uPressure:{value:null},uVelocity:{value:null}}}),h=new f({vertexShader:y,fragmentShader:Me,uniforms:{texelSize:{value:k},uDye:{value:null},uVelocity:{value:null},uTime:{value:0}}}),K=new ye(J,h);Q.add(K);const u=(r,i)=>{K.material=i,o.setRenderTarget(r),o.render(Q,ue)},F=(r,i,a,v,w,m)=>{l.uniforms.uTarget.value=t.read.texture,l.uniforms.aspectRatio.value=window.innerWidth/Math.max(1,window.innerHeight),l.uniforms.point.value.set(r,i),l.uniforms.color.value.set(a,v,0),l.uniforms.radius.value=m,u(t.write,l),t.swap(),l.uniforms.uTarget.value=c.read.texture,l.uniforms.color.value.copy(w),l.uniforms.radius.value=m*1.4,u(c.write,l),c.swap()};F(.32,.62,90,45,new z(.03,.08,.16),.004),F(.72,.42,-80,60,new z(.04,.11,.19),.004);const e={x:.5,y:.5,prevX:.5,prevY:.5,moved:!1};let Z=window.scrollY,B=0;const $=(r,i)=>{const a=.5+.5*Math.sin(r),v=I.lerp(.0627,.0863,a),w=I.lerp(.1686,.2392,a),m=I.lerp(.3137,.4078,a);return new z(v*i,w*i,m*i)},ee=r=>{const i=r.clientX/Math.max(1,window.innerWidth),a=1-r.clientY/Math.max(1,window.innerHeight);e.prevX=e.x,e.prevY=e.y,e.x=i,e.y=a,e.moved=!0},te=r=>{if(!r.touches.length)return;const i=r.touches[0],a=i.clientX/Math.max(1,window.innerWidth),v=1-i.clientY/Math.max(1,window.innerHeight);e.prevX=e.x,e.prevY=e.y,e.x=a,e.y=v,e.moved=!0},re=()=>{const r=window.scrollY-Z;if(Z=window.scrollY,Math.abs(r)<3)return;const i=Math.max(-140,Math.min(140,r));B+=.2;const a=.22+window.scrollY*.0011%.56;F(a,i>0?.18:.82,Math.sin(B)*55,i*1.4,$(B,.28),.0045)},ie=()=>{o.setSize(window.innerWidth,window.innerHeight)};window.addEventListener("mousemove",ee,{passive:!0}),window.addEventListener("touchmove",te,{passive:!0}),window.addEventListener("scroll",re,{passive:!0}),window.addEventListener("resize",ie,{passive:!0});let Y=0,oe=performance.now();const ae=r=>{const i=Math.min(.025,Math.max(.008,(r-oe)/1e3));if(oe=r,e.moved){e.moved=!1;const v=(e.x-e.prevX)*3200,w=(e.y-e.prevY)*3200,m=Math.min(1.1,Math.hypot(v,w)/260);m>.02&&(B+=.14,F(e.x,e.y,v,w,$(B,.22+m*.25),.0028+m*.0014))}G.uniforms.uVelocity.value=t.read.texture,u(N,G),V.uniforms.uVelocity.value=t.read.texture,V.uniforms.uCurl.value=N.texture,V.uniforms.dt.value=i,u(t.write,V),t.swap(),W.uniforms.uVelocity.value=t.read.texture,u(A,W),E.uniforms.uDivergence.value=A.texture;const a=s?12:18;for(let v=0;v<a;v++)E.uniforms.uPressure.value=L.read.texture,u(L.write,E),L.swap();U.uniforms.uPressure.value=L.read.texture,U.uniforms.uVelocity.value=t.read.texture,u(t.write,U),t.swap(),n.uniforms.texelSize.value=d,n.uniforms.uVelocity.value=t.read.texture,n.uniforms.uSource.value=t.read.texture,n.uniforms.dt.value=i,n.uniforms.dissipation.value=.95,u(t.write,n),t.swap(),n.uniforms.texelSize.value=k,n.uniforms.uVelocity.value=t.read.texture,n.uniforms.uSource.value=c.read.texture,n.uniforms.dissipation.value=1.25,u(c.write,n),c.swap(),h.uniforms.uDye.value=c.read.texture,h.uniforms.uVelocity.value=t.read.texture,h.uniforms.uTime.value=r*.001,u(null,h),Y=requestAnimationFrame(ae)};return Y=requestAnimationFrame(ae),()=>{cancelAnimationFrame(Y),window.removeEventListener("mousemove",ee),window.removeEventListener("touchmove",te),window.removeEventListener("scroll",re),window.removeEventListener("resize",ie),t.dispose(),c.dispose(),A.dispose(),N.dispose(),L.dispose(),J.dispose(),l.dispose(),n.dispose(),G.dispose(),V.dispose(),W.dispose(),E.dispose(),U.dispose(),h.dispose(),o.dispose(),o.domElement.parentNode===x&&x.removeChild(o.domElement)}},[s,R]),R?ne.jsx("div",{"aria-hidden":"true",className:"pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_30%_30%,rgba(16,43,80,0.28),rgba(5,6,8,1)_72%)]"}):ne.jsx("div",{ref:D,"aria-hidden":"true",className:"pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050608]"})}export{be as LiquidWaterBackground};
