import{A as e,E as t,M as n,O as r,T as i,_ as a,d as o,g as s,h as c,i as l,m as u,u as d}from"./media-D9JR6rFp.js";import{c as f,d as p,f as m,h,l as g,u as _}from"./main-3RL-mrV8.js";import{n as v,t as ee}from"./snap-in-view-B7PYHaWS.js";import{n as y,t as b}from"./RenderTarget-BmEdW2Uj.js";import{t as x}from"./gold-word-DrAjq7Zo.js";var S=n(e(),1),C=i();function w(e){let t=e.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);return t?{h:parseFloat(t[1]),s:parseFloat(t[2]),l:parseFloat(t[3])}:{h:40,s:80,l:80}}function T(e,t){let{h:n,s:r,l:i}=w(e),a=`${n}deg ${r}% ${i}%`;return[[0,0,0,1,100,!0],[0,0,1,0,60,!0],[0,0,3,0,50,!0],[0,0,6,0,40,!0],[0,0,15,0,30,!0],[0,0,25,2,20,!0],[0,0,50,2,10,!0],[0,0,1,0,60,!1],[0,0,3,0,50,!1],[0,0,6,0,40,!1],[0,0,15,0,30,!1],[0,0,25,2,20,!1],[0,0,50,2,10,!1]].map(([e,n,r,i,o,s])=>{let c=Math.min(o*t,100);return`${s?`inset `:``}${e}px ${n}px ${r}px ${i}px hsl(${a} / ${c}%)`}).join(`, `)}function E(e){return 1-(1-e)**3}function D(e){return e*e*e}function O({start:e=0,end:t=100,duration:n=1e3,delay:r=0,ease:i=E,onUpdate:a,onEnd:o}){let s=performance.now()+r;function c(){let r=performance.now()-s,l=Math.min(r/n,1);a(e+(t-e)*i(l)),l<1?requestAnimationFrame(c):o&&o()}setTimeout(()=>requestAnimationFrame(c),r)}var k=[`80% 55%`,`69% 34%`,`8% 6%`,`41% 38%`,`86% 85%`,`82% 18%`,`51% 4%`],A=[0,1,2,0,1,2,1];function j(e){return[...A.map((t,n)=>{let r=e[Math.min(t,e.length-1)];return`radial-gradient(at ${k[n]}, ${r} 0px, transparent 50%)`}),`linear-gradient(${e[0]} 0 100%)`]}function M(e){let t=e.trim().replace(`#`,``);if(!/^[\da-f]{3}([\da-f]{3})?$/i.test(t))return!1;let n=t.length===3?t.split(``).map(e=>e+e).join(``):t,r=parseInt(n.slice(0,2),16),i=parseInt(n.slice(2,4),16),a=parseInt(n.slice(4,6),16);return r*.2126+i*.7152+a*.0722>180}var N=({children:e,className:t=``,edgeSensitivity:n=30,glowColor:r=`40 80 80`,backgroundColor:i=`#120F17`,borderRadius:a=28,glowRadius:o=40,glowIntensity:s=1,coneSpread:c=25,animated:l=!1,colors:u=[`#c084fc`,`#f472b6`,`#38bdf8`],fillOpacity:d=.5,mesh:f=!0,contentClassName:p=``})=>{let m=(0,S.useRef)(null),[h,g]=(0,S.useState)(!1),[_,v]=(0,S.useState)(45),[ee,y]=(0,S.useState)(0),[b,x]=(0,S.useState)(!1),w=(0,S.useCallback)(e=>{let{width:t,height:n}=e.getBoundingClientRect();return[t/2,n/2]},[]),k=(0,S.useCallback)((e,t,n)=>{let[r,i]=w(e),a=t-r,o=n-i,s=1/0,c=1/0;return a!==0&&(s=r/Math.abs(a)),o!==0&&(c=i/Math.abs(o)),Math.min(Math.max(1/Math.min(s,c),0),1)},[w]),A=(0,S.useCallback)((e,t,n)=>{let[r,i]=w(e),a=t-r,o=n-i;if(a===0&&o===0)return 0;let s=180/Math.PI*Math.atan2(o,a)+90;return s<0&&(s+=360),s},[w]),N=(0,S.useCallback)(e=>{let t=m.current;if(!t)return;let n=t.getBoundingClientRect(),r=e.clientX-n.left,i=e.clientY-n.top;y(k(t,r,i)),v(A(t,r,i))},[k,A]);(0,S.useEffect)(()=>{l&&(x(!0),v(110),O({duration:500,onUpdate:e=>y(e/100)}),O({ease:D,duration:1500,end:50,onUpdate:e=>{v(e/100*355+110)}}),O({ease:E,delay:1500,duration:2250,start:50,end:100,onUpdate:e=>{v(e/100*355+110)}}),O({ease:D,delay:2500,duration:1500,start:100,end:0,onUpdate:e=>y(e/100),onEnd:()=>x(!1)}))},[l]);let P=n+20,F=h||b,te=F?Math.max(0,(ee*100-P)/(100-P)):0,ne=F?Math.max(0,(ee*100-n)/(100-n)):0,re=j(u),ie=re.map(e=>`${e} border-box`),I=re.map(e=>`${e} padding-box`),L=`${_.toFixed(3)}deg`,ae=M(i);return(0,C.jsxs)(`div`,{ref:m,onPointerMove:N,onPointerEnter:()=>g(!0),onPointerLeave:()=>g(!1),className:`relative grid isolate border ${t}`,style:{background:i,borderColor:ae?`rgb(24 24 27 / 12%)`:`rgb(255 255 255 / 15%)`,borderRadius:`${a}px`,transform:`translate3d(0, 0, 0.01px)`,boxShadow:ae?`rgb(24 24 27 / 4%) 0 1px 2px, rgb(24 24 27 / 5%) 0 8px 24px`:`rgba(0,0,0,0.1) 0 1px 2px, rgba(0,0,0,0.1) 0 2px 4px, rgba(0,0,0,0.1) 0 4px 8px, rgba(0,0,0,0.1) 0 8px 16px, rgba(0,0,0,0.1) 0 16px 32px, rgba(0,0,0,0.1) 0 32px 64px`},children:[f?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`div`,{className:`absolute inset-0 rounded-[inherit] -z-[1]`,style:{border:`1px solid transparent`,background:[`linear-gradient(${i} 0 100%) padding-box`,`linear-gradient(rgb(255 255 255 / 0%) 0% 100%) border-box`,...ie].join(`, `),opacity:te,maskImage:`conic-gradient(from ${L} at center, black ${c}%, transparent ${c+15}%, transparent ${100-c-15}%, black ${100-c}%)`,WebkitMaskImage:`conic-gradient(from ${L} at center, black ${c}%, transparent ${c+15}%, transparent ${100-c-15}%, black ${100-c}%)`,transition:F?`opacity 0.25s ease-out`:`opacity 0.75s ease-in-out`}}),(0,C.jsx)(`div`,{className:`absolute inset-0 rounded-[inherit] -z-[1]`,style:{border:`1px solid transparent`,background:I.join(`, `),maskImage:[`linear-gradient(to bottom, black, black)`,`radial-gradient(ellipse at 50% 50%, black 40%, transparent 65%)`,`radial-gradient(ellipse at 66% 66%, black 5%, transparent 40%)`,`radial-gradient(ellipse at 33% 33%, black 5%, transparent 40%)`,`radial-gradient(ellipse at 66% 33%, black 5%, transparent 40%)`,`radial-gradient(ellipse at 33% 66%, black 5%, transparent 40%)`,`conic-gradient(from ${L} at center, transparent 5%, black 15%, black 85%, transparent 95%)`].join(`, `),WebkitMaskImage:[`linear-gradient(to bottom, black, black)`,`radial-gradient(ellipse at 50% 50%, black 40%, transparent 65%)`,`radial-gradient(ellipse at 66% 66%, black 5%, transparent 40%)`,`radial-gradient(ellipse at 33% 33%, black 5%, transparent 40%)`,`radial-gradient(ellipse at 66% 33%, black 5%, transparent 40%)`,`radial-gradient(ellipse at 33% 66%, black 5%, transparent 40%)`,`conic-gradient(from ${L} at center, transparent 5%, black 15%, black 85%, transparent 95%)`].join(`, `),maskComposite:`subtract, add, add, add, add, add`,WebkitMaskComposite:`source-out, source-over, source-over, source-over, source-over, source-over`,opacity:te*d,mixBlendMode:ae?`normal`:`soft-light`,transition:F?`opacity 0.25s ease-out`:`opacity 0.75s ease-in-out`}})]}):null,(0,C.jsx)(`span`,{className:`absolute pointer-events-none z-[1] rounded-[inherit]`,style:{inset:`${-o}px`,maskImage:`conic-gradient(from ${L} at center, black 2.5%, transparent 10%, transparent 90%, black 97.5%)`,WebkitMaskImage:`conic-gradient(from ${L} at center, black 2.5%, transparent 10%, transparent 90%, black 97.5%)`,opacity:ne,mixBlendMode:ae?`normal`:`plus-lighter`,transition:F?`opacity 0.25s ease-out`:`opacity 0.75s ease-in-out`},children:(0,C.jsx)(`span`,{className:`absolute rounded-[inherit]`,style:{inset:`${o}px`,boxShadow:T(r,s)}})}),(0,C.jsx)(`div`,{className:`relative z-[1] flex flex-col overflow-auto ${p}`,children:e})]})},P={swell:{scale:1.5,speed:.6,direction:250,chop:.55,stretch:0,glint:.7,contrast:1.25,perspective:.55,fog:.55},tide:{scale:1.3,speed:.5,direction:262,chop:.2,stretch:.12,glint:.45,contrast:1.1,perspective:.5,fog:.4},storm:{scale:.55,speed:1.6,direction:236,chop:1,stretch:.3,glint:1.3,contrast:1.8,perspective:.8,fog:.35},signal:{scale:.85,speed:1.2,direction:180,chop:.6,stretch:.85,glint:.25,contrast:1.2,perspective:0,fog:0}},F=96,te=16,ne=6900,re=3,ie=45e5,I=(e,t)=>{try{let n=document.createElement(`canvas`).getContext(`2d`);if(!n)return t;n.fillStyle=`#000000`,n.fillStyle=e;let r=n.fillStyle;if(r.startsWith(`#`)){let e=parseInt(r.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255,1]}let i=r.match(/[\d.]+/g);return!i||i.length<3?t:[Number(i[0])/255,Number(i[1])/255,Number(i[2])/255,i[3]?Number(i[3]):1]}catch{return t}},L=`#version 300 es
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
`,R=`#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 fragColor;
`,oe=`${R}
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
`,se=`${R}
uniform sampler2D uVelocity;
void main() {
  float left = texture(uVelocity, vL).y;
  float right = texture(uVelocity, vR).y;
  float top = texture(uVelocity, vT).x;
  float bottom = texture(uVelocity, vB).x;
  fragColor = vec4(0.5 * (right - left - top + bottom), 0.0, 0.0, 1.0);
}
`,ce=`${R}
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
`,le=`${R}
uniform sampler2D uVelocity;
void main() {
  vec2 middle = texture(uVelocity, vUv).xy;
  float left = vL.x < 0.0 ? -middle.x : texture(uVelocity, vL).x;
  float right = vR.x > 1.0 ? -middle.x : texture(uVelocity, vR).x;
  float top = vT.y > 1.0 ? -middle.y : texture(uVelocity, vT).y;
  float bottom = vB.y < 0.0 ? -middle.y : texture(uVelocity, vB).y;
  fragColor = vec4(0.5 * (right - left + top - bottom), 0.0, 0.0, 1.0);
}
`,ue=`${R}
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
`,de=`${R}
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
`,fe=`${R}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uDt;
uniform float uFade;
void main() {
  vec2 from = vUv - uDt * texture(uVelocity, vUv).xy * uTexel;
  fragColor = texture(uSource, from) / (1.0 + uFade * uDt);
}
`,pe=`${R}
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
`,ge=({preset:e=`swell`,color:n=`#A855F7`,glintColor:i=`#ffffff`,backgroundColor:a=`#000000`,slatWidth:o=10,slatHeight:s=25,gap:c=3,roundness:l=.75,scale:u,speed:d,direction:f,chop:h,stretch:x,glint:w,contrast:T,perspective:E,fog:D,interactive:O=!0,cursorStrength:k=1,cursorSize:A=40,swirl:j=0,trail:M=1.4,lean:N=0,intro:R=!0,introDuration:ge=1.5,paused:z=!1,className:B=``,style:V})=>{let H=(0,S.useRef)(null),U=(0,S.useRef)(null),W=(0,S.useRef)(null),G=P[e]||P.swell,K=(e,t)=>e??G[t],q=(0,S.useMemo)(()=>({color:I(n,[.66,.33,.97,1]),glintColor:I(i,[1,1,1,1]),backgroundColor:I(a,[0,0,0,1])}),[n,i,a]);return(0,S.useEffect)(()=>{U.current={...q,slatWidth:o,slatHeight:s,gap:c,roundness:l,scale:K(u,`scale`),speed:K(d,`speed`),direction:K(f,`direction`),chop:K(h,`chop`),stretch:K(x,`stretch`),glint:K(w,`glint`),contrast:K(T,`contrast`),perspective:K(E,`perspective`),fog:K(D,`fog`),interactive:O,cursorStrength:k,cursorSize:A,swirl:j,trail:M,lean:N,intro:R,introDuration:ge,paused:z},W.current?.()}),(0,S.useEffect)(()=>{let e=H.current;if(!e)return;let n=new p({alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1}),i=n.gl;if(!n.isWebgl2){i.getExtension(`WEBGL_lose_context`)?.loseContext();return}i.clearColor(0,0,0,0);let a=i.canvas;a.style.display=`block`,a.style.width=`100%`,a.style.height=`100%`,a.setAttribute(`aria-hidden`,`true`),e.appendChild(a);let o=new g(i),s=new y(i),c=!!(i.getExtension(`EXT_color_buffer_float`)||i.getExtension(`EXT_color_buffer_half_float`)),l=e=>{i.deleteFramebuffer(e.buffer),i.deleteTexture(e.texture.texture)},u=new b(i,{width:1,height:1,depth:!1,minFilter:i.NEAREST,magFilter:i.NEAREST}),d={uSize:{value:[1,1]},uGrid:{value:[1,1,1,1]},uOrigin:{value:[0,0]},uSlat:{value:[1,1]},uTime:{value:0},uScale:{value:1},uDirection:{value:0},uChop:{value:.5},uStretch:{value:.3},uGlint:{value:1},uContrast:{value:1},uPerspective:{value:.7},uFog:{value:.5},uIntro:{value:0},tVelocity:{value:s},tInk:{value:s},uFluidTexel:{value:[1,1]},uFluid:{value:0},uInk:{value:1},uLean:{value:.5}},f=new _(i,{geometry:o,program:new m(i,{vertex:L,fragment:me,uniforms:d,depthTest:!1,depthWrite:!1})}),h={tField:{value:u.texture},uSize:{value:[1,1]},uDpr:{value:1},uGrid:{value:[1,1,1,1]},uOrigin:{value:[0,0]},uSlat:{value:[1,1]},uRound:{value:1},uTilt:{value:0},uColor:{value:[1,1,1]},uGlintColor:{value:[1,1,1]},uBackground:{value:[0,0,0,1]}},x=new _(i,{geometry:o,program:new m(i,{vertex:L,fragment:he,uniforms:h,depthTest:!1,depthWrite:!1})}),S={value:[1,1]},C=(e,t)=>new _(i,{geometry:o,program:new m(i,{vertex:ae,fragment:e,uniforms:{uTexel:S,...t},depthTest:!1,depthWrite:!1})}),w=C(oe,{uTarget:{value:s},uAspect:{value:1},uPoint:{value:[0,0]},uValue:{value:[0,0,0]},uRadius:{value:.01}}),T=C(se,{uVelocity:{value:s}}),E=C(ce,{uVelocity:{value:s},uCurl:{value:s},uSwirl:{value:20},uDt:{value:.016}}),D=C(le,{uVelocity:{value:s}}),O=C(ue,{uPressure:{value:s},uDivergence:{value:s}}),k=C(de,{uPressure:{value:s},uVelocity:{value:s}}),A=C(fe,{uVelocity:{value:s},uSource:{value:s},uDt:{value:.016},uFade:{value:1}}),j=C(pe,{uSource:{value:s},uValue:{value:0}}),M=t(),N=1,P=1,I=0,R=performance.now(),ge=0,z=0,B=ee(e),V=!0,G=null,K=0,q=!1,_e=0,J=[],Y={x:0,y:0,tracked:!1},X=(e,t)=>n.render({scene:e,target:t,clear:!1}),Z=(e,t)=>new b(i,{width:e,height:t,depth:!1,type:i.HALF_FLOAT,format:i.RGBA,internalFormat:i.RGBA16F,minFilter:i.LINEAR,magFilter:i.LINEAR}),ve=(e,t)=>({read:Z(e,t),write:Z(e,t),swap(){let e=this.read;this.read=this.write,this.write=e}}),Q=()=>{G&&=([G.velocity,G.ink,G.pressure].forEach(e=>{l(e.read),l(e.write)}),l(G.divergence),l(G.curl),null)},ye=()=>{if(!c)return;let e=N/P,t=Math.max(8,Math.round(e>=1?F*e:F)),n=Math.max(8,Math.round(e>=1?F:F/e));G&&G.width===t&&G.height===n||(Q(),G={width:t,height:n,velocity:ve(t,n),ink:ve(t,n),pressure:ve(t,n),divergence:Z(t,n),curl:Z(t,n)},S.value=[1/t,1/n])},be=()=>{N=Math.max(1,e.clientWidth),P=Math.max(1,e.clientHeight),n.dpr=Math.min(window.devicePixelRatio||1,2,Math.sqrt(ie/(N*P))),n.setSize(N,P),ye(),Te()},xe=e=>{let t=r(e.slatWidth,1,64),n=r(e.slatHeight,2,240),a=r(e.gap,0,64),o=t+a,s=n+a,c=Math.min(2048,Math.ceil((N+a)/o)+1),d=Math.min(2048,Math.ceil((P+a)/s)+1),f=(N-(c*o-a))/2,p=(P-(d*s-a))/2;return(u.width!==c||u.height!==d)&&(l(u),u=new b(i,{width:c,height:d,depth:!1,minFilter:i.NEAREST,magFilter:i.NEAREST}),h.tField.value=u.texture),{slatW:t,slatH:n,tilt:Math.min(.42,Math.asin(r((o*1.5-t*.5)/(n*.5),0,1))),grid:[c,d,o,s],origin:[f,p]}},$=(e,t,n,r)=>{let i=w.program.uniforms;i.uTarget.value=e.read.texture,i.uAspect.value=N/P,i.uPoint.value=t,i.uValue.value=n,i.uRadius.value=r,X(w,e.write),e.swap()},Se=(e,t,n)=>{if(n.swirl>0){T.program.uniforms.uVelocity.value=e.velocity.read.texture,X(T,e.curl);let i=E.program.uniforms;i.uVelocity.value=e.velocity.read.texture,i.uCurl.value=e.curl.texture,i.uSwirl.value=r(n.swirl,0,2)*40,i.uDt.value=t,X(E,e.velocity.write),e.velocity.swap()}D.program.uniforms.uVelocity.value=e.velocity.read.texture,X(D,e.divergence),j.program.uniforms.uSource.value=e.pressure.read.texture,j.program.uniforms.uValue.value=.8,X(j,e.pressure.write),e.pressure.swap(),O.program.uniforms.uDivergence.value=e.divergence.texture;for(let t=0;t<te;t++)O.program.uniforms.uPressure.value=e.pressure.read.texture,X(O,e.pressure.write),e.pressure.swap();k.program.uniforms.uPressure.value=e.pressure.read.texture,k.program.uniforms.uVelocity.value=e.velocity.read.texture,X(k,e.velocity.write),e.velocity.swap();let i=1/r(n.trail,.1,10),a=A.program.uniforms;a.uDt.value=t,a.uVelocity.value=e.velocity.read.texture,a.uSource.value=e.velocity.read.texture,a.uFade.value=i*1.4,X(A,e.velocity.write),e.velocity.swap(),a.uVelocity.value=e.velocity.read.texture,a.uSource.value=e.ink.read.texture,a.uFade.value=i,X(A,e.ink.write),e.ink.swap()},Ce=e=>{j.program.uniforms.uValue.value=0,[e.velocity,e.ink,e.pressure].forEach(e=>{j.program.uniforms.uSource.value=e.read.texture,X(j,e.write),e.swap()})},we=e=>{if(I=0,!V||!B)return;if(e-R<33.333333333333336){I=requestAnimationFrame(we);return}let t=U.current,i=Math.min(.05,Math.max(0,(e-R)/1e3));if(R=e,!t)return;!t.paused&&!M&&(ge+=i*t.speed),z=t.intro&&!M?z+i/Math.max(.2,t.introDuration):1;let a=Math.min(z,1),o=a<.5?4*a*a*a:1-(-2*a+2)**3/2;if(G&&J.length){let e=(r(t.cursorSize,4,600)/P)**2*.35,n=N/P;for(let[t,r,i,a,o]of J){if(o===null){$(G.velocity,[t,r],[i*ne,a*ne,0],e),$(G.ink,[t,r],[.13,0,0],e);continue}let s=e*.55,c=Math.sqrt(s*.5)*1.9,l=ne*.08;for(let e=0;e<re;e++){let i=o+e/re*Math.PI*2,a=Math.cos(i),u=Math.sin(i),d=[t+a*c/n,r+u*c],f=[(a-u)*Math.SQRT1_2*l,(u+a)*Math.SQRT1_2*l,0];$(G.velocity,d,f,s),$(G.ink,d,[.75,0,0],s)}$(G.ink,[t,r],[.45,0,0],e)}J.length=0,q=!0}let c=G!==null&&e<K;G&&(c?Se(G,Math.min(Math.max(i,1/240),1/30),t):q&&=(Ce(G),!1));let l=xe(t);d.uSize.value=[N,P],d.uGrid.value=l.grid,d.uOrigin.value=l.origin,d.uSlat.value=[l.slatW,l.slatH],d.uTime.value=ge,d.uScale.value=t.scale,d.uDirection.value=t.direction*Math.PI/180,d.uChop.value=r(t.chop,0,1.5),d.uStretch.value=r(t.stretch,0,.95),d.uGlint.value=Math.max(0,t.glint),d.uContrast.value=r(t.contrast,.2,4),d.uPerspective.value=r(t.perspective,0,1),d.uFog.value=r(t.fog,0,1),d.uIntro.value=o,d.uFluid.value=+!!c,d.tVelocity.value=G?G.velocity.read.texture:s,d.tInk.value=G?G.ink.read.texture:s,d.uFluidTexel.value=S.value,d.uInk.value=r(t.cursorStrength,0,3),d.uLean.value=r(t.lean,0,1),n.render({scene:f,target:u}),h.uSize.value=[N,P],h.uDpr.value=n.dpr,h.uGrid.value=l.grid,h.uOrigin.value=l.origin,h.uSlat.value=[l.slatW,l.slatH],h.uRound.value=r(t.roundness,0,1),h.uTilt.value=c&&t.lean>0?l.tilt:0,h.uColor.value=t.color.slice(0,3),h.uGlintColor.value=t.glintColor.slice(0,3),h.uBackground.value=t.backgroundColor,n.render({scene:x});let p=!t.paused&&!M&&t.speed!==0||z<1;B&&(p||c||q)&&(I=requestAnimationFrame(we))},Te=()=>{!I&&B&&V&&(R=performance.now(),I=requestAnimationFrame(we))},Ee=t=>{let n=e.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top,a=Math.max(1,n.width),o=Math.max(1,n.height);return{x:r,y:i,u:r/a,v:1-i/o,h:o,inside:r>=0&&i>=0&&r<=a&&i<=o}},De=(e,t,n,r,i)=>{J.length>32&&J.shift(),J.push([e,t,n,r,i]);let a=U.current;K=performance.now()+Math.max(1.5,(a?a.trail:1.4)*5)*1e3,Te()},Oe=e=>{let t=U.current,n=Ee(e);if(!G||!t||!t.interactive||M||!n.inside){Y.tracked=!1;return}Y.tracked&&(n.x!==Y.x||n.y!==Y.y)&&De(n.u,n.v,(n.x-Y.x)/n.h,(Y.y-n.y)/n.h,null),Y.x=n.x,Y.y=n.y,Y.tracked=!0},ke=e=>{let t=U.current,n=Ee(e);G&&t&&t.interactive&&!M&&n.inside&&(_e+=2.39996,De(n.u,n.v,0,0,_e))},Ae=()=>{Y.tracked=!1},je=e=>{e.relatedTarget||Ae()},Me=()=>{document.hidden||Te()};window.addEventListener(`pointermove`,Oe,{passive:!0}),window.addEventListener(`pointerdown`,ke,{passive:!0}),window.addEventListener(`pointerout`,je,{passive:!0}),window.addEventListener(`blur`,Ae),document.addEventListener(`visibilitychange`,Me);let Ne=new ResizeObserver(be);Ne.observe(e);let Pe=v(e,e=>{B=e,e?Te():I&&=(cancelAnimationFrame(I),0)});return W.current=Te,be(),()=>{V=!1,B=!1,cancelAnimationFrame(I),Ne.disconnect(),Pe(),window.removeEventListener(`pointermove`,Oe),window.removeEventListener(`pointerdown`,ke),window.removeEventListener(`pointerout`,je),window.removeEventListener(`blur`,Ae),document.removeEventListener(`visibilitychange`,Me),W.current=null,Q(),l(u),i.getExtension(`WEBGL_lose_context`)?.loseContext(),a.parentNode&&a.parentNode.removeChild(a)}},[]),(0,C.jsx)(`div`,{ref:H,className:`relative h-full w-full overflow-hidden ${B}`.trim(),style:V})},z=[`LAUNCH READY`,`SYNC ONLINE`,`SIGNAL LIVE`],B={alpha:`ABCDEFGHIJKLMNOPQRSTUVWXYZ`,alphanumeric:`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`,numeric:`0123456789`},V=`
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
`,H=e=>typeof e==`number`?`${e}px`:e,U=e=>e&&B[e]?B[e]:typeof e==`string`&&e.length>0?e:B.alphanumeric,W=(e,t)=>String(e??``).padEnd(t,` `).slice(0,t),G=e=>e.split(``).map(e=>({current:e,next:e,flipping:!1,tick:0})),K=e=>e.charAt(Math.floor(Math.random()*e.length))||` `,q=(e,t,n)=>[...Array.from({length:t},()=>K(n)),e],_e=({words:e=[`LAUNCH READY`,`SYNC ONLINE`,`SIGNAL LIVE`],text:t,flipDuration:n=.12,stagger:r=.06,cycleDelay:i=2400,charset:a=`alphanumeric`,flipsPerChar:o=8,tileColor:s=`#111827`,textColor:c=`#f8fafc`,tileRadius:u=8,gap:d=6,fontSize:f=52,loop:p=!0,padTo:m=12,className:h=``,style:g={},..._})=>{let y=l(),b=(0,S.useRef)(null),x=(0,S.useRef)(null),w=(0,S.useRef)(null),T=(0,S.useRef)(``),E=Array.isArray(e)&&e.length>0?e:z,D=typeof t==`string`?t:E.map(e=>String(e??``)).join(``),O=(0,S.useMemo)(()=>D.split(``),[D]),k=(0,S.useMemo)(()=>{let e=O.reduce((e,t)=>Math.max(e,t.length),1);return Math.max(1,Math.ceil(Number(m)||0),e)},[m,O]),A=(0,S.useMemo)(()=>O.map(e=>W(e,k)),[O,k]),[j,M]=(0,S.useState)(()=>G(A[0]||``));(0,S.useEffect)(()=>{let e=()=>{x.current&&=(cancelAnimationFrame(x.current),null),w.current&&=(clearTimeout(w.current),null)};e();let t=A[0]||``;if(T.current=t,M(G(t)),A.length<=1||typeof window>`u`)return e;let s=b.current;if(!s)return e;let c=0,l=!1,u=ee(s),d=Math.max(40,(Number(n)||.12)*1e3),f=Math.max(0,(Number(r)||0)*1e3),m=Math.max(400,Number(i)||2400),h=Math.max(0,Math.floor(Number(o)||0)),g=U(a),_=e=>{if(y)return T.current=e,M(G(e)),0;let t=W(T.current,k),n=e.split(``).map((e,n)=>{let r=t[n]||` `;return r===e?null:{index:n,from:r,target:e,sequence:q(e,h,g),start:n*f,step:-1,done:!1}}).filter(e=>e!==null);if(!n.length)return T.current=e,M(G(e)),0;let r=n.reduce((e,t)=>Math.max(e,t.start+t.sequence.length*d),0),i=performance.now(),a=e=>{M(t=>{let n=[...t];return e.forEach(e=>{let t=n[e.index];t&&(n[e.index]={current:e.current,next:e.next,flipping:!e.done,tick:t.tick+1})}),n})},o=t=>{if(l||!u){x.current=null;return}let r=t-i,s=[],c=!1;n.forEach(e=>{let t=r-e.start;if(t<0){c=!0;return}let n=Math.floor(t/d);n<e.sequence.length?(c=!0,n!==e.step&&(e.step=n,s.push({index:e.index,current:n===0?e.from:e.sequence[n-1],next:e.sequence[n],done:!1}))):e.done||(e.done=!0,s.push({index:e.index,current:e.target,next:e.target,done:!0}))}),s.length>0&&a(s),c?x.current=requestAnimationFrame(o):(T.current=e,x.current=null)};return x.current=requestAnimationFrame(o),r},S=e=>{w.current&&clearTimeout(w.current),w.current=window.setTimeout(()=>{if(l||!u)return;let e=c+1;if(e>=A.length&&!p)return;c=e%A.length;let t=_(A[c]);S(m+t)},e)},C=()=>{e(),M(G(T.current))},E=v(s,e=>{let t=u;if(u=e,!e){C();return}t||S(m)});return u&&S(m),()=>{l=!0,u=!1,E(),e()}},[A,k,p,i,n,r,o,a,y]);let N=j.map(e=>e.current).join(``).trimEnd(),P={"--split-flap-tile-color":s,"--split-flap-text-color":c,"--split-flap-radius":H(u),"--split-flap-gap":H(d),"--split-flap-font-size":H(f),"--split-flap-flip-duration":`${Math.max(.04,Number(n)||.12)}s`,...g};return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`style`,{children:V}),(0,C.jsx)(`div`,{ref:b,className:`split-flap-text inline-flex items-center whitespace-pre select-none ${h}`.trim(),style:P,role:`text`,"aria-label":N||void 0,..._,children:j.map((e,t)=>(0,C.jsxs)(`span`,{className:`split-flap-text__tile`,"aria-hidden":`true`,children:[(0,C.jsx)(`span`,{className:`split-flap-text__half split-flap-text__half--top`,children:(0,C.jsx)(`span`,{className:`split-flap-text__char`,children:e.current===` `?`\xA0`:e.current})}),(0,C.jsx)(`span`,{className:`split-flap-text__half split-flap-text__half--bottom`,children:(0,C.jsx)(`span`,{className:`split-flap-text__char`,children:e.flipping?e.next:e.current})}),e.flipping&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`span`,{className:`split-flap-text__flap split-flap-text__flap--front`,children:(0,C.jsx)(`span`,{className:`split-flap-text__char`,children:e.current===` `?`\xA0`:e.current})},`front-${t}-${e.tick}`),(0,C.jsx)(`span`,{className:`split-flap-text__flap split-flap-text__flap--back`,children:(0,C.jsx)(`span`,{className:`split-flap-text__char`,children:e.next===` `?`\xA0`:e.next})},`back-${t}-${e.tick}`)]})]},`${t}-${j.length}`))})]})};function J(e={}){let{once:t=!1,threshold:n=0,rootMargin:r}=e,i=(0,S.useRef)(null),[a,o]=(0,S.useState)(!1);return(0,S.useEffect)(()=>{let e=i.current;if(!e)return;let a=()=>{};return a=v(e,e=>{if(!e){t||o(!1);return}o(!0),t&&a()},{threshold:n,rootMargin:r}),()=>a()},[t,n,r]),[i,a]}var Y=`font-[family-name:var(--cs-display)] text-[clamp(2.75rem,12vw,3.6rem)] leading-none tracking-[var(--cs-track-display)] text-[var(--cs-ice)] md:text-[clamp(3.2rem,6.4vw,4.8rem)]`,X=`font-[family-name:var(--cs-body)] text-[0.92rem] leading-snug font-normal text-[var(--cs-ice)] sm:text-[1.08rem]`,Z=`font-[family-name:var(--cs-body)] text-[0.78rem] leading-snug text-[var(--cs-caption)]`,ve=`#07060C`,Q={glowColor:`248 100 74`,colors:[s.accent,s.glint,s.void],edgeSensitivity:46,coneSpread:8,glowRadius:12},ye=`bg-[color-mix(in_srgb,#07060C_62%,transparent)]`,be=`justify-start`;function xe(){let{t:e}=a(),t=e(`offers.verbs`),n=t.reduce((e,t)=>Math.max(e,t.length),1);return(0,C.jsxs)(`div`,{className:`cs-px-copy relative z-20 flex min-w-0 flex-col justify-start pt-[var(--cs-header-h)] pb-[var(--cs-offers-col-pb)] pl-5 pr-5 sm:pl-8 sm:pr-8 md:h-full md:min-h-0 md:justify-center md:pr-6 lg:pl-12 lg:pr-10`,children:[(0,C.jsxs)(`h2`,{id:`cs-offers-title`,className:o,children:[(0,C.jsx)(`span`,{className:`block`,children:(0,C.jsx)(x,{children:e(`offers.titlePrime`)})}),(0,C.jsx)(`span`,{className:`block`,children:e(`offers.titleRest`)})]}),(0,C.jsx)(`p`,{className:`mt-[var(--cs-offers-step)] max-w-[24rem] ${c}`,children:e(`offers.support`)}),(0,C.jsxs)(`div`,{className:`mt-[var(--cs-offers-step)] flex w-fit max-w-full flex-col items-start`,children:[(0,C.jsx)(`p`,{className:`sr-only`,children:e(`offers.srVerbs`)}),(0,C.jsx)(`p`,{"aria-hidden":!0,className:`mb-2 font-[family-name:var(--cs-body)] text-[0.95rem] leading-relaxed font-normal text-[var(--cs-ice)] sm:mb-2.5 sm:text-[1.02rem]`,children:e(`offers.leadIn`)}),(0,C.jsx)(_e,{"aria-hidden":!0,words:[...t],loop:!0,charset:`AĄBCĆDEĘFGHIJKLŁMNŃOÓPQRSŚTUVWXYZŹŻ`,padTo:n,flipsPerChar:5,flipDuration:.1,stagger:.045,cycleDelay:2e3,tileColor:`#161222`,textColor:`#F4F7FF`,tileRadius:6,gap:`0.1em`,fontSize:`var(--cs-offers-flap)`,className:`max-w-full gap-[0.1em]`})]}),(0,C.jsx)(`div`,{className:`mt-[var(--cs-offers-step)]`,children:(0,C.jsx)(h,{})})]})}function $({offer:e,animated:t}){return(0,C.jsx)(N,{className:`w-full ${ye}`,contentClassName:be,mesh:!1,edgeSensitivity:Q.edgeSensitivity,glowColor:Q.glowColor,backgroundColor:`rgba(10, 8, 18, 0.28)`,borderRadius:22,glowRadius:Q.glowRadius,glowIntensity:.55,coneSpread:Q.coneSpread,animated:t,colors:[...Q.colors],fillOpacity:0,children:(0,C.jsxs)(`div`,{"data-offers-card":!0,className:`flex flex-col justify-start px-5 py-[var(--cs-offers-card-py)] text-left md:px-8 lg:px-9`,children:[(0,C.jsx)(`p`,{className:d,children:e.kicker}),(0,C.jsxs)(`p`,{className:`mt-1.5 flex items-end gap-[0.3em] sm:mt-3`,children:[(0,C.jsx)(`span`,{className:Y,children:e.figure}),(0,C.jsx)(`span`,{className:`mb-[0.08em] font-[family-name:var(--cs-body)] text-[clamp(1.15rem,2vw,1.4rem)] leading-none font-medium text-[var(--cs-gold)]`,children:e.unit})]}),(0,C.jsxs)(`p`,{className:`mt-2 sm:mt-3 ${X}`,children:[(0,C.jsx)(`span`,{className:`block`,children:e.lead}),(0,C.jsx)(`span`,{className:`block`,children:e.rest})]}),(0,C.jsx)(`p`,{className:`mt-1.5 ${Z}`,children:e.note})]})})}function Se(){let{t:e}=a(),t=e(`offers.items`),n=l(),[r,i]=J({once:!0,threshold:.45});f(r,!n);let o=i&&!n;return(0,C.jsxs)(`section`,{ref:r,"aria-labelledby":`cs-offers-title`,"data-scene":`offers`,className:`cs-scene cs-px relative isolate overflow-hidden text-[var(--cs-ice)]`,style:{backgroundColor:ve},children:[(0,C.jsx)(`div`,{"aria-hidden":!0,className:`cs-px-plane pointer-events-none absolute inset-0`,children:(0,C.jsx)(ge,{preset:`tide`,color:`#241C3A`,glintColor:s.accent,backgroundColor:ve,speed:.32,contrast:1.7,fog:.22,glint:1.2,gap:4,interactive:!1,intro:!n})}),(0,C.jsx)(`div`,{"aria-hidden":!0,className:u}),(0,C.jsx)(`div`,{className:`relative z-20 flex h-full min-h-0 flex-col`,children:(0,C.jsxs)(`div`,{className:`relative flex min-h-0 flex-1 flex-col md:grid md:grid-cols-2`,children:[(0,C.jsx)(xe,{}),(0,C.jsx)(`ul`,{className:`cs-px-mid relative flex min-h-0 flex-1 flex-col justify-center gap-[var(--cs-offers-card-gap)] px-5 pb-[var(--cs-offers-list-pb)] sm:px-8 md:h-full md:flex-none md:justify-center md:pt-[var(--cs-header-h)] md:pr-8 md:pl-6 lg:pr-12 lg:pl-8`,children:t.map(e=>(0,C.jsx)(`li`,{className:`min-w-0`,children:(0,C.jsx)($,{offer:e,animated:o})},e.id))})]})})]})}export{Se as default};