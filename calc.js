const RAD=Math.PI/180;
function pcd(d,n,s,cx,cy){
  return Array.from({length:n},(_,i)=>{const a=s+360*i/n;return{a,x:cx+d/2*Math.cos(a*RAD),y:cy+d/2*Math.sin(a*RAD)}});
}
// s=[a,b,c], g=[A,B,C] (null = unknown). returns list of solutions
function tri(s,g){
  const ns=s.filter(v=>v!==null).length, ng=g.filter(v=>v!==null).length;
  if(ns+ng!==3||!ns) throw "値はちょうど3つ（辺を1つ以上）入れてください。";
  if(s.some(v=>v!==null&&!(v>0))||g.some(v=>v!==null&&!(v>0&&v<180))) throw "辺は0より大きく、角は0〜180の間で入れてください。";
  const side=(x,y,C)=>Math.sqrt(x*x+y*y-2*x*y*Math.cos(C*RAD));
  const ang=(o,x,y)=>Math.acos(Math.max(-1,Math.min(1,(x*x+y*y-o*o)/(2*x*y))))/RAD;
  const fromSides=q=>{const[a,b,c]=q;if(a+b<=c||b+c<=a||a+c<=b) throw "この3辺では三角形になりません。";return{s:q,g:[ang(a,b,c),ang(b,a,c),ang(c,a,b)]}};
  if(ns===3) return [fromSides(s)];
  if(ng===2){
    const G=g.slice(), m=G.indexOf(null); G[m]=180-G.reduce((t,v)=>t+(v||0),0);
    if(!(G[m]>0)) throw "角度の合計が180°以上になっています。";
    const k=s.findIndex(v=>v!==null), r=s[k]/Math.sin(G[k]*RAD);
    return [{s:G.map(v=>r*Math.sin(v*RAD)),g:G}];
  }
  const k=g.findIndex(v=>v!==null), m=s.indexOf(null);
  if(k===m){const q=s.slice(),[i,j]=[0,1,2].filter(v=>v!==m);q[m]=side(q[i],q[j],g[k]);return[fromSides(q)]}
  const o=3-k-m; // other known side
  let v=s[o]*Math.sin(g[k]*RAD)/s[k];
  if(v>1+1e-12) throw "この値では三角形になりません。";
  const first=Math.asin(Math.min(1,v))/RAD, out=[];
  for(const B of [...new Set([first,180-first])]){
    const C=180-g[k]-B; if(C<=1e-9) continue;
    const S=s.slice(),G=[];G[k]=g[k];G[o]=B;G[m]=C;S[m]=s[k]*Math.sin(C*RAD)/Math.sin(g[k]*RAD);
    out.push({s:S,g:G});
  }
  if(!out.length) throw "この値では三角形になりません。";
  return out;
}
if(typeof module!=="undefined") module.exports={pcd,tri};
if(typeof document!=="undefined"){
const $=id=>document.getElementById(id);
const f=v=>(Math.abs(v)<0.0005?0:v).toFixed(3);
const num=id=>{const t=$(id).value.normalize("NFKC").trim();if(t==="")return null;const v=Number(t);if(!isFinite(v))throw "数字を確認してください。";return v};
const run=(out,fn)=>{try{$(out).innerHTML=fn()}catch(e){$(out).innerHTML=`<p class="err">${e}</p>`}};
for(const i of [1,2,3,4,5,6,7]) $("t"+i).onclick=()=>{for(const j of [1,2,3,4,5,6,7]){$("p"+j).hidden=i!==j;$("t"+j).className=i===j?"on":""}};
$("g1").onclick=()=>run("r1",()=>{
  const [d,n,s,cx,cy]=["d","n","s","cx","cy"].map(num);
  if(!(d>0)||!Number.isInteger(n)||n<1||n>360||s===null) throw "PCD、穴数（1〜360の整数）、開始角度を入れてください。";
  const p=pcd(d,n,s,cx||0,cy||0);
  const dots=pcd(160,n,s,0,0).map((q,i)=>`<circle cx="${q.x}" cy="${-q.y}" r="4"/><text x="${q.x*1.18}" y="${-q.y*1.18+4}" font-size="${n>24?6:11}" text-anchor="middle">${i+1}</text>`).join("");
  return `<svg viewBox="-110 -110 220 220"><circle r="80" stroke-dasharray="4 3"/><path d="M-90 0H90M0 -90V90" opacity=".4"/>${dots}</svg><table><tr><th>No</th><th>角度</th><th>X</th><th>Y</th></tr>${p.map((q,i)=>`<tr><td>${i+1}</td><td>${f(q.a)}</td><td>${f(q.x)}</td><td>${f(q.y)}</td></tr>`).join("")}</table>`;
});
$("g2").onclick=()=>run("r2",()=>{
  const r=tri(["a","b","c"].map(num),["A","B","C"].map(num));
  return r.map((t,i)=>`<table>${r.length>1?`<tr><th colspan="2">答え${i+1}（2通りあります）</th></tr>`:""}${["辺a","辺b","辺c"].map((l,j)=>`<tr><th>${l}</th><td>${f(t.s[j])}</td></tr>`).join("")}${["角A","角B","角C"].map((l,j)=>`<tr><th>${l}</th><td>${f(t.g[j])}°</td></tr>`).join("")}</table>`).join("");
});
$("clr").onclick=()=>{["a","b","c","A","B","C"].forEach(i=>$(i).value="");$("r2").innerHTML=""};
if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
}
