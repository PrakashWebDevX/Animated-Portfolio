import{j as ae}from"./motion-vendor-CCvC6oeq.js";import{a as ne}from"./ui-vendor-Ce4V1Zu6.js";import{W as ue,a as P,R as q,N as B,H as se,S as ce,O as de,P as me,b as m,V as H,d as z,M as fe,L as le}from"./three-vendor-B3E-BHgB.js";import{u as ye,a as xe}from"./index-DaH1uCQI.js";const f=`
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
`,pe=`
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
`,ge=`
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
`,he=`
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
`,we=`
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
`,De=`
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
`,Re=`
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
`,Se=`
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
    vec3 dye = texture2D(uDye, vUv).rgb;
    vec2 vel = texture2D(uVelocity, vUv).xy;

    // Compute liquid surface normal from dye & velocity gradients for glossy water highlights
    float dL = length(texture2D(uDye, vL).rgb);
    float dR = length(texture2D(uDye, vR).rgb);
    float dT = length(texture2D(uDye, vT).rgb);
    float dB = length(texture2D(uDye, vB).rgb);

    vec3 normal = normalize(vec3((dL - dR) * 2.6, (dB - dT) * 2.6, 0.32));
    vec3 lightDir = normalize(vec3(0.45, 0.65, 1.0));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfDir = normalize(lightDir + viewDir);

    float spec = pow(max(dot(normal, halfDir), 0.0), 28.0);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.5);

    // Subtle ambient water shimmer in deep void
    float ambientWave =
      sin(vUv.x * 6.0 + uTime * 0.35 + vel.x * 0.015) *
      cos(vUv.y * 5.0 - uTime * 0.28 + vel.y * 0.015);
    vec3 baseVoid = vec3(0.018, 0.02, 0.032) + vec3(0.008, 0.022, 0.055) * max(0.0, ambientWave);

    // Rich electric blue, royal blue & cyan liquid coloring
    vec3 liquidColor = dye * 0.85;
    vec3 specularHighlight = vec3(0.32, 0.82, 1.0) * spec * clamp(length(dye) * 1.4, 0.0, 1.0);
    vec3 rimGlow = vec3(0.11, 0.38, 0.95) * fresnel * clamp(length(dye) * 1.1, 0.0, 0.7);

    vec3 finalColor = baseVoid + liquidColor + specularHighlight * 0.55 + rimGlow * 0.45;
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;function I(w,s,D,y){const o={type:D,minFilter:y,magFilter:y,format:q,depthBuffer:!1,stencilBuffer:!1};let p=new P(w,s,o),x=new P(w,s,o);return{get read(){return p},get write(){return x},swap(){const C=p;p=x,x=C},dispose(){p.dispose(),x.dispose()}}}function Ce(){const w=ne.useRef(null),s=ye(),D=xe();return ne.useEffect(()=>{const y=w.current;if(!y||D)return;let o;try{o=new ue({antialias:!1,powerPreference:"high-performance",alpha:!1})}catch{return}const p=Math.min(window.devicePixelRatio||1,s?1.25:1.5);o.setPixelRatio(p),o.setSize(window.innerWidth,window.innerHeight),o.domElement.style.width="100%",o.domElement.style.height="100%",o.domElement.style.display="block",y.appendChild(o.domElement);const x=s?96:144,C=s?256:512,_=window.innerWidth/Math.max(1,window.innerHeight),T=Math.max(64,Math.round(x*_)),R=x,X=Math.max(128,Math.round(C*_)),O=C,S=se,t=I(T,R,S,le),c=I(X,O,S,le),A=new P(T,R,{type:S,minFilter:B,magFilter:B,format:q,depthBuffer:!1,stencilBuffer:!1}),G=new P(T,R,{type:S,minFilter:B,magFilter:B,format:q,depthBuffer:!1,stencilBuffer:!1}),M=I(T,R,S,B),d=new H(1/T,1/R),j=new H(1/X,1/O),k=new ce,ve=new de(-1,1,1,-1,0,1),Q=new me(2,2),l=new m({vertexShader:f,fragmentShader:pe,uniforms:{texelSize:{value:d},uTarget:{value:null},aspectRatio:{value:_},color:{value:new z},point:{value:new H},radius:{value:.0025}}}),n=new m({vertexShader:f,fragmentShader:ge,uniforms:{texelSize:{value:d},uVelocity:{value:null},uSource:{value:null},dt:{value:.016},dissipation:{value:.98}}}),N=new m({vertexShader:f,fragmentShader:he,uniforms:{texelSize:{value:d},uVelocity:{value:null}}}),L=new m({vertexShader:f,fragmentShader:we,uniforms:{texelSize:{value:d},uVelocity:{value:null},uCurl:{value:null},curl:{value:26},dt:{value:.016}}}),W=new m({vertexShader:f,fragmentShader:De,uniforms:{texelSize:{value:d},uVelocity:{value:null}}}),E=new m({vertexShader:f,fragmentShader:Te,uniforms:{texelSize:{value:d},uPressure:{value:null},uDivergence:{value:null}}}),b=new m({vertexShader:f,fragmentShader:Re,uniforms:{texelSize:{value:d},uPressure:{value:null},uVelocity:{value:null}}}),g=new m({vertexShader:f,fragmentShader:Se,uniforms:{texelSize:{value:j},uDye:{value:null},uVelocity:{value:null},uTime:{value:0}}}),J=new fe(Q,g);k.add(J);const v=(r,i)=>{J.material=i,o.setRenderTarget(r),o.render(k,ve)},U=(r,i,a,u,F,h)=>{l.uniforms.uTarget.value=t.read.texture,l.uniforms.aspectRatio.value=window.innerWidth/Math.max(1,window.innerHeight),l.uniforms.point.value.set(r,i),l.uniforms.color.value.set(a,u,0),l.uniforms.radius.value=h,v(t.write,l),t.swap(),l.uniforms.uTarget.value=c.read.texture,l.uniforms.color.value.copy(F),l.uniforms.radius.value=h*1.4,v(c.write,l),c.swap()};U(.32,.62,160,80,new z(.08,.28,.72),.0045),U(.72,.42,-140,110,new z(.06,.42,.68),.0045);const e={x:.5,y:.5,prevX:.5,prevY:.5,moved:!1};let K=window.scrollY,V=0;const Z=(r,i)=>{const a=.5+.5*Math.sin(r);return new z((.04+.04*a)*i,(.22+.34*a)*i,(.65+.25*(1-a))*i)},$=r=>{const i=r.clientX/Math.max(1,window.innerWidth),a=1-r.clientY/Math.max(1,window.innerHeight);e.prevX=e.x,e.prevY=e.y,e.x=i,e.y=a,e.moved=!0},ee=r=>{if(!r.touches.length)return;const i=r.touches[0],a=i.clientX/Math.max(1,window.innerWidth),u=1-i.clientY/Math.max(1,window.innerHeight);e.prevX=e.x,e.prevY=e.y,e.x=a,e.y=u,e.moved=!0},te=()=>{const r=window.scrollY-K;if(K=window.scrollY,Math.abs(r)<2)return;const i=Math.max(-180,Math.min(180,r));V+=.25;const a=.2+window.scrollY*.0013%.6;U(a,i>0?.18:.82,Math.sin(V)*95,i*2.4,Z(V,.52),.0055)},re=()=>{o.setSize(window.innerWidth,window.innerHeight)};window.addEventListener("mousemove",$,{passive:!0}),window.addEventListener("touchmove",ee,{passive:!0}),window.addEventListener("scroll",te,{passive:!0}),window.addEventListener("resize",re,{passive:!0});let Y=0,ie=performance.now();const oe=r=>{const i=Math.min(.025,Math.max(.008,(r-ie)/1e3));if(ie=r,e.moved){e.moved=!1;const u=(e.x-e.prevX)*5200,F=(e.y-e.prevY)*5200,h=Math.min(1.6,Math.hypot(u,F)/280);h>.02&&(V+=.18,U(e.x,e.y,u,F,Z(V,.45+h*.55),.0022+h*.0016))}N.uniforms.uVelocity.value=t.read.texture,v(G,N),L.uniforms.uVelocity.value=t.read.texture,L.uniforms.uCurl.value=G.texture,L.uniforms.dt.value=i,v(t.write,L),t.swap(),W.uniforms.uVelocity.value=t.read.texture,v(A,W),E.uniforms.uDivergence.value=A.texture;const a=s?12:18;for(let u=0;u<a;u++)E.uniforms.uPressure.value=M.read.texture,v(M.write,E),M.swap();b.uniforms.uPressure.value=M.read.texture,b.uniforms.uVelocity.value=t.read.texture,v(t.write,b),t.swap(),n.uniforms.texelSize.value=d,n.uniforms.uVelocity.value=t.read.texture,n.uniforms.uSource.value=t.read.texture,n.uniforms.dt.value=i,n.uniforms.dissipation.value=.85,v(t.write,n),t.swap(),n.uniforms.texelSize.value=j,n.uniforms.uVelocity.value=t.read.texture,n.uniforms.uSource.value=c.read.texture,n.uniforms.dissipation.value=1.15,v(c.write,n),c.swap(),g.uniforms.uDye.value=c.read.texture,g.uniforms.uVelocity.value=t.read.texture,g.uniforms.uTime.value=r*.001,v(null,g),Y=requestAnimationFrame(oe)};return Y=requestAnimationFrame(oe),()=>{cancelAnimationFrame(Y),window.removeEventListener("mousemove",$),window.removeEventListener("touchmove",ee),window.removeEventListener("scroll",te),window.removeEventListener("resize",re),t.dispose(),c.dispose(),A.dispose(),G.dispose(),M.dispose(),Q.dispose(),l.dispose(),n.dispose(),N.dispose(),L.dispose(),W.dispose(),E.dispose(),b.dispose(),g.dispose(),o.dispose(),o.domElement.parentNode===y&&y.removeChild(o.domElement)}},[s,D]),D?ae.jsx("div",{"aria-hidden":"true",className:"pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_30%_30%,rgba(29,78,216,0.22),rgba(5,5,7,1)_70%)]"}):ae.jsx("div",{ref:w,"aria-hidden":"true",className:"pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050507]"})}export{Ce as LiquidWaterBackground};
