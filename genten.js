const deg=Math.PI/180;
function genten(mx,mz,bx,bz,i,j,a){
  const u=bx-mx+i, v=mz-bz+j;
  if(u===0&&v===0) throw "原点が回転中心と同じ位置になるため計算できません。";
  const r=Math.hypot(u,v), c=Math.atan2(v,u)-a*deg;
  return {x:mx+r*Math.cos(c), z:mz-r*Math.sin(c)};
}
// fx-5800P の WORKOFFSET。z0〜z270 は B0/90/180/270 の測定値
function work(mx,mz,z0,z90,z180,z270,u,v){
  const dx=(z90-z270)/2, dz=(z180-z0)/2, cx=mx+dx, cz=mz-dz;
  if(u===0&&v===0) return {cx,cz,b:0,x:cx,z:cz};
  const l=Math.atan2(v,u)/deg+90, U=u+dx, V=v+dz, r=Math.hypot(U,V), p=Math.atan2(V,U)-l*deg;
  return {cx,cz,b:(l+360)%360,x:mx+r*Math.cos(p),z:mz-r*Math.sin(p)};
}
if(typeof module!=="undefined") module.exports={genten,work};
if(typeof document!=="undefined"){
  const $=id=>document.getElementById(id);
  const DEF={MAZAK:[-280.09,-610],HITACHI:[0,-720],ENSHU:[-250,-600],MAKINO:[0,-575]};
  let s={m:"MAZAK",k:{},v:{}};
  try{s=Object.assign(s,JSON.parse(localStorage.getItem("genten2")))}catch{}
  const save=()=>{try{localStorage.setItem("genten2",JSON.stringify(s))}catch{}};
  const num=id=>{const t=$(id).value.normalize("NFKC").trim(),n=Number(t);if(t===""||!isFinite(n))throw "空欄や数字でない値があります。";return n};
  const row=(a,b)=>`<tr><th>${a}</th><td>${b}</td></tr>`, f=n=>(Math.abs(n)<0.0005?0:n).toFixed(3);
  const load=()=>{const k=s.k[s.m]||DEF[s.m];for(const p of["g","w"]){$(p+"m").value=s.m;$(p+"mx").value=k[0];$(p+"mz").value=k[1]}$("r5").innerHTML=$("r6").innerHTML=""};
  const setup=(p,panel,btn,out,ids,calc)=>{
    $(p+"m").innerHTML=Object.keys(DEF).map(n=>`<option>${n}</option>`).join("");
    ids.forEach(id=>{if(s.v[id]!==undefined)$(id).value=s.v[id]});
    $(p+"m").onchange=()=>{s.m=$(p+"m").value;save();load()};
    $(panel).oninput=e=>{if(e.target.id===p+"m")return;s.k[s.m]=[$(p+"mx").value,$(p+"mz").value];ids.forEach(id=>s.v[id]=$(id).value);save();$(out).innerHTML=""};
    $(btn).onclick=()=>{try{$(out).innerHTML=calc([p+"mx",p+"mz",...ids].map(num))}catch(e){$(out).innerHTML=`<p class="err">${e}</p>`}};
  };
  setup("g","p5","g5","r5",["gbx","gbz","gi","gj","ga"],a=>{const p=genten(...a);return `<table>${row("原点X",f(p.x))}${row("原点Z",f(p.z))}</table>`});
  setup("w","p6","g6","r6",["z0","z90","z180","z270","wu","wv"],a=>{const p=work(...a);return `<table><tr><th colspan="2">中心座標（B0）</th></tr>${row("X",f(p.cx))}${row("Z",f(p.cz))}<tr><th colspan="2">${$("wg").value}</th></tr>${row("角度B",f(p.b))}${row("X",f(p.x))}${row("Z",f(p.z))}</table>`});
  $("wg").onchange=()=>$("r6").innerHTML="";
  $("next").onclick=()=>{const g=$("wg");g.selectedIndex=(g.selectedIndex+1)%g.options.length;$("wu").value=$("wv").value="";s.v.wu=s.v.wv="";save();$("r6").innerHTML="";$("wu").focus()};
  load();
}
