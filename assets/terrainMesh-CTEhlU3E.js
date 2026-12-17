import{B as e,C as t,D as n,H as r,I as i,M as a,N as o,O as s,T as c,W as l,X as u,_ as d,b as f,c as p,d as m,f as h,h as g,it as _,m as v,o as y,rt as b,s as x,y as S}from"./GLTFLoader-BC0tBPtY.js";var C={"~":-10,"-":-1.8,s:-10,j:-1.8,b:1.1,g:8,r:8,h:23,S:23};function w(e,t,n){let r=e*374761393+t*668265263+n*982451653|0;return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/0xffffffff}function T(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=w(r,i,n),u=w(r+1,i,n),d=w(r,i+1,n),f=w(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}function E(e,t,n=1,r=4){let i=0,a=.5,o=1,s=0;for(let c=0;c<r;c++)i+=a*T(e*o,t*o,n+c*17),s+=a,a*=.5,o*=2;return i/s}var D=e=>e===`~`||e===`-`||e===`s`||e===`j`;function O(e){let{width:t,height:n,tiles:r}=e,i=new Float32Array(t*n),a=(e,i)=>r[Math.max(0,Math.min(n-1,i))][Math.max(0,Math.min(t-1,e))];for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=a(n,e);i[e*t+n]=r in C?C[r]:C.g}for(let e=0;e<3;e++)for(let r=0;r<n;r++)for(let o=0;o<t;o++){if(a(o,r)!==`C`)continue;let s=e===0?-99:i[r*t+o];for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let u=a(o+l,r+c);u===`C`&&e===0||D(u)&&u!==`s`||(s=Math.max(s,i[Math.max(0,Math.min(n-1,r+c))*t+Math.max(0,Math.min(t-1,o+l))]))}i[r*t+o]=s<-50?C.g:s}for(let e=0;e<n;e++)for(let n=0;n<t;n++)a(n,e)===`p`&&(i[e*t+n]=C.g);for(let e=0;e<80;e++)for(let e=0;e<n;e++)for(let r=0;r<t;r++){if(a(r,e)!==`p`)continue;let o=0,s=0;for(let[c,l]of[[1,0],[-1,0],[0,1],[0,-1]])a(r+c,e+l)!==`C`&&(o+=i[Math.max(0,Math.min(n-1,e+l))*t+Math.max(0,Math.min(t-1,r+c))],s++);s&&(i[e*t+r]=o/s)}return i}function k(e,t,n,r,i=2){let a=e.slice(),o=new Float32Array(a.length);for(let e=0;e<i;e++){for(let e=0;e<n;e++)for(let n=0;n<t;n++){let i=0,s=0;for(let o=-r;o<=r;o++){let r=Math.max(0,Math.min(t-1,n+o));i+=a[e*t+r],s++}o[e*t+n]=i/s}for(let e=0;e<n;e++)for(let i=0;i<t;i++){let s=0,c=0;for(let a=-r;a<=r;a++){let r=Math.max(0,Math.min(n-1,e+a));s+=o[r*t+i],c++}a[e*t+i]=s/c}}return a}function A(e,t=8,n={}){let{width:r,height:i,tiles:a}=e,o=n.cellSize??e.cell_size_m,s=n.seed??7,c=r*t+1,l=i*t+1,u=o/t,d=O(e),f=c*l,p=new Float32Array(r*i);for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=0;for(let o=-3;o<=3&&!n;o++)for(let s=-3;s<=3;s++)if(D(a[Math.max(0,Math.min(i-1,e+o))][Math.max(0,Math.min(r-1,t+s))])){n=1;break}let o=a[e][t];p[e*r+t]=o===`S`||o===`p`?0:n}let m=k(p,r,i,1,2),h=(e,t)=>{let n=Math.max(0,Math.min(r-1,Math.floor(e))),a=Math.max(0,Math.min(i-1,Math.floor(t)));return m[a*r+n]},g=new Float32Array(f),_=new Float32Array(f),v=new Float32Array(f),y=new Float32Array(f),b=new Float32Array(f),x=new Float32Array(f),S=new Uint8Array(f);for(let e=0;e<l;e++)for(let n=0;n<c;n++){let o=e*c+n,l=n/t,u=e/t,f=h(l,u)*7,p=l+(E(l*.35,u*.35,s)-.5)*1.3+(E(l*1.4,u*1.4,s+31)-.5)*.7+(E(l*.13,u*.13,s+41)-.5)*f,m=u+(E(l*.35+40,u*.35+40,s+3)-.5)*1.3+(E(l*1.4+9,u*1.4+9,s+33)-.5)*.7+(E(l*.13+70,u*.13+70,s+43)-.5)*f,C=Math.max(0,Math.min(r-1,Math.floor(p))),w=Math.max(0,Math.min(i-1,Math.floor(m))),T=a[w][C];g[o]=d[w*r+C],_[o]=+(T===`C`||T===`s`),v[o]=T===`b`||D(T)?1:0,y[o]=+(T===`p`),b[o]=+(T===`S`),x[o]=+(T===`s`),S[o]=+!D(T)}let C=k(g,c,l,Math.round(t*.9),3),w=k(g,c,l,1,1),T=k(_,c,l,Math.round(t*.75),2),A=k(v,c,l,Math.round(t*.4),2),j=k(y,c,l,Math.round(t*.7),2),M=k(b,c,l,Math.round(t*.5),2),N=k(x,c,l,2,1),P=new Float32Array(f),F=new Float32Array(f*4);for(let e=0;e<l;e++)for(let n=0;n<c;n++){let r=e*c+n,i=n/t,a=e/t,o=.35+.65*E(i*.3,a*.3,s+21),l=Math.min(1,T[r]*1.6)*o,d=C[r]*(1-l)+w[r]*l,f=n*u,p=e*u;if(l>.02){let e=5+E(i*.5,a*.5,s+23)*3,t=d/e,n=Math.floor(t),r=t-n,o=(n+r*r*r*(r*(r*6-15)+10))*e;d+=(o-d)*.55*l}d>.5&&(d+=(E(i*.25,a*.25,s+9)-.5)*4);let m=1-Math.abs(2*E(f*.12,p*.12,s+11)-1);d+=Math.min(1,T[r]*1.6)*(m-.5)*5,d+=Math.min(1,T[r]*1.6)*(E(f*.4,p*.4,s+12)-.5)*2,d<-.5&&(d+=(E(f*.04,p*.04,s+13)-.5)*2.5),d+=N[r]*(24+E(f*.1,p*.1,s)*10),P[r]=d,F[r*4]=A[r],F[r*4+1]=j[r],F[r*4+2]=M[r],F[r*4+3]=T[r]}let I=new Float32Array(f);for(let e=0;e<f;e++)I[e]=P[e]>0?0:1e9;let L=u,R=u*Math.SQRT2;for(let e=0;e<l;e++)for(let t=0;t<c;t++){let n=e*c+t;t>0&&(I[n]=Math.min(I[n],I[n-1]+L)),e>0&&(I[n]=Math.min(I[n],I[n-c]+L)),t>0&&e>0&&(I[n]=Math.min(I[n],I[n-c-1]+R)),t<c-1&&e>0&&(I[n]=Math.min(I[n],I[n-c+1]+R))}for(let e=l-1;e>=0;e--)for(let t=c-1;t>=0;t--){let n=e*c+t;t<c-1&&(I[n]=Math.min(I[n],I[n+1]+L)),e<l-1&&(I[n]=Math.min(I[n],I[n+c]+L)),t<c-1&&e<l-1&&(I[n]=Math.min(I[n],I[n+c+1]+R)),t>0&&e<l-1&&(I[n]=Math.min(I[n],I[n+c-1]+R))}return{sub:t,nx:c,nz:l,step:u,sizeX:r*o,sizeZ:i*o,heights:P,splat:F,shoreDist:I}}function j(e,t,n){let r=Math.max(0,Math.min(e.nx-1.001,t/e.step)),i=Math.max(0,Math.min(e.nz-1.001,n/e.step)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=e.heights,u=e.nx,d=l[o*u+a],f=l[o*u+a+1],p=l[(o+1)*u+a],m=l[(o+1)*u+a+1];return(d*(1-s)+f*s)*(1-c)+(p*(1-s)+m*s)*c}function M(e,s,l,u,g){let b=e.cell_size_m,x=(t,n)=>e.tiles[Math.floor(n/b)]?.[Math.floor(t/b)]??`~`,C=(e,t)=>j(s,e,t),w=(e,t)=>{let n=Math.round(t/s.step)*s.nx+Math.round(e/s.step);return s.splat[n*4+3]??0},T=(e,t)=>s.splat[(Math.round(t/s.step)*s.nx+Math.round(e/s.step))*4]??0,D=(e,t)=>Math.max(Math.abs(C(e+1,t)-C(e-1,t)),Math.abs(C(e,t+1)-C(e,t-1)))/2,O=new t;u.add(O);let k=[];for(let t=0;t<e.height;t++)for(let n=0;n<e.width;n++){if(e.tiles[t][n]!==`r`)continue;let r=2+Math.floor(g()*2);for(let e=0;e<r;e++){let e=n*b+.5+g()*3,r=t*b+.5+g()*3;k.push(l(`sea_rock`,{size:2+g()*3},e,C(e,r)-.3,r,g()*6.28,O))}}for(let e=0,t=0;e<2e4&&t<130;e++){let e=4+g()*(s.sizeX-8),n=4+g()*(s.sizeZ-8),r=C(e,n);r>-.2||r<-6||w(e,n)<.12&&g()>.04||(t++,k.push(l(`sea_rock`,{size:1.5+g()*4.5},e,r-.6,n,g()*6.28,O)))}let A=(e,t)=>{for(let n=0,r=0;n<4e3&&r<e;n++){let e=g()*s.sizeX,n=g()*s.sizeZ,i=C(e,n);T(e,n)<.6||i<.3||i>2.4||D(e,n)>.4||(r++,t(e,n))}};A(12,(e,t)=>k.push(l(`driftwood`,{size:2.5+g()*1.5,by:`length`},e,C(e,t)-.1,t,g()*6.28,O))),A(3,(e,t)=>k.push(l(`wreck_debris`,{size:5,by:`length`},e,C(e,t)-.2,t,g()*6.28,O))),A(10,(e,t)=>k.push(l(`sea_rock`,{size:.8+g()},e,C(e,t)-.2,t,g()*6.28,O)));let M=new i({color:8018490,roughness:.9}),N=new i({color:5126694,roughness:1}),P=[];if(e.tiles.forEach((e,t)=>[...e].forEach((e,n)=>e===`j`&&P.push([n,t]))),P.length){let e=P.map(e=>e[0]),t=P.map(e=>e[1]),n=(Math.min(...e)+.5)*b,r=Math.min(...t)*b-3,i=(Math.max(...t)+1)*b-.5;for(;r>0&&C(n,r)<1.05;)r-=.5;for(let e=r;e<=i;e+=.55){let t=new o(new y(2.6,.14,.48),M);t.position.set(n+(g()-.5)*.12,1.3,e),t.rotation.y=(g()-.5)*.05,t.castShadow=t.receiveShadow=!0,O.add(t)}for(let e=r+.4;e<=i;e+=2.6)for(let t of[-1.2,1.2]){let r=C(n+t,e)-.5,i=1.8-r;if(i<.8)continue;let a=new o(new v(.16,.18,i,6),N);a.position.set(n+t,r+i/2,e),a.castShadow=!0,O.add(a)}}let F=new c(1,0),I=new i({roughness:1,flatShading:!0}),L=new h(.35,.9,5),R=new d(.5,0),z=new i({color:9146252,roughness:1}),B=[],V=[],H=[],U=[],W=[],G=[],K=new a,q=new r,J=new S,Y=e.castle_site;for(let e=0;e<6e4;e++){let e=g()*s.sizeX,t=g()*s.sizeZ,n=x(e,t);if(!`ghC`.includes(n))continue;let r=C(e,t);if(r<2||D(e,t)>.55||Y&&e>Y.x*b-2&&e<(Y.x+Y.w)*b+2&&t>Y.y*b-2&&t<(Y.y+Y.h)*b+2)continue;let i=E(e*.06,t*.06,5),a=g(),o=E(e*.012,t*.012,9);if(n!==`C`&&r>12&&o>.6&&a<.09+(o-.6)*.8){let n=3.5+g()*4;J.set((g()-.5)*.08,g()*6.28,(g()-.5)*.08),K.compose(new _(e,r-.2,t),q.setFromEuler(J),new _(n*.42,n,n*.42)),B.push(K.clone()),V.push(new m().setHSL(.3+g()*.05,.35,.12+g()*.05))}else if(n!==`C`&&i>.62&&a<.07){let n=.7+g()*1.1;J.set(0,g()*6.28,0);let i=new m().setHSL(.22+g()*.05,.38,.13+g()*.05);for(let a=0;a<3;a++){let o=n*(a===0?1:.6+g()*.25),s=a===0?0:(g()-.5)*n*1.6,c=a===0?0:(g()-.5)*n*1.6;J.set(g(),g()*6.28,g()),K.compose(new _(e+s,r+o*.4,t+c),q.setFromEuler(J),new _(o,o*.8,o)),H.push(K.clone()),U.push(i.clone().offsetHSL(0,0,a*.025))}}else if(a<0){J.set((g()-.5)*.3,0,(g()-.5)*.3);let n=.6+g()*.7;K.compose(new _(e,r+.3*n,t),q.setFromEuler(J),new _(n,n,n)),W.push(K.clone())}else if(a<.02){J.set(g()*3,g()*3,g()*3);let n=.4+g()*.9;K.compose(new _(e,r,t),q.setFromEuler(J),new _(n,n*.6,n)),G.push(K.clone())}}let X=(e,t,r,i)=>{let a=new n(e,t,r.length);r.forEach((e,t)=>{a.setMatrixAt(t,e),i&&a.setColorAt(t,i[t])}),a.castShadow=!0,a.receiveShadow=!0,O.add(a)};return X(F,I,H,U),X((()=>{let e=[new v(.05,.07,.25,5).translate(0,.12,0),new h(.5,.45,7).translate(0,.38,0),new h(.4,.4,7).translate(0,.6,0),new h(.28,.35,7).translate(0,.82,0)],t=[];for(let n of e){let e=n.toNonIndexed();t.push(...e.getAttribute(`position`).array)}let n=new p;return n.setAttribute(`position`,new f(t,3)),n.computeVertexNormals(),n})(),new i({roughness:1,flatShading:!0}),B,V),X(L,new i({color:6253360,roughness:1}),W),X(R,z,G),{group:O,jobs:k}}var N=`
float bh(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(bh(i),bh(i+vec2(1,0)),u.x), mix(bh(i+vec2(0,1)),bh(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+vec2(17.1,9.7); a*=.5; } return s/.97; }
vec3 srgb(vec3 c){ return pow(c, vec3(2.2)); }
`,P=`
// Chalk face in face space: u runs along the cliff, v is height. Columns, cracks, ledges.
vec3 chalkFace(vec2 uv){
  float colN = fbm(vec2(uv.x*.08, uv.y*.015));
  float facet = fbm(vec2(uv.x*.25, uv.y*.08));
  vec3 c = mix(srgb(vec3(.62,.65,.67)), srgb(vec3(.92,.92,.90)), smoothstep(.3,.75, facet*.55 + colN*.45));
  float crack = smoothstep(.42,.48, abs(fract(uv.x*.09 + colN*1.4) - .5));
  float ledge = smoothstep(.44,.49, abs(fract(uv.y*.11 + colN*.9) - .5)) * step(.5, facet);
  return mix(c, srgb(vec3(.40,.43,.46)), max(crack*.7, ledge*.5));
}
`;function F(e,t){let{nx:n,nz:r,step:a,heights:s,splat:c}=e,l=new p,u=new Float32Array(n*r*3);for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=e*n+t;u[r*3]=t*a,u[r*3+1]=s[r],u[r*3+2]=e*a}let d=new Uint32Array((n-1)*(r-1)*6),f=0;for(let e=0;e<r-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t,i=r+1,a=r+n,o=a+1;d[f++]=r,d[f++]=a,d[f++]=i,d[f++]=i,d[f++]=a,d[f++]=o}l.setAttribute(`position`,new x(u,3)),l.setAttribute(`splat`,new x(c,4)),l.setIndex(new x(d,1)),l.computeVertexNormals();let m=new i({roughness:.95,metalness:0});m.onBeforeCompile=e=>{e.uniforms.uTime=t.uTime,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 splat;
varying vec4 vSplat;
varying vec3 vWP;
varying vec3 vWN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSplat = splat;
vWP = (modelMatrix*vec4(position,1.)).xyz;
vWN = normalize(mat3(modelMatrix)*normal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
varying vec4 vSplat;
varying vec3 vWP;
varying vec3 vWN;
${N}
${P}`).replace(`vec4 diffuseColor = vec4( diffuse, opacity );`,`
  vec2 p = vWP.xz;
  float n1 = fbm(p*.02), n2 = fbm(p*.12), n3 = fbm(p*1.1);
  vec3 grassDark = srgb(vec3(.31,.37,.20)), grassLight = srgb(vec3(.45,.50,.27)), grassSun = srgb(vec3(.55,.57,.33));
  vec3 g = mix(grassDark, grassLight, smoothstep(.3,.7,n1));
  g = mix(g, grassSun, smoothstep(.62,.8,n2)*.5);
  g *= .86 + .28*n3;
  g = mix(g, srgb(vec3(.27,.33,.17)), smoothstep(.55,.75, fbm(p*.6 + 7.))*.35); // painterly dark strokes
  vec3 col = g;
  // Castle site: worn turf and bare earth patches, like the concept's old foundations.
  col = mix(col, srgb(vec3(.58,.55,.40))*(.9+.2*n3), vSplat.z*smoothstep(.58,.72,n2)*.3);
  // Tracks: trodden earth with a grassy fringe.
  float pw = smoothstep(.45,.65, vSplat.y + (n2-.5)*.25); // narrower than the 2-cell track band
  col = mix(col, srgb(vec3(.66,.57,.40))*(.88+.24*n3), pw);
  // Sand: beaches and anything near sea level.
  float sw = smoothstep(.4,.62, vSplat.x + (n2-.5)*.3);
  sw = max(sw, 1. - smoothstep(1.8, 3.4, vWP.y + (n2-.5)*1.5));
  vec3 sand = srgb(vec3(.88,.77,.55))*(.92+.14*n3);
  col = mix(col, sand, sw);
  col = mix(col, srgb(vec3(.70,.62,.45)), (1.-smoothstep(.0,.8,vWP.y))*sw*.8);  // wet sand
  col = mix(col, srgb(vec3(.47,.50,.42))*(.85+.3*n2), 1.-smoothstep(-2.,-.3,vWP.y)); // seabed
  // Cliffs: by slope. Chalk with vertical streaks, layered bands and dripping moss.
  float slope = 1. - clamp(vWN.y, 0., 1.);
  float cw = smoothstep(.36, .58, slope + (n2-.5)*.18);
  vec2 tw = abs(vWN.xz); tw = tw / (tw.x + tw.y + 1e-4);
  vec3 chalk = chalkFace(vec2(vWP.z, vWP.y))*tw.x + chalkFace(vec2(vWP.x + 31., vWP.y))*tw.y;
  float along = vWP.z*tw.x + vWP.x*tw.y;
  float moss = smoothstep(.56,.72, fbm(vec2(along*.35, vWP.y*.1 + 3.))) * (.5 + .5*smoothstep(.5,.75,vSplat.w));
  chalk = mix(chalk, srgb(vec3(.42,.49,.24)), moss*.75);
  chalk = mix(chalk, srgb(vec3(.30,.33,.30)), 1.-smoothstep(-.2, 1.8, vWP.y)); // wet, dark at the waterline
  col = mix(col, chalk, cw);
  // Rocky rim along cliff tops.
  col = mix(col, srgb(vec3(.62,.64,.62))*(.8+.4*n3), smoothstep(.55,.9,vSplat.w)*(1.-cw)*smoothstep(.55,.7,n2)*.6);
  // Drifting cloud shadows.
  col *= 1. - .16*smoothstep(.55,.72, fbm(p*.004 + vec2(uTime*.004, uTime*.002)));
  vec4 diffuseColor = vec4(col, opacity);`)};let h=new o(l,m);return h.receiveShadow=!0,h.castShadow=!0,h}function I(t,n){let{nx:r,nz:i,heights:a,shoreDist:c}=t,d=new Uint8Array(r*i*4);for(let e=0;e<r*i;e++)d[e*4]=Math.max(0,Math.min(255,(a[e]+20)/24*255)),d[e*4+1]=Math.max(0,Math.min(255,c[e]/40*255)),d[e*4+3]=255;let f=new g(d,r,i,l);f.magFilter=s,f.minFilter=s,f.needsUpdate=!0;let p=new e(t.sizeX,t.sizeZ,240,240);p.rotateX(-Math.PI/2),p.translate(t.sizeX/2,0,t.sizeZ/2);let m=new u({transparent:!0,depthWrite:!1,uniforms:{uTime:n.uTime,uField:{value:f},uSize:{value:new b(t.sizeX,t.sizeZ)}},vertexShader:`
      uniform float uTime; uniform vec2 uSize; uniform sampler2D uField;
      varying vec2 vP; varying vec2 vUv;
      void main(){
        vec3 p = position;
        vUv = p.xz / uSize;
        float dist = texture2D(uField, vUv).g * 40.;
        float swell = sin(p.x*.08 + uTime*.7)*.12 + sin(p.z*.11 - uTime*.55)*.1;
        p.y += swell * smoothstep(1., 8., dist) + .05;
        vP = p.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
      }`,fragmentShader:`
      uniform float uTime; uniform sampler2D uField;
      varying vec2 vP; varying vec2 vUv;
      ${N}
      void main(){
        vec4 f = texture2D(uField, vUv);
        float ground = f.r*24. - 20.;
        float depth = -ground;
        float dist = f.g*40.;
        if (depth < -.3) discard;
        float n = fbm(vP*.06 + vec2(uTime*.01, 0.));
        float n2 = fbm(vP*.25 - vec2(0., uTime*.03));
        vec3 shallow = srgb(vec3(.56,.74,.70)), mid = srgb(vec3(.30,.50,.55)), deep = srgb(vec3(.19,.32,.40));
        vec3 col = mix(shallow, mid, smoothstep(.0, 2.2, depth));
        col = mix(col, deep, smoothstep(2.5, 11., depth + (n-.5)*3.));
        col *= .9 + .18*n2;
        // Painted streaks on open water, drifting slowly.
        float streak = smoothstep(.70,.74, fbm(vec2(vP.x*.03 + uTime*.004, vP.y*.16)));
        col = mix(col, srgb(vec3(.62,.75,.78)), streak*.35*smoothstep(4.,12.,dist));
        // Waves rolling in towards the shore, broken up by noise.
        float phase = dist*.55 - uTime*1.1 + n*6.;
        float wave = smoothstep(.86,.97, sin(phase)) * smoothstep(.35,.6,n2) * (1.-smoothstep(3.,13.,dist));
        // Lapping edge foam that breathes in and out.
        float lap = 1.1 + .55*sin(uTime*.9 + n*5.);
        float edge = 1. - smoothstep(.15, lap + n2*.8, dist);
        float edge2 = smoothstep(.55,.62, sin(dist*2.4 - uTime*1.6 + n*3.)) * (1.-smoothstep(1.,3.2,dist)) * .8;
        float foam = clamp(max(max(wave, edge), edge2), 0., 1.);
        col = mix(col, srgb(vec3(.95,.97,.96)), foam);
        float a = mix(.42, .9, smoothstep(.2, 3.5, depth));
        a = max(a, foam*.95);
        gl_FragColor = vec4(col, a);
        #include <colorspace_fragment>
      }`}),h=new o(p,m);return h.renderOrder=2,h}function L(e,n=-16){let r=new t,{nx:a,nz:s,step:c,heights:l,sizeX:u,sizeZ:d}=e,f=new i({vertexColors:!0,roughness:1}),m=e=>{let t=e.length,i=new Float32Array(t*2*3),a=new Float32Array(t*2*3);e.forEach((e,t)=>{i.set([e.x,e.h,e.z],t*6),i.set([e.x,n,e.z],t*6+3),a.set([.36,.3,.22],t*6),a.set([.18,.14,.1],t*6+3)});let s=[];for(let e=0;e<t-1;e++){let t=e*2,n=t+1,r=t+2,i=t+3;s.push(t,n,r,r,n,i)}let c=new p;c.setAttribute(`position`,new x(i,3)),c.setAttribute(`color`,new x(a,3)),c.setIndex(s),c.computeVertexNormals();let l=new o(c,f);f.side=2,r.add(l)},h=[],g=[],_=[],v=[];for(let e=0;e<a;e++)h.push({x:e*c,z:0,h:l[e]}),g.push({x:e*c,z:d,h:l[(s-1)*a+e]});for(let e=0;e<s;e++)_.push({x:0,z:e*c,h:l[e*a]}),v.push({x:u,z:e*c,h:l[e*a+a-1]});[h,g,_,v].forEach(e=>m(e));let b=new i({color:2761242,roughness:1});for(let e of[n+2,n+4.5]){let t=new o(new y(u+.2,.5,d+.2),b);t.position.set(u/2,e,d/2),r.add(t)}let S=new i({color:4024438,transparent:!0,opacity:.82,roughness:.3}),C=(e,t)=>{let n=new Float32Array(e.length*6);e.forEach((e,r)=>{let i=Math.min(e.h,.05);n.set([e.x+t[0],.05,e.z+t[1],e.x+t[0],i,e.z+t[1]],r*6)});let i=[];for(let t=0;t<e.length-1;t++){let e=t*2;i.push(e,e+1,e+2,e+2,e+1,e+3)}let a=new p;a.setAttribute(`position`,new x(n,3)),a.setIndex(i),a.computeVertexNormals();let s=new o(a,S);s.renderOrder=1,r.add(s)};return S.side=2,C(h,[0,-.04]),C(g,[0,.04]),C(_,[-.04,0]),C(v,[.04,0]),r}export{A as a,M as i,F as n,j as o,I as r,L as t};