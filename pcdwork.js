// 右が0°。Vのプラスは機械のZマイナス側なので V は符号が逆
function holeUV(d,n,start,h){
  const a=(start+360*(h-1)/n)*Math.PI/180, r=x=>Math.round(x*1e6)/1e6+0;
  return {u:r(d/2*Math.cos(a)), v:r(-d/2*Math.sin(a))};
}
if(typeof module!=="undefined") module.exports={holeUV};
if(typeof document!=="undefined"){
  const $=id=>document.getElementById(id), IDS=["wmode","wpcd","wn","wst","wh"];
  try{const s=JSON.parse(localStorage.getItem("pcdwork"));IDS.forEach(id=>$(id).value=s[id])}catch{}
  const num=id=>{const t=$(id).value.normalize("NFKC").trim();return t===""?NaN:Number(t)};
  const apply=()=>{
    const on=$("wmode").value==="pcd";
    $("pcdbox").hidden=!on;$("wu").readOnly=$("wv").readOnly=on;
    if(on){
      const d=num("wpcd"),n=num("wn"),st=num("wst"),h=num("wh");
      const ok=d>0&&Number.isInteger(n)&&n>0&&isFinite(st)&&Number.isInteger(h)&&h>=1&&h<=n;
      const p=ok?holeUV(d,n,st,h):null;
      $("wu").value=ok?p.u.toFixed(3):"";$("wv").value=ok?p.v.toFixed(3):"";
    }
    try{localStorage.setItem("pcdwork",JSON.stringify(Object.fromEntries(IDS.map(id=>[id,$(id).value]))))}catch{}
  };
  for(const id of IDS) $(id).addEventListener("input",()=>{apply();$("r6").innerHTML=""});
  $("wmode").addEventListener("change",()=>{apply();$("r6").innerHTML=""});
  const next=$("next").onclick;
  $("next").onclick=()=>{
    if($("wmode").value!=="pcd") return next();
    const n=num("wn"),h=num("wh"),g=$("wg");
    if(!(n>0&&h>=1)) return;
    $("wh").value=h%n+1;g.selectedIndex=(g.selectedIndex+1)%g.options.length;apply();$("g6").click();
  };
  apply();
}
