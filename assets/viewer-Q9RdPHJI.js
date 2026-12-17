import{C as e,I as t,J as n,N as r,R as i,S as a,Y as o,a as s,d as c,g as l,it as u,r as d,t as f,u as p,w as m}from"./GLTFLoader-BC0tBPtY.js";import{t as h}from"./OrbitControls-vZgNVUGP.js";var g=`bastion.assetReview.v1`;function _(){try{return globalThis.localStorage}catch{return}}function v(e=_()){try{if(!e)return{};let t=e.getItem(g),n=t?JSON.parse(t):{};return typeof n==`object`&&n?n:{}}catch{return{}}}function y(e,t=_()){try{t?.setItem(g,JSON.stringify(e))}catch{}}function b(e,t){return e[t]??{verdict:`pending`,note:``}}function x(e,t){let n={approved:0,redo:0,pending:0};for(let r of e)n[b(t,r).verdict]++;return n}function S(e,t){return e.map(e=>{let n=b(t,e);return`${e}: ${n.verdict}${n.note?` — ${n.note}`:``}`}).join(`
`)}var C=`./`,w=e=>/^(\/|https?:)/.test(e)?e:`${C}${e}`,T=document.querySelector(`#viewer`);T.innerHTML=`
  <aside class="list">
    <h1>Bastion assets</h1>
    <p class="summary"></p>
    <nav></nav>
    <button class="export" type="button">Copy review for Claude</button>
  </aside>
  <main>
    <div class="stage">
      <canvas></canvas>
      <div class="status"></div>
      <div class="hint">Drag to orbit · scroll to zoom · ← → to step</div>
    </div>
    <section class="detail">
      <img class="concept" alt="Concept art" />
      <div class="info">
        <h2></h2>
        <p class="meta"></p>
        <div class="verdicts">
          <button type="button" data-v="approved">Approve</button>
          <button type="button" data-v="redo">Redo</button>
          <button type="button" data-v="pending">Undecided</button>
        </div>
        <textarea placeholder="Notes for this asset (what to change)"></textarea>
        <label><input type="checkbox" class="wire" /> Wireframe</label>
        <label><input type="checkbox" class="person" checked /> 1.8 m person for scale</label>
      </div>
    </section>
  </main>
`;var E=e=>T.querySelector(e),D=E(`canvas`),O=E(`.status`),k=new d({canvas:D,antialias:!0});k.setPixelRatio(Math.min(devicePixelRatio,2)),k.outputColorSpace=n;var A=new o;A.background=new c(2831424);var j=new i(30,1,.01,1e3),M=new h(j,D);M.enableDamping=!0,A.add(new m(0xdfe8ff,4866096,1.6));var N=new l(0xfff1dc,2.2);N.position.set(3,5,2),A.add(N);var P=new a(20,20,7042949,4015698);A.add(P);var F=new r(new p(.25,1.3,4,12),new t({color:0xd9a441,transparent:!0,opacity:.5}));F.position.y=.9,A.add(F);var I=new f;j.position.set(4,3.6,4),M.target.set(0,.9,0);var L,R=!1;function z(){let{clientWidth:e,clientHeight:t}=D.parentElement;k.setSize(e,t,!1),j.aspect=e/t,j.updateProjectionMatrix()}new ResizeObserver(z).observe(D.parentElement);function B(e){let t=new s().setFromObject(e),n=t.getSize(new u),r=t.getCenter(new u),i=Math.max(n.x,n.y,n.z,1.8);j.position.copy(r).add(new u(1,.9,1).normalize().multiplyScalar(i*2.4)),M.target.copy(r),F.position.x=t.max.x+.6,P.scale.setScalar(Math.max(1,i/6))}function V(e){L?.traverse(t=>{let n=t.material;n&&`wireframe`in n&&(n.wireframe=e)})}function H(t){O.textContent=`Loading…`,L&&A.remove(L),L=void 0,I.load(w(t.model),t=>{let n=t.scene,r=new s().setFromObject(n);n.position.sub(new u((r.min.x+r.max.x)/2,r.min.y,(r.min.z+r.max.z)/2));let i=new e;i.add(n),A.add(i),L=i,V(R),B(i);let a=0;i.traverse(e=>{let t=e.geometry;t&&(a+=(t.index?t.index.count:t.attributes.position.count)/3)});let o=r.getSize(new u);O.textContent=`${Math.round(a).toLocaleString()} triangles · ${o.x.toFixed(2)} × ${o.y.toFixed(2)} × ${o.z.toFixed(2)} m as exported`},void 0,()=>{F.position.x=0,j.position.set(4,3.6,4),M.target.set(0,.9,0),O.textContent=`Model not downloaded yet (${t.model}). The concept art is below.`})}k.setAnimationLoop(()=>{M.update(),k.render(A,j)});var U=v(),W=[],G=0;function K(){let e=E(`nav`);e.innerHTML=``;let t=``;W.forEach((n,r)=>{n.category!==t&&(t=n.category,e.insertAdjacentHTML(`beforeend`,`<h3>${t}</h3>`));let i=document.createElement(`button`);i.type=`button`,i.className=`item ${b(U,n.id).verdict}${r===G?` selected`:``}`,i.textContent=n.id.replace(/_/g,` `),i.onclick=()=>J(r),e.append(i)});let n=x(W.map(e=>e.id),U);E(`.summary`).textContent=`${n.approved} approved · ${n.redo} redo · ${n.pending} to review`}function q(){let e=W[G],t=b(U,e.id);E(`.concept`).src=w(e.concept),E(`h2`).textContent=e.id.replace(/_/g,` `),E(`.meta`).textContent=`${e.category} · ${e.meshy_task_id?`${e.geometry} · Meshy task ${e.meshy_task_id}`:`made on the Meshy website`}`,T.querySelectorAll(`.verdicts button`).forEach(e=>e.classList.toggle(`on`,e.dataset.v===t.verdict)),E(`textarea`).value=t.note}function J(e){G=(e+W.length)%W.length,K(),q(),H(W[G])}function Y(e){let t=W[G].id;U[t]={...b(U,t),...e},y(U),K(),q()}T.querySelectorAll(`.verdicts button`).forEach(e=>{e.onclick=()=>Y({verdict:e.dataset.v})}),E(`textarea`).oninput=e=>{let t=W[G].id;U[t]={...b(U,t),note:e.target.value},y(U)},E(`.wire`).onchange=e=>{R=e.target.checked,V(R)},E(`.person`).onchange=e=>{F.visible=e.target.checked},E(`.export`).onclick=async()=>{let e=S(W.map(e=>e.id),U);await navigator.clipboard.writeText(e).catch(()=>void 0),E(`.export`).textContent=`Copied — paste it to Claude`},window.addEventListener(`keydown`,e=>{e.target.tagName!==`TEXTAREA`&&((e.key===`ArrowRight`||e.key===`ArrowDown`)&&J(G+1),(e.key===`ArrowLeft`||e.key===`ArrowUp`)&&J(G-1))}),fetch(`${C}models/manifest.json`).then(e=>e.json()).then(e=>{W=e.models;let t=W.findIndex(e=>e.id===location.hash.slice(1));J(Math.max(0,t))});