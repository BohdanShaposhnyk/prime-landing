import{C as e,D as t,S as n,T as r,_ as i,d as a,f as o,g as s,h as c,i as l,k as u,m as d,u as f}from"./media-Cil0bYH8.js";import{n as p,t as m}from"./RenderTarget-BmEdW2Uj.js";import{_ as h,c as g,g as ee,l as _,o as v,p as y,s as te,u as b}from"./index-yvxk6kis.js";import{t as x}from"./gold-word-B8j6uUct.js";var S=u(t(),1),C=n();function w(e){let t=e.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);return t?{h:parseFloat(t[1]),s:parseFloat(t[2]),l:parseFloat(t[3])}:{h:40,s:80,l:80}}function T(e,t){let{h:n,s:r,l:i}=w(e),a=`${n}deg ${r}% ${i}%`;return[[0,0,0,1,100,!0],[0,0,1,0,60,!0],[0,0,3,0,50,!0],[0,0,6,0,40,!0],[0,0,15,0,30,!0],[0,0,25,2,20,!0],[0,0,50,2,10,!0],[0,0,1,0,60,!1],[0,0,3,0,50,!1],[0,0,6,0,40,!1],[0,0,15,0,30,!1],[0,0,25,2,20,!1],[0,0,50,2,10,!1]].map(([e,n,r,i,o,s])=>{let c=Math.min(o*t,100);return`${s?`inset `:``}${e}px ${n}px ${r}px ${i}px hsl(${a} / ${c}%)`}).join(`, `)}function E(e){return 1-(1-e)**3}function D(e){return e*e*e}function O({start:e=0,end:t=100,duration:n=1e3,delay:r=0,ease:i=E,onUpdate:a,onEnd:o}){let s=performance.now()+r;function c(){let r=performance.now()-s,l=Math.min(r/n,1);a(e+(t-e)*i(l)),l<1?requestAnimationFrame(c):o&&o()}setTimeout(()=>requestAnimationFrame(c),r)}var k=[`80% 55%`,`69% 34%`,`8% 6%`,`41% 38%`,`86% 85%`,`82% 18%`,`51% 4%`],A=[0,1,2,0,1,2,1];function j(e){return[...A.map((t,n)=>{let r=e[Math.min(t,e.length-1)];return`radial-gradient(at ${k[n]}, ${r} 0px, transparent 50%)`}),`linear-gradient(${e[0]} 0 100%)`]}function M(e){let t=e.trim().replace(`#`,``);if(!/^[\da-f]{3}([\da-f]{3})?$/i.test(t))return!1;let n=t.length===3?t.split(``).map(e=>e+e).join(``):t,r=parseInt(n.slice(0,2),16),i=parseInt(n.slice(2,4),16),a=parseInt(n.slice(4,6),16);return r*.2126+i*.7152+a*.0722>180}var N=({children:e,className:t=``,edgeSensitivity:n=30,glowColor:r=`40 80 80`,backgroundColor:i=`#120F17`,borderRadius:a=28,glowRadius:o=40,glowIntensity:s=1,coneSpread:c=25,animated:l=!1,colors:u=[`#c084fc`,`#f472b6`,`#38bdf8`],fillOpacity:d=.5,mesh:f=!0,contentClassName:p=``})=>{let m=(0,S.useRef)(null),[h,g]=(0,S.useState)(!1),[ee,_]=(0,S.useState)(45),[v,y]=(0,S.useState)(0),[te,b]=(0,S.useState)(!1),x=(0,S.useCallback)(e=>{let{width:t,height:n}=e.getBoundingClientRect();return[t/2,n/2]},[]),w=(0,S.useCallback)((e,t,n)=>{let[r,i]=x(e),a=t-r,o=n-i,s=1/0,c=1/0;return a!==0&&(s=r/Math.abs(a)),o!==0&&(c=i/Math.abs(o)),Math.min(Math.max(1/Math.min(s,c),0),1)},[x]),k=(0,S.useCallback)((e,t,n)=>{let[r,i]=x(e),a=t-r,o=n-i;if(a===0&&o===0)return 0;let s=180/Math.PI*Math.atan2(o,a)+90;return s<0&&(s+=360),s},[x]),A=(0,S.useCallback)(e=>{let t=m.current;if(!t)return;let n=t.getBoundingClientRect(),r=e.clientX-n.left,i=e.clientY-n.top;y(w(t,r,i)),_(k(t,r,i))},[w,k]);(0,S.useEffect)(()=>{l&&(b(!0),_(110),O({duration:500,onUpdate:e=>y(e/100)}),O({ease:D,duration:1500,end:50,onUpdate:e=>{_(e/100*355+110)}}),O({ease:E,delay:1500,duration:2250,start:50,end:100,onUpdate:e=>{_(e/100*355+110)}}),O({ease:D,delay:2500,duration:1500,start:100,end:0,onUpdate:e=>y(e/100),onEnd:()=>b(!1)}))},[l]);let N=n+20,P=h||te,F=P?Math.max(0,(v*100-N)/(100-N)):0,ne=P?Math.max(0,(v*100-n)/(100-n)):0,I=j(u),re=I.map(e=>`${e} border-box`),ie=I.map(e=>`${e} padding-box`),L=`${ee.toFixed(3)}deg`,R=M(i);return(0,C.jsxs)(`div`,{ref:m,onPointerMove:A,onPointerEnter:()=>g(!0),onPointerLeave:()=>g(!1),className:`relative grid isolate border ${t}`,style:{background:i,borderColor:R?`rgb(24 24 27 / 12%)`:`rgb(255 255 255 / 15%)`,borderRadius:`${a}px`,transform:`translate3d(0, 0, 0.01px)`,boxShadow:R?`rgb(24 24 27 / 4%) 0 1px 2px, rgb(24 24 27 / 5%) 0 8px 24px`:`rgba(0,0,0,0.1) 0 1px 2px, rgba(0,0,0,0.1) 0 2px 4px, rgba(0,0,0,0.1) 0 4px 8px, rgba(0,0,0,0.1) 0 8px 16px, rgba(0,0,0,0.1) 0 16px 32px, rgba(0,0,0,0.1) 0 32px 64px`},children:[f?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`div`,{className:`absolute inset-0 rounded-[inherit] -z-[1]`,style:{border:`1px solid transparent`,background:[`linear-gradient(${i} 0 100%) padding-box`,`linear-gradient(rgb(255 255 255 / 0%) 0% 100%) border-box`,...re].join(`, `),opacity:F,maskImage:`conic-gradient(from ${L} at center, black ${c}%, transparent ${c+15}%, transparent ${100-c-15}%, black ${100-c}%)`,WebkitMaskImage:`conic-gradient(from ${L} at center, black ${c}%, transparent ${c+15}%, transparent ${100-c-15}%, black ${100-c}%)`,transition:P?`opacity 0.25s ease-out`:`opacity 0.75s ease-in-out`}}),(0,C.jsx)(`div`,{className:`absolute inset-0 rounded-[inherit] -z-[1]`,style:{border:`1px solid transparent`,background:ie.join(`, `),maskImage:[`linear-gradient(to bottom, black, black)`,`radial-gradient(ellipse at 50% 50%, black 40%, transparent 65%)`,`radial-gradient(ellipse at 66% 66%, black 5%, transparent 40%)`,`radial-gradient(ellipse at 33% 33%, black 5%, transparent 40%)`,`radial-gradient(ellipse at 66% 33%, black 5%, transparent 40%)`,`radial-gradient(ellipse at 33% 66%, black 5%, transparent 40%)`,`conic-gradient(from ${L} at center, transparent 5%, black 15%, black 85%, transparent 95%)`].join(`, `),WebkitMaskImage:[`linear-gradient(to bottom, black, black)`,`radial-gradient(ellipse at 50% 50%, black 40%, transparent 65%)`,`radial-gradient(ellipse at 66% 66%, black 5%, transparent 40%)`,`radial-gradient(ellipse at 33% 33%, black 5%, transparent 40%)`,`radial-gradient(ellipse at 66% 33%, black 5%, transparent 40%)`,`radial-gradient(ellipse at 33% 66%, black 5%, transparent 40%)`,`conic-gradient(from ${L} at center, transparent 5%, black 15%, black 85%, transparent 95%)`].join(`, `),maskComposite:`subtract, add, add, add, add, add`,WebkitMaskComposite:`source-out, source-over, source-over, source-over, source-over, source-over`,opacity:F*d,mixBlendMode:R?`normal`:`soft-light`,transition:P?`opacity 0.25s ease-out`:`opacity 0.75s ease-in-out`}})]}):null,(0,C.jsx)(`span`,{className:`absolute pointer-events-none z-[1] rounded-[inherit]`,style:{inset:`${-o}px`,maskImage:`conic-gradient(from ${L} at center, black 2.5%, transparent 10%, transparent 90%, black 97.5%)`,WebkitMaskImage:`conic-gradient(from ${L} at center, black 2.5%, transparent 10%, transparent 90%, black 97.5%)`,opacity:ne,mixBlendMode:R?`normal`:`plus-lighter`,transition:P?`opacity 0.25s ease-out`:`opacity 0.75s ease-in-out`},children:(0,C.jsx)(`span`,{className:`absolute rounded-[inherit]`,style:{inset:`${o}px`,boxShadow:T(r,s)}})}),(0,C.jsx)(`div`,{className:`relative z-[1] flex flex-col overflow-auto ${p}`,children:e})]})},P={swell:{scale:1.5,speed:.6,direction:250,chop:.55,stretch:0,glint:.7,contrast:1.25,perspective:.55,fog:.55},tide:{scale:1.3,speed:.5,direction:262,chop:.2,stretch:.12,glint:.45,contrast:1.1,perspective:.5,fog:.4},storm:{scale:.55,speed:1.6,direction:236,chop:1,stretch:.3,glint:1.3,contrast:1.8,perspective:.8,fog:.35},signal:{scale:.85,speed:1.2,direction:180,chop:.6,stretch:.85,glint:.25,contrast:1.2,perspective:0,fog:0}},F=96,ne=16,I=6900,re=3,ie=45e5,L=(e,t)=>{try{let n=document.createElement(`canvas`).getContext(`2d`);if(!n)return t;n.fillStyle=`#000000`,n.fillStyle=e;let r=n.fillStyle;if(r.startsWith(`#`)){let e=parseInt(r.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255,1]}let i=r.match(/[\d.]+/g);return!i||i.length<3?t:[Number(i[0])/255,Number(i[1])/255,Number(i[2])/255,i[3]?Number(i[3]):1]}catch{return t}},R=`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,ae=`#version 300 es
in vec2 position;
uniform vec2 uTexel;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
void main() {
  vUv = position * 0.5 + 0.5;
  vL = vUv - vec2(uTexel.x, 0.0);
  vR = vUv + vec2(uTexel.x, 0.0);
  vT = vUv + vec2(0.0, uTexel.y);
  vB = vUv - vec2(0.0, uTexel.y);
  gl_Position = vec4(position, 0.0, 1.0);
}
`,z=`#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 fragColor;
`,oe=`${z}
uniform sampler2D uTarget;
uniform float uAspect;
uniform vec2 uPoint;
uniform vec3 uValue;
uniform float uRadius;
void main() {
  vec2 offset = vUv - uPoint;
  offset.x *= uAspect;
  float falloff = exp(-dot(offset, offset) / uRadius);
  fragColor = vec4(texture(uTarget, vUv).xyz + uValue * falloff, 1.0);
}
`,se=`${z}
uniform sampler2D uVelocity;
void main() {
  float left = texture(uVelocity, vL).y;
  float right = texture(uVelocity, vR).y;
  float top = texture(uVelocity, vT).x;
  float bottom = texture(uVelocity, vB).x;
  fragColor = vec4(0.5 * (right - left - top + bottom), 0.0, 0.0, 1.0);
}
`,ce=`${z}
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float uSwirl;
uniform float uDt;
void main() {
  float left = texture(uCurl, vL).x;
  float right = texture(uCurl, vR).x;
  float top = texture(uCurl, vT).x;
  float bottom = texture(uCurl, vB).x;
  float middle = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(top) - abs(bottom), abs(right) - abs(left));
  force = force / (length(force) + 0.0001) * uSwirl * middle;
  force.y = -force.y;
  vec2 velocity = texture(uVelocity, vUv).xy + force * uDt;
  fragColor = vec4(clamp(velocity, -1000.0, 1000.0), 0.0, 1.0);
}
`,le=`${z}
uniform sampler2D uVelocity;
void main() {
  vec2 middle = texture(uVelocity, vUv).xy;
  float left = vL.x < 0.0 ? -middle.x : texture(uVelocity, vL).x;
  float right = vR.x > 1.0 ? -middle.x : texture(uVelocity, vR).x;
  float top = vT.y > 1.0 ? -middle.y : texture(uVelocity, vT).y;
  float bottom = vB.y < 0.0 ? -middle.y : texture(uVelocity, vB).y;
  fragColor = vec4(0.5 * (right - left + top - bottom), 0.0, 0.0, 1.0);
}
`,ue=`${z}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float left = texture(uPressure, vL).x;
  float right = texture(uPressure, vR).x;
  float top = texture(uPressure, vT).x;
  float bottom = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  fragColor = vec4((left + right + top + bottom - divergence) * 0.25, 0.0, 0.0, 1.0);
}
`,de=`${z}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float left = texture(uPressure, vL).x;
  float right = texture(uPressure, vR).x;
  float top = texture(uPressure, vT).x;
  float bottom = texture(uPressure, vB).x;
  vec2 velocity = texture(uVelocity, vUv).xy - vec2(right - left, top - bottom);
  fragColor = vec4(velocity, 0.0, 1.0);
}
`,fe=`${z}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uDt;
uniform float uFade;
void main() {
  vec2 from = vUv - uDt * texture(uVelocity, vUv).xy * uTexel;
  fragColor = texture(uSource, from) / (1.0 + uFade * uDt);
}
`,pe=`${z}
uniform sampler2D uSource;
uniform float uValue;
void main() {
  fragColor = texture(uSource, vUv) * uValue;
}
`,me=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec4 uGrid;
uniform vec2 uOrigin;
uniform vec2 uSlat;
uniform float uTime;
uniform float uScale;
uniform float uDirection;
uniform float uChop;
uniform float uStretch;
uniform float uGlint;
uniform float uContrast;
uniform float uPerspective;
uniform float uFog;
uniform float uIntro;
uniform sampler2D tVelocity;
uniform sampler2D tInk;
uniform vec2 uFluidTexel;
uniform float uFluid;
uniform float uInk;
uniform float uLean;
out vec4 fragColor;

const float TURN[4] = float[4](0.0, -0.95, 0.78, 1.62);
const float LENGTH[4] = float[4](2.6, 1.7, 1.12, 0.76);
const float HEIGHT[4] = float[4](1.0, 0.75, 0.5, 0.3);
const float SHIFT[4] = float[4](0.0, 2.3, 4.1, 1.1);

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  float row = uGrid.y - 1.0 - cell.y;
  vec2 center = uOrigin + vec2(cell.x, row) * uGrid.zw + uSlat * 0.5;
  float v = clamp(center.y / uSize.y, 0.0, 1.0);

  vec2 flow = vec2(0.0);
  float ink = 0.0;
  if (uFluid > 0.5) {
    vec2 fluidUv = clamp(vec2(center.x / uSize.x, 1.0 - center.y / uSize.y), 0.0, 1.0);
    flow = texture(tVelocity, fluidUv).xy * uFluidTexel * uSize;
    ink = texture(tInk, fluidUv).x;
  }

  float horizon = mix(8.0, 0.5, uPerspective);
  float depth = (1.0 + horizon) / (v + horizon);
  vec2 world = vec2((center.x - uSize.x * 0.5) / uSize.y * depth, (depth - 1.0) * horizon * 2.2);
  world -= flow * 0.00018 * depth;
  world /= max(uScale, 0.05);

  float meander = 0.55 * sin(dot(world, vec2(0.23, 0.41)) * 0.9 + uTime * 0.13)
    + 0.3 * sin(dot(world, vec2(-0.37, 0.19)) * 1.4 - uTime * 0.09);

  float steep = uChop * 0.45;
  float height = 0.0;
  float total = 0.0;
  for (int i = 0; i < 4; i++) {
    float angle = uDirection + TURN[i];
    vec2 heading = vec2(cos(angle), sin(angle));
    float k = 6.2831853 / LENGTH[i];
    float omega = sqrt(9.81 * k) * 0.35;
    float theta = k * dot(world, heading) - omega * uTime + SHIFT[i] + meander * (0.6 + 0.3 * float(i));
    height += HEIGHT[i] * (cos(theta) + steep * cos(2.0 * theta));
    total += HEIGHT[i] * (1.0 + steep);
  }
  float level = clamp(0.5 + 0.5 * height / (total * 0.85), 0.0, 1.0);
  float crest = smoothstep(0.6, 1.0, level);
  float glint = crest * crest * uGlint;

  float haze = mix(1.0, 1.0 - uFog, pow(1.0 - v, 1.4));
  float light = (pow(level, uContrast) + glint * 0.8) * haze;
  float glow = 1.0 - exp(-max(ink, 0.0) * uInk * 1.6);
  light = 1.0 - (1.0 - clamp(light, 0.0, 1.0)) * (1.0 - glow);

  float front = uIntro * 1.35;
  float reveal = 1.0 - smoothstep(front - 0.35, front, v);
  float sweep = exp(-pow((v - front + 0.22) / 0.07, 2.0)) * (1.0 - uIntro);
  light = (light + sweep * 0.8) * reveal;
  light = max(light, 0.045 * reveal);
  float span = mix(1.0 - uStretch, 1.0, level) + glow * 0.3;
  span = clamp(span, 0.08, 1.0) * mix(0.1, 1.0, reveal);
  float tint = clamp(max(glint * 1.4, glow * 0.9) + sweep, 0.0, 1.0);
  float lean = clamp(flow.x / 1400.0, -1.0, 1.0) * uLean * reveal;

  fragColor = vec4(clamp(light, 0.0, 1.0), span, tint, 0.5 + 0.5 * lean);
}
`,he=`#version 300 es
precision highp float;
uniform sampler2D tField;
uniform vec2 uSize;
uniform float uDpr;
uniform vec4 uGrid;
uniform vec2 uOrigin;
uniform vec2 uSlat;
uniform float uRound;
uniform float uTilt;
uniform vec3 uColor;
uniform vec3 uGlintColor;
uniform vec4 uBackground;
out vec4 fragColor;

float pill(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 local = p - uOrigin;
  vec2 cell = floor(local / uGrid.zw);
  vec4 background = vec4(uBackground.rgb * uBackground.a, uBackground.a);
  vec4 slat = vec4(0.0);
  int reach = uTilt > 0.0 ? 1 : 0;
  for (int dx = -1; dx <= 1; dx++) {
    if (abs(dx) > reach) continue;
    vec2 neighbour = cell + vec2(float(dx), 0.0);
    if (neighbour.x < 0.0 || neighbour.y < 0.0 || neighbour.x >= uGrid.x || neighbour.y >= uGrid.y) continue;
    vec4 field = texelFetch(tField, ivec2(int(neighbour.x), int(uGrid.y - 1.0 - neighbour.y)), 0);
    vec2 offset = local - neighbour * uGrid.zw - uSlat * 0.5;
    float angle = (field.a - 0.5) * 2.0 * uTilt;
    float c = cos(angle);
    float s = sin(angle);
    vec2 turned = vec2(c * offset.x + s * offset.y, c * offset.y - s * offset.x);
    vec2 halfSize = vec2(uSlat.x * 0.5, uSlat.y * 0.5 * field.g);
    float radius = uRound * min(halfSize.x, halfSize.y);
    float alpha = clamp(0.5 - pill(turned, halfSize, radius) * uDpr, 0.0, 1.0) * field.r;
    if (alpha > slat.a) slat = vec4(mix(uColor, uGlintColor, field.b) * alpha, alpha);
  }
  fragColor = slat + background * (1.0 - slat.a);
}
`,B=({preset:t=`swell`,color:n=`#A855F7`,glintColor:i=`#ffffff`,backgroundColor:a=`#000000`,slatWidth:o=10,slatHeight:s=25,gap:c=3,roundness:l=.75,scale:u,speed:d,direction:f,chop:v,stretch:y,glint:x,contrast:w,perspective:T,fog:E,interactive:D=!0,cursorStrength:O=1,cursorSize:k=40,swirl:A=0,trail:j=1.4,lean:M=0,intro:N=!0,introDuration:z=1.5,paused:B=!1,className:V=``,style:H})=>{let ge=(0,S.useRef)(null),U=(0,S.useRef)(null),_e=(0,S.useRef)(null),W=P[t]||P.swell,G=(e,t)=>e??W[t],K=(0,S.useMemo)(()=>({color:L(n,[.66,.33,.97,1]),glintColor:L(i,[1,1,1,1]),backgroundColor:L(a,[0,0,0,1])}),[n,i,a]);return(0,S.useEffect)(()=>{U.current={...K,slatWidth:o,slatHeight:s,gap:c,roundness:l,scale:G(u,`scale`),speed:G(d,`speed`),direction:G(f,`direction`),chop:G(v,`chop`),stretch:G(y,`stretch`),glint:G(x,`glint`),contrast:G(w,`contrast`),perspective:G(T,`perspective`),fog:G(E,`fog`),interactive:D,cursorStrength:O,cursorSize:k,swirl:A,trail:j,lean:M,intro:N,introDuration:z,paused:B},_e.current?.()}),(0,S.useEffect)(()=>{let t=ge.current;if(!t)return;let n=new _({alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1}),i=n.gl;if(!n.isWebgl2){i.getExtension(`WEBGL_lose_context`)?.loseContext();return}i.clearColor(0,0,0,0);let a=i.canvas;a.style.display=`block`,a.style.width=`100%`,a.style.height=`100%`,a.setAttribute(`aria-hidden`,`true`),t.appendChild(a);let o=new te(i),s=new p(i),c=!!(i.getExtension(`EXT_color_buffer_float`)||i.getExtension(`EXT_color_buffer_half_float`)),l=e=>{i.deleteFramebuffer(e.buffer),i.deleteTexture(e.texture.texture)},u=new m(i,{width:1,height:1,depth:!1,minFilter:i.NEAREST,magFilter:i.NEAREST}),d={uSize:{value:[1,1]},uGrid:{value:[1,1,1,1]},uOrigin:{value:[0,0]},uSlat:{value:[1,1]},uTime:{value:0},uScale:{value:1},uDirection:{value:0},uChop:{value:.5},uStretch:{value:.3},uGlint:{value:1},uContrast:{value:1},uPerspective:{value:.7},uFog:{value:.5},uIntro:{value:0},tVelocity:{value:s},tInk:{value:s},uFluidTexel:{value:[1,1]},uFluid:{value:0},uInk:{value:1},uLean:{value:.5}},f=new g(i,{geometry:o,program:new b(i,{vertex:R,fragment:me,uniforms:d,depthTest:!1,depthWrite:!1})}),v={tField:{value:u.texture},uSize:{value:[1,1]},uDpr:{value:1},uGrid:{value:[1,1,1,1]},uOrigin:{value:[0,0]},uSlat:{value:[1,1]},uRound:{value:1},uTilt:{value:0},uColor:{value:[1,1,1]},uGlintColor:{value:[1,1,1]},uBackground:{value:[0,0,0,1]}},y=new g(i,{geometry:o,program:new b(i,{vertex:R,fragment:he,uniforms:v,depthTest:!1,depthWrite:!1})}),x={value:[1,1]},S=(e,t)=>new g(i,{geometry:o,program:new b(i,{vertex:ae,fragment:e,uniforms:{uTexel:x,...t},depthTest:!1,depthWrite:!1})}),C=S(oe,{uTarget:{value:s},uAspect:{value:1},uPoint:{value:[0,0]},uValue:{value:[0,0,0]},uRadius:{value:.01}}),w=S(se,{uVelocity:{value:s}}),T=S(ce,{uVelocity:{value:s},uCurl:{value:s},uSwirl:{value:20},uDt:{value:.016}}),E=S(le,{uVelocity:{value:s}}),D=S(ue,{uPressure:{value:s},uDivergence:{value:s}}),O=S(de,{uPressure:{value:s},uVelocity:{value:s}}),k=S(fe,{uVelocity:{value:s},uSource:{value:s},uDt:{value:.016},uFade:{value:1}}),A=S(pe,{uSource:{value:s},uValue:{value:0}}),j=e(),M=1,N=1,P=0,L=performance.now(),z=0,B=0,V=ee(t),H=!0,W=null,G=0,K=!1,ve=0,q=[],J={x:0,y:0,tracked:!1},Y=(e,t)=>n.render({scene:e,target:t,clear:!1}),X=(e,t)=>new m(i,{width:e,height:t,depth:!1,type:i.HALF_FLOAT,format:i.RGBA,internalFormat:i.RGBA16F,minFilter:i.LINEAR,magFilter:i.LINEAR}),ye=(e,t)=>({read:X(e,t),write:X(e,t),swap(){let e=this.read;this.read=this.write,this.write=e}}),be=()=>{W&&=([W.velocity,W.ink,W.pressure].forEach(e=>{l(e.read),l(e.write)}),l(W.divergence),l(W.curl),null)},Z=()=>{if(!c)return;let e=M/N,t=Math.max(8,Math.round(e>=1?F*e:F)),n=Math.max(8,Math.round(e>=1?F:F/e));W&&W.width===t&&W.height===n||(be(),W={width:t,height:n,velocity:ye(t,n),ink:ye(t,n),pressure:ye(t,n),divergence:X(t,n),curl:X(t,n)},x.value=[1/t,1/n])},xe=()=>{M=Math.max(1,t.clientWidth),N=Math.max(1,t.clientHeight),n.dpr=Math.min(window.devicePixelRatio||1,2,Math.sqrt(ie/(M*N))),n.setSize(M,N),Z(),$()},Se=e=>{let t=r(e.slatWidth,1,64),n=r(e.slatHeight,2,240),a=r(e.gap,0,64),o=t+a,s=n+a,c=Math.min(2048,Math.ceil((M+a)/o)+1),d=Math.min(2048,Math.ceil((N+a)/s)+1),f=(M-(c*o-a))/2,p=(N-(d*s-a))/2;return(u.width!==c||u.height!==d)&&(l(u),u=new m(i,{width:c,height:d,depth:!1,minFilter:i.NEAREST,magFilter:i.NEAREST}),v.tField.value=u.texture),{slatW:t,slatH:n,tilt:Math.min(.42,Math.asin(r((o*1.5-t*.5)/(n*.5),0,1))),grid:[c,d,o,s],origin:[f,p]}},Q=(e,t,n,r)=>{let i=C.program.uniforms;i.uTarget.value=e.read.texture,i.uAspect.value=M/N,i.uPoint.value=t,i.uValue.value=n,i.uRadius.value=r,Y(C,e.write),e.swap()},Ce=(e,t,n)=>{if(n.swirl>0){w.program.uniforms.uVelocity.value=e.velocity.read.texture,Y(w,e.curl);let i=T.program.uniforms;i.uVelocity.value=e.velocity.read.texture,i.uCurl.value=e.curl.texture,i.uSwirl.value=r(n.swirl,0,2)*40,i.uDt.value=t,Y(T,e.velocity.write),e.velocity.swap()}E.program.uniforms.uVelocity.value=e.velocity.read.texture,Y(E,e.divergence),A.program.uniforms.uSource.value=e.pressure.read.texture,A.program.uniforms.uValue.value=.8,Y(A,e.pressure.write),e.pressure.swap(),D.program.uniforms.uDivergence.value=e.divergence.texture;for(let t=0;t<ne;t++)D.program.uniforms.uPressure.value=e.pressure.read.texture,Y(D,e.pressure.write),e.pressure.swap();O.program.uniforms.uPressure.value=e.pressure.read.texture,O.program.uniforms.uVelocity.value=e.velocity.read.texture,Y(O,e.velocity.write),e.velocity.swap();let i=1/r(n.trail,.1,10),a=k.program.uniforms;a.uDt.value=t,a.uVelocity.value=e.velocity.read.texture,a.uSource.value=e.velocity.read.texture,a.uFade.value=i*1.4,Y(k,e.velocity.write),e.velocity.swap(),a.uVelocity.value=e.velocity.read.texture,a.uSource.value=e.ink.read.texture,a.uFade.value=i,Y(k,e.ink.write),e.ink.swap()},we=e=>{A.program.uniforms.uValue.value=0,[e.velocity,e.ink,e.pressure].forEach(e=>{A.program.uniforms.uSource.value=e.read.texture,Y(A,e.write),e.swap()})},Te=e=>{if(P=0,!H||!V)return;if(e-L<33.333333333333336){P=requestAnimationFrame(Te);return}let t=U.current,i=Math.min(.05,Math.max(0,(e-L)/1e3));if(L=e,!t)return;!t.paused&&!j&&(z+=i*t.speed),B=t.intro&&!j?B+i/Math.max(.2,t.introDuration):1;let a=Math.min(B,1),o=a<.5?4*a*a*a:1-(-2*a+2)**3/2;if(W&&q.length){let e=(r(t.cursorSize,4,600)/N)**2*.35,n=M/N;for(let[t,r,i,a,o]of q){if(o===null){Q(W.velocity,[t,r],[i*I,a*I,0],e),Q(W.ink,[t,r],[.13,0,0],e);continue}let s=e*.55,c=Math.sqrt(s*.5)*1.9,l=I*.08;for(let e=0;e<re;e++){let i=o+e/re*Math.PI*2,a=Math.cos(i),u=Math.sin(i),d=[t+a*c/n,r+u*c],f=[(a-u)*Math.SQRT1_2*l,(u+a)*Math.SQRT1_2*l,0];Q(W.velocity,d,f,s),Q(W.ink,d,[.75,0,0],s)}Q(W.ink,[t,r],[.45,0,0],e)}q.length=0,K=!0}let c=W!==null&&e<G;W&&(c?Ce(W,Math.min(Math.max(i,1/240),1/30),t):K&&=(we(W),!1));let l=Se(t);d.uSize.value=[M,N],d.uGrid.value=l.grid,d.uOrigin.value=l.origin,d.uSlat.value=[l.slatW,l.slatH],d.uTime.value=z,d.uScale.value=t.scale,d.uDirection.value=t.direction*Math.PI/180,d.uChop.value=r(t.chop,0,1.5),d.uStretch.value=r(t.stretch,0,.95),d.uGlint.value=Math.max(0,t.glint),d.uContrast.value=r(t.contrast,.2,4),d.uPerspective.value=r(t.perspective,0,1),d.uFog.value=r(t.fog,0,1),d.uIntro.value=o,d.uFluid.value=+!!c,d.tVelocity.value=W?W.velocity.read.texture:s,d.tInk.value=W?W.ink.read.texture:s,d.uFluidTexel.value=x.value,d.uInk.value=r(t.cursorStrength,0,3),d.uLean.value=r(t.lean,0,1),n.render({scene:f,target:u}),v.uSize.value=[M,N],v.uDpr.value=n.dpr,v.uGrid.value=l.grid,v.uOrigin.value=l.origin,v.uSlat.value=[l.slatW,l.slatH],v.uRound.value=r(t.roundness,0,1),v.uTilt.value=c&&t.lean>0?l.tilt:0,v.uColor.value=t.color.slice(0,3),v.uGlintColor.value=t.glintColor.slice(0,3),v.uBackground.value=t.backgroundColor,n.render({scene:y});let p=!t.paused&&!j&&t.speed!==0||B<1;V&&(p||c||K)&&(P=requestAnimationFrame(Te))},$=()=>{!P&&V&&H&&(L=performance.now(),P=requestAnimationFrame(Te))},Ee=e=>{let n=t.getBoundingClientRect(),r=e.clientX-n.left,i=e.clientY-n.top,a=Math.max(1,n.width),o=Math.max(1,n.height);return{x:r,y:i,u:r/a,v:1-i/o,h:o,inside:r>=0&&i>=0&&r<=a&&i<=o}},De=(e,t,n,r,i)=>{q.length>32&&q.shift(),q.push([e,t,n,r,i]);let a=U.current;G=performance.now()+Math.max(1.5,(a?a.trail:1.4)*5)*1e3,$()},Oe=e=>{let t=U.current,n=Ee(e);if(!W||!t||!t.interactive||j||!n.inside){J.tracked=!1;return}J.tracked&&(n.x!==J.x||n.y!==J.y)&&De(n.u,n.v,(n.x-J.x)/n.h,(J.y-n.y)/n.h,null),J.x=n.x,J.y=n.y,J.tracked=!0},ke=e=>{let t=U.current,n=Ee(e);W&&t&&t.interactive&&!j&&n.inside&&(ve+=2.39996,De(n.u,n.v,0,0,ve))},Ae=()=>{J.tracked=!1},je=e=>{e.relatedTarget||Ae()},Me=()=>{document.hidden||$()};window.addEventListener(`pointermove`,Oe,{passive:!0}),window.addEventListener(`pointerdown`,ke,{passive:!0}),window.addEventListener(`pointerout`,je,{passive:!0}),window.addEventListener(`blur`,Ae),document.addEventListener(`visibilitychange`,Me);let Ne=new ResizeObserver(xe);Ne.observe(t);let Pe=h(t,e=>{V=e,e?$():P&&=(cancelAnimationFrame(P),0)});return _e.current=$,xe(),()=>{H=!1,V=!1,cancelAnimationFrame(P),Ne.disconnect(),Pe(),window.removeEventListener(`pointermove`,Oe),window.removeEventListener(`pointerdown`,ke),window.removeEventListener(`pointerout`,je),window.removeEventListener(`blur`,Ae),document.removeEventListener(`visibilitychange`,Me),_e.current=null,be(),l(u),i.getExtension(`WEBGL_lose_context`)?.loseContext(),a.parentNode&&a.parentNode.removeChild(a)}},[]),(0,C.jsx)(`div`,{ref:ge,className:`relative h-full w-full overflow-hidden ${V}`.trim(),style:H})},V=[`LAUNCH READY`,`SYNC ONLINE`,`SIGNAL LIVE`],H={alpha:`ABCDEFGHIJKLMNOPQRSTUVWXYZ`,alphanumeric:`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`,numeric:`0123456789`},ge=`
.split-flap-text{font-family:'SFMono-Regular','Roboto Mono','Cascadia Code','Liberation Mono',Menlo,monospace;font-size:var(--split-flap-font-size,52px);font-weight:760;line-height:1;letter-spacing:.035em;font-variant-numeric:tabular-nums}
.split-flap-text__tile{position:relative;width:.78em;height:1.08em;overflow:hidden;border-radius:var(--split-flap-radius,8px);background:radial-gradient(circle at 50% 0%,rgba(255,255,255,.16),transparent 44%),linear-gradient(180deg,color-mix(in srgb,var(--split-flap-tile-color,#111827) 82%,white),var(--split-flap-tile-color,#111827));box-shadow:0 .035em .08em rgba(255,255,255,.08) inset,0 -.05em .1em rgba(0,0,0,.38) inset,0 .16em .38em rgba(0,0,0,.28);perspective:520px;transform-style:preserve-3d;isolation:isolate}
.split-flap-text__tile:before{content:'';position:absolute;z-index:8;top:calc(50% - .5px);left:0;width:100%;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.18) 18%,rgba(0,0,0,.64) 50%,rgba(255,255,255,.14) 82%,transparent);box-shadow:0 -1px 0 rgba(255,255,255,.08),0 1px 0 rgba(0,0,0,.5);pointer-events:none}
.split-flap-text__tile:after{content:'';position:absolute;inset:0;z-index:9;border:1px solid rgba(255,255,255,.08);border-radius:inherit;box-shadow:0 0 0 1px rgba(0,0,0,.2) inset;pointer-events:none}
.split-flap-text__half,.split-flap-text__flap{position:absolute;left:0;width:100%;height:50%;overflow:hidden;background:linear-gradient(180deg,rgba(255,255,255,.07),transparent 34%),var(--split-flap-tile-color,#111827);backface-visibility:hidden}
.split-flap-text__half--top,.split-flap-text__flap--front{top:0}
.split-flap-text__half--bottom,.split-flap-text__flap--back{bottom:0;background:linear-gradient(0deg,rgba(255,255,255,.06),transparent 38%),color-mix(in srgb,var(--split-flap-tile-color,#111827) 92%,black)}
.split-flap-text__char{position:absolute;left:0;width:100%;height:200%;display:flex;align-items:center;justify-content:center;color:var(--split-flap-text-color,#f8fafc);text-shadow:0 .025em 0 rgba(255,255,255,.16),0 .09em .16em rgba(0,0,0,.42)}
.split-flap-text__half--top .split-flap-text__char,.split-flap-text__flap--front .split-flap-text__char{top:0}
.split-flap-text__half--bottom .split-flap-text__char,.split-flap-text__flap--back .split-flap-text__char{bottom:0}
.split-flap-text__flap{z-index:6;will-change:transform,filter;transform-style:preserve-3d}
.split-flap-text__flap--front{transform-origin:center bottom;animation:split-flap-front var(--split-flap-flip-duration,.12s) cubic-bezier(.23,1,.32,1) both}
.split-flap-text__flap--back{transform-origin:center top;transform:rotateX(90deg);animation:split-flap-back var(--split-flap-flip-duration,.12s) cubic-bezier(.23,1,.32,1) both}
@keyframes split-flap-front{0%{transform:rotateX(0deg);filter:brightness(1.08)}100%{transform:rotateX(-90deg);filter:brightness(.52)}}
@keyframes split-flap-back{0%,45%{transform:rotateX(90deg);filter:brightness(.58)}100%{transform:rotateX(0deg);filter:brightness(1)}}
@media (prefers-reduced-motion:reduce){.split-flap-text__flap{animation:none!important}}
`,U=e=>typeof e==`number`?`${e}px`:e,_e=e=>e&&H[e]?H[e]:typeof e==`string`&&e.length>0?e:H.alphanumeric,W=(e,t)=>String(e??``).padEnd(t,` `).slice(0,t),G=e=>e.split(``).map(e=>({current:e,next:e,flipping:!1,tick:0})),K=e=>e.charAt(Math.floor(Math.random()*e.length))||` `,ve=(e,t,n)=>[...Array.from({length:t},()=>K(n)),e],q=({words:e=[`LAUNCH READY`,`SYNC ONLINE`,`SIGNAL LIVE`],text:t,flipDuration:n=.12,stagger:r=.06,cycleDelay:i=2400,charset:a=`alphanumeric`,flipsPerChar:o=8,tileColor:s=`#111827`,textColor:c=`#f8fafc`,tileRadius:u=8,gap:d=6,fontSize:f=52,loop:p=!0,padTo:m=12,className:g=``,style:_={},...v})=>{let y=l(),te=(0,S.useRef)(null),b=(0,S.useRef)(null),x=(0,S.useRef)(null),w=(0,S.useRef)(``),T=Array.isArray(e)&&e.length>0?e:V,E=typeof t==`string`?t:T.map(e=>String(e??``)).join(``),D=(0,S.useMemo)(()=>E.split(``),[E]),O=(0,S.useMemo)(()=>{let e=D.reduce((e,t)=>Math.max(e,t.length),1);return Math.max(1,Math.ceil(Number(m)||0),e)},[m,D]),k=(0,S.useMemo)(()=>D.map(e=>W(e,O)),[D,O]),[A,j]=(0,S.useState)(()=>G(k[0]||``));(0,S.useEffect)(()=>{let e=()=>{b.current&&=(cancelAnimationFrame(b.current),null),x.current&&=(clearTimeout(x.current),null)};e();let t=k[0]||``;if(w.current=t,j(G(t)),k.length<=1||typeof window>`u`)return e;let s=te.current;if(!s)return e;let c=0,l=!1,u=ee(s),d=Math.max(40,(Number(n)||.12)*1e3),f=Math.max(0,(Number(r)||0)*1e3),m=Math.max(400,Number(i)||2400),g=Math.max(0,Math.floor(Number(o)||0)),_=_e(a),v=e=>{if(y)return w.current=e,j(G(e)),0;let t=W(w.current,O),n=e.split(``).map((e,n)=>{let r=t[n]||` `;return r===e?null:{index:n,from:r,target:e,sequence:ve(e,g,_),start:n*f,step:-1,done:!1}}).filter(e=>e!==null);if(!n.length)return w.current=e,j(G(e)),0;let r=n.reduce((e,t)=>Math.max(e,t.start+t.sequence.length*d),0),i=performance.now(),a=e=>{j(t=>{let n=[...t];return e.forEach(e=>{let t=n[e.index];t&&(n[e.index]={current:e.current,next:e.next,flipping:!e.done,tick:t.tick+1})}),n})},o=t=>{if(l||!u){b.current=null;return}let r=t-i,s=[],c=!1;n.forEach(e=>{let t=r-e.start;if(t<0){c=!0;return}let n=Math.floor(t/d);n<e.sequence.length?(c=!0,n!==e.step&&(e.step=n,s.push({index:e.index,current:n===0?e.from:e.sequence[n-1],next:e.sequence[n],done:!1}))):e.done||(e.done=!0,s.push({index:e.index,current:e.target,next:e.target,done:!0}))}),s.length>0&&a(s),c?b.current=requestAnimationFrame(o):(w.current=e,b.current=null)};return b.current=requestAnimationFrame(o),r},S=e=>{x.current&&clearTimeout(x.current),x.current=window.setTimeout(()=>{if(l||!u)return;let e=c+1;if(e>=k.length&&!p)return;c=e%k.length;let t=v(k[c]);S(m+t)},e)},C=()=>{e(),j(G(w.current))},T=h(s,e=>{let t=u;if(u=e,!e){C();return}t||S(m)});return u&&S(m),()=>{l=!0,u=!1,T(),e()}},[k,O,p,i,n,r,o,a,y]);let M=A.map(e=>e.current).join(``).trimEnd(),N={"--split-flap-tile-color":s,"--split-flap-text-color":c,"--split-flap-radius":U(u),"--split-flap-gap":U(d),"--split-flap-font-size":U(f),"--split-flap-flip-duration":`${Math.max(.04,Number(n)||.12)}s`,..._};return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`style`,{children:ge}),(0,C.jsx)(`div`,{ref:te,className:`split-flap-text inline-flex items-center whitespace-pre select-none ${g}`.trim(),style:N,role:`text`,"aria-label":M||void 0,...v,children:A.map((e,t)=>(0,C.jsxs)(`span`,{className:`split-flap-text__tile`,"aria-hidden":`true`,children:[(0,C.jsx)(`span`,{className:`split-flap-text__half split-flap-text__half--top`,children:(0,C.jsx)(`span`,{className:`split-flap-text__char`,children:e.current===` `?`\xA0`:e.current})}),(0,C.jsx)(`span`,{className:`split-flap-text__half split-flap-text__half--bottom`,children:(0,C.jsx)(`span`,{className:`split-flap-text__char`,children:e.flipping?e.next:e.current})}),e.flipping&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`span`,{className:`split-flap-text__flap split-flap-text__flap--front`,children:(0,C.jsx)(`span`,{className:`split-flap-text__char`,children:e.current===` `?`\xA0`:e.current})},`front-${t}-${e.tick}`),(0,C.jsx)(`span`,{className:`split-flap-text__flap split-flap-text__flap--back`,children:(0,C.jsx)(`span`,{className:`split-flap-text__char`,children:e.next===` `?`\xA0`:e.next})},`back-${t}-${e.tick}`)]})]},`${t}-${A.length}`))})]})};function J(e={}){let{once:t=!1,threshold:n=0,rootMargin:r}=e,i=(0,S.useRef)(null),[a,o]=(0,S.useState)(!1);return(0,S.useEffect)(()=>{let e=i.current;if(!e)return;let a=()=>{};return a=h(e,e=>{if(!e){t||o(!1);return}o(!0),t&&a()},{threshold:n,rootMargin:r}),()=>a()},[t,n,r]),[i,a]}var Y=`font-[family-name:var(--cs-display)] text-[clamp(1.9rem,8.5vw,4.8rem)] leading-none tracking-[var(--cs-track-display)] text-[var(--cs-ice)] md:text-[clamp(3.2rem,6.4vw,4.8rem)]`,X=`font-[family-name:var(--cs-body)] text-[0.92rem] leading-snug font-normal text-[var(--cs-ice)] sm:text-[1.08rem]`,ye=`font-[family-name:var(--cs-body)] text-[0.78rem] leading-snug text-[var(--cs-caption)]`,be=`#07060C`,Z={glowColor:`248 100 74`,colors:[s.accent,s.glint,s.void],edgeSensitivity:46,coneSpread:8,glowRadius:12},xe=`bg-[color-mix(in_srgb,#07060C_62%,transparent)]`,Se=`h-full min-h-0 justify-start !overflow-hidden sm:justify-center`;function Q(){let{t:e}=i(),t=e(`offers.verbs`),n=t.reduce((e,t)=>Math.max(e,t.length),1);return(0,C.jsxs)(`div`,{className:`cs-px-copy relative z-20 flex min-w-0 flex-col justify-start pt-[var(--cs-header-h)] pb-10 pl-5 pr-5 sm:pl-8 sm:pr-8 md:h-full md:min-h-0 md:pb-8 md:pr-6 lg:pl-12 lg:pr-10`,children:[(0,C.jsxs)(`h2`,{id:`cs-offers-title`,className:a,children:[(0,C.jsx)(`span`,{className:`block`,children:(0,C.jsx)(x,{children:e(`offers.titlePrime`)})}),(0,C.jsx)(`span`,{className:`block`,children:e(`offers.titleRest`)})]}),(0,C.jsx)(`p`,{className:`${o} max-w-[24rem] ${c}`,children:e(`offers.support`)}),(0,C.jsxs)(`div`,{className:`mt-5 flex w-fit max-w-full flex-col items-start sm:mt-6`,children:[(0,C.jsx)(`p`,{className:`sr-only`,children:e(`offers.srVerbs`)}),(0,C.jsx)(`p`,{"aria-hidden":!0,className:`mb-2 font-[family-name:var(--cs-body)] text-[0.95rem] leading-relaxed font-normal text-[var(--cs-ice)] sm:mb-2.5 sm:text-[1.02rem]`,children:e(`offers.leadIn`)}),(0,C.jsx)(q,{"aria-hidden":!0,words:[...t],loop:!0,charset:`alpha`,padTo:n,flipsPerChar:5,flipDuration:.1,stagger:.045,cycleDelay:2e3,tileColor:`#161222`,textColor:`#F4F7FF`,tileRadius:6,gap:`0.1em`,fontSize:`clamp(2.15rem, 4.4vw, 2.85rem)`,className:`max-w-full gap-[0.1em]`})]}),(0,C.jsx)(`div`,{className:`mt-5 sm:mt-6`,children:(0,C.jsx)(y,{})})]})}function Ce({offer:e,animated:t}){return(0,C.jsx)(N,{className:`h-full min-h-0 w-full flex-1 ${xe}`,contentClassName:Se,mesh:!1,edgeSensitivity:Z.edgeSensitivity,glowColor:Z.glowColor,backgroundColor:`rgba(10, 8, 18, 0.28)`,borderRadius:22,glowRadius:Z.glowRadius,glowIntensity:.55,coneSpread:Z.coneSpread,animated:t,colors:[...Z.colors],fillOpacity:0,children:(0,C.jsxs)(`div`,{className:`flex h-full min-h-0 flex-col justify-start px-3 py-2.5 text-left sm:justify-center sm:px-5 sm:py-6 md:px-8 lg:px-9`,children:[(0,C.jsx)(`p`,{className:f,children:e.kicker}),(0,C.jsxs)(`p`,{className:`mt-1.5 flex items-end gap-[0.3em] sm:mt-3`,children:[(0,C.jsx)(`span`,{className:Y,children:e.figure}),(0,C.jsx)(`span`,{className:`mb-[0.08em] font-[family-name:var(--cs-body)] text-[clamp(1.15rem,2vw,1.4rem)] leading-none font-medium text-[var(--cs-gold)]`,children:e.unit})]}),(0,C.jsxs)(`p`,{className:`mt-2 sm:mt-3 ${X}`,children:[(0,C.jsx)(`span`,{className:`block`,children:e.lead}),(0,C.jsx)(`span`,{className:`block`,children:e.rest})]}),(0,C.jsx)(`p`,{className:`mt-1.5 ${ye}`,children:e.note})]})})}function we(){let{t:e}=i(),t=e(`offers.items`),n=l(),[r,a]=J({once:!0,threshold:.45});v(r,!n);let o=a&&!n;return(0,C.jsxs)(`section`,{ref:r,"aria-labelledby":`cs-offers-title`,"data-scene":`offers`,className:`cs-scene cs-px relative isolate overflow-hidden text-[var(--cs-ice)]`,style:{backgroundColor:be},children:[(0,C.jsx)(`div`,{"aria-hidden":!0,className:`cs-px-plane pointer-events-none absolute inset-0`,children:(0,C.jsx)(B,{preset:`tide`,color:`#241C3A`,glintColor:s.accent,backgroundColor:be,speed:.32,contrast:1.7,fog:.22,glint:1.2,gap:4,interactive:!1,intro:!n})}),(0,C.jsx)(`div`,{"aria-hidden":!0,className:d}),(0,C.jsx)(`div`,{className:`relative z-20 flex h-full min-h-0 flex-col`,children:(0,C.jsxs)(`div`,{className:`relative flex min-h-0 flex-1 flex-col md:grid md:grid-cols-2`,children:[(0,C.jsx)(Q,{}),(0,C.jsx)(`ul`,{className:`cs-px-mid relative flex shrink-0 flex-row gap-2 px-5 pb-2 sm:gap-3 sm:px-8 sm:pb-3 md:h-full md:min-h-0 md:flex-col md:gap-4 md:pt-[var(--cs-header-h)] md:pr-8 md:pb-3 md:pl-6 lg:pr-12 lg:pb-4 lg:pl-8`,children:t.map(e=>(0,C.jsx)(`li`,{className:`flex min-h-0 min-w-0 flex-1 flex-col`,children:(0,C.jsx)(Ce,{offer:e,animated:o})},e.id))})]})})]})}export{we as default};