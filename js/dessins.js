// Illustrations des exercices : une figurine vue de profil (ou de face), dessinée en SVG et animée
// entre une position de départ (A) et une position d'arrivée (B). Tout est dessiné ici : aucune image externe.
//
// Angles en degrés, pour chaque segment du corps : 0 = vers le bas, 90 = vers l'avant (la droite),
// 180 = vers le haut, -90 = vers l'arrière (la gauche).
// t : tronc (de la hanche vers les épaules), hd : tête, ua/fa : bras/avant-bras proches, ua2/fa2 : côté éloigné,
// th/sh/ft : cuisse/jambe/pied proches, th2/sh2/ft2 : côté éloigné.
// at : [point, x, y] place le point voulu (A cheville, T orteils, H hanche, W main, K genou, S épaule, C tête, E coude)
// ra : 1 = angles des bras comptés par rapport au tronc (pratique quand le tronc penche).
(function(){
const LEN={t:50,ua:28,fa:26,th:40,sh:38,ft:12,hd:16};
const D=a=>{const r=a*Math.PI/180;return [Math.sin(r),Math.cos(r)]};
const add=(p,a,l)=>{const d=D(a);return [p[0]+d[0]*l,p[1]+d[1]*l]};
const BASE={bend:0,t:180,ua:0,fa:0,th:0,sh:0,ft:90,at:['A',100,154]};
const FLOOR=160;
function norm(p){
  p=Object.assign({},BASE,p);
  for(const k of ['ua','fa','th','sh','ft'])if(p[k+'2']==null)p[k+'2']=p[k];
  if(p.ra){const r=p.t-180;for(const k of ['ua','fa','ua2','fa2'])p[k]+=r}
  if(p.hd==null)p.hd=p.t;
  return p;
}
function joints(p){
  const f=p.front?1:0;
  const H=[0,0],S=add(H,p.t,LEN.t);
  const J={H,S,C:add(S,p.hd,LEN.hd)};
  J.S1=f?[S[0]+12,S[1]+2]:S;J.S2=f?[S[0]-12,S[1]+2]:S;
  J.H1=f?[7,0]:H;J.H2=f?[-7,0]:H;
  J.E=add(J.S1,p.ua,LEN.ua);J.W=add(J.E,p.fa,LEN.fa);
  J.E2=add(J.S2,p.ua2,LEN.ua);J.W2=add(J.E2,p.fa2,LEN.fa);
  J.K=add(J.H1,p.th,LEN.th);J.A=add(J.K,p.sh,LEN.sh);J.T=add(J.A,p.ft,f?6:LEN.ft);
  J.K2=add(J.H2,p.th2,LEN.th);J.A2=add(J.K2,p.sh2,LEN.sh);J.T2=add(J.A2,p.ft2,f?6:LEN.ft);
  const [j,x,y]=p.at,o=J[j],dx=x-o[0],dy=y-o[1];
  for(const k in J)J[k]=[J[k][0]+dx,J[k][1]+dy];
  return J;
}
const lerp=(a,b,u)=>a+(b-a)*u;
function mix(a,b,u){const o={};for(const k in a){const va=a[k],vb=b[k];
  if(typeof va==='number')o[k]=lerp(va,vb,u);else if(Array.isArray(va))o[k]=va.map((v,i)=>typeof v==='number'?lerp(v,vb[i],u):v);else o[k]=va}return o}
const r1=n=>Math.round(n*10)/10;
const P=p=>r1(p[0])+' '+r1(p[1]);
const chain=(...ps)=>'M'+ps.map(P).join('L');
// Objets portés : renvoient une liste de formes {k:'c'|'p', cls, ...} calculées pour une image.
function gear(g,J){
  const out=[];
  for(const it of g){
    const [type,...a]=it;
    if(type==='bb'){const p=J[a[0]||'W'];out.push({k:'p',cls:'bar',d:'M'+P([p[0]-3,p[1]])+'L'+P([p[0]+3,p[1]])},{k:'c',cls:'plate',cx:p[0],cy:p[1],r:a[1]||16},{k:'c',cls:'hub',cx:p[0],cy:p[1],r:3})}
    if(type==='db'){for(const j of (a.length?a:['W2','W'])){const p=J[j];out.push({k:'c',cls:j.endsWith('2')?'dbf':'db',cx:p[0],cy:p[1],r:7})}}
    if(type==='kb'){const p=J[a[0]||'W'];out.push({k:'p',cls:'kbh',d:'M'+P([p[0]-5,p[1]+3])+'L'+P([p[0]+5,p[1]+3])},{k:'c',cls:'db',cx:p[0],cy:p[1]+12,r:9})}
    if(type==='cable'){const p=J[a[2]||'W'];out.push({k:'p',cls:'cable',d:'M'+r1(a[0])+' '+r1(a[1])+'L'+P(p)},{k:'c',cls:'hub2',cx:p[0],cy:p[1],r:4})}
    if(type==='roll'){const p=J[a[0]];out.push({k:'c',cls:'roll',cx:p[0]+(a[1]||0),cy:p[1]+(a[2]||0),r:6})}
    if(type==='pad'){const p=J[a[0]],d=D(a[1]),l=(a[2]||22)/2;out.push({k:'p',cls:'pad',d:'M'+P([p[0]-d[0]*l,p[1]-d[1]*l])+'L'+P([p[0]+d[0]*l,p[1]+d[1]*l])})}
  }
  return out;
}
// Décor fixe.
function scene(s,nofloor){
  let o=nofloor?'':`<path class="floor" d="M4 ${FLOOR}H196"/>`;
  if(!s)return o;
  for(const it of s){
    const [type,...a]=it;
    if(type==='bench'){const [x1,x2,y]=a;o+=`<path class="eq" d="M${x1} ${y}H${x2}"/><path class="leg" d="M${x1+8} ${y+4}V${FLOOR}M${x2-8} ${y+4}V${FLOOR}"/>`}
    if(type==='incl'){const [x1,y1,x2,y2,sx]=a;o+=`<path class="eq" d="M${x1} ${y1}L${x2} ${y2}"/>`+(sx!=null?`<path class="eq" d="M${x2} ${y2}H${sx}"/><path class="leg" d="M${(x2+sx)/2} ${y2+4}V${FLOOR}"/>`:'')}
    if(type==='bar'){const [x1,x2,y]=a;o+=`<path class="leg" d="M${x2} ${y}V${FLOOR}"/><path class="eq2" d="M${x1} ${y}H${x2}"/>`}
    if(type==='tower'){const [x,y]=a;o+=`<path class="tower" d="M${x} ${FLOOR}V${Math.min(y,FLOOR)-6}"/><circle class="hub2" cx="${x}" cy="${y}" r="4"/>`}
    if(type==='box'){const [x,y,w,h]=a;o+=`<rect class="box" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`}
    if(type==='seat'){const [x1,x2,y]=a;o+=`<path class="eq" d="M${x1} ${y}H${x2}"/><path class="leg" d="M${(x1+x2)/2} ${y+4}V${FLOOR}"/>`}
    if(type==='wall'){o+=`<path class="leg" d="M${a[0]} 20V${FLOOR}"/>`}
    if(type==='raw'){o+=`<path class="${a[1]||'eq'}" d="${a[0]}"/>`}
    if(type==='mat'){o+=`<path class="mat" d="M${a[0]||20} ${FLOOR-2}H${a[1]||180}"/>`}
  }
  return o;
}
// Tronc légèrement courbé si bend (positif = dos rond vers l'arrière du tronc).
function trunk(J,p){const m=[(J.H[0]+J.S[0])/2,(J.H[1]+J.S[1])/2],n=D(p.t-90),b=p.bend||0;return 'M'+P(J.H)+'Q'+P([m[0]+n[0]*b,m[1]+n[1]*b])+' '+P(J.S)}
function shapes(p){
  const J=joints(p),f=!!p.front;
  const L=[
    {k:'p',cls:f?'limb':'far',d:chain(J.H2,J.K2,J.A2,J.T2)},
    {k:'p',cls:f?'limb':'far',d:chain(J.S2,J.E2,J.W2)},
    {k:'p',cls:'trunk',d:trunk(J,p)+(f?'M'+P(J.S1)+'L'+P(J.S2)+'M'+P(J.H1)+'L'+P(J.H2):'')},
    {k:'p',cls:'limb',d:chain(J.H1,J.K,J.A,J.T)},
    {k:'c',cls:'head',cx:J.C[0],cy:J.C[1],r:10}
  ];
  const G=gear(p.g||[],J);
  const back=G.filter(x=>x.cls==='dbf'),top=G.filter(x=>x.cls==='db'||x.cls==='roll'),front=G.filter(x=>!back.includes(x)&&!top.includes(x));
  // ordre : membres éloignés, objets éloignés, tronc, jambe proche, tête, disques, bras proche, haltères
  return [L[0],L[1],...back,L[2],L[3],L[4],...front,{k:'p',cls:'limb',d:chain(J.S1,J.E,J.W)},...top];
}
const ease=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
// Rend l'illustration. opts.anim=false pour une image fixe (position A).
function svg(ex,opts={}){
  const d=ex&&ex.draw;if(!d)return '';
  const A=norm(Object.assign({},d.base||{},d.a)),B=norm(Object.assign({},d.base||{},d.b||d.a));
  A.g=B.g=d.g||A.g||[];
  const N=8,frames=[];
  for(let i=0;i<=N;i++)frames.push(shapes(mix(A,B,ease(i/N))));
  const seq=[...frames,...frames.slice(0,-1).reverse()];
  const dur=(d.dur||2.4)+'s',still=opts.anim===false||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  if(opts.frame!=null)frames[0]=frames[opts.frame];
  const body=frames[0].map((s,idx)=>{
    if(s.k==='c'){
      const an=still?'':`<animate attributeName="cx" dur="${dur}" repeatCount="indefinite" values="${seq.map(f=>r1(f[idx].cx)).join(';')}"/><animate attributeName="cy" dur="${dur}" repeatCount="indefinite" values="${seq.map(f=>r1(f[idx].cy)).join(';')}"/>`;
      return `<circle class="${s.cls}" cx="${r1(s.cx)}" cy="${r1(s.cy)}" r="${s.r}">${an}</circle>`;
    }
    const an=still?'':`<animate attributeName="d" dur="${dur}" repeatCount="indefinite" values="${seq.map(f=>f[idx].d).join(';')}"/>`;
    return `<path class="${s.cls}" d="${s.d}">${an}</path>`;
  }).join('');
  return `<svg class="fig" viewBox="0 -18 200 186" role="img" aria-label="${(ex.name||'').replace(/"/g,'')}"><g${d.zoom?` transform="translate(${r1(100*(1-d.zoom))} ${r1(168*(1-d.zoom))}) scale(${d.zoom})"`:''}>${scene(d.s,d.nofloor)}${body}</g></svg>`;
}
window.GB_DRAW={svg,joints:p=>joints(norm(p))};
})();
