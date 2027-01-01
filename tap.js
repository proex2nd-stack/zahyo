const M=[[1,.25],[1.2,.25],[1.4,.3],[1.6,.35],[1.7,.35],[2,.4],[2.3,.4],[2.5,.45],[2.6,.45],[3,.5],[4,.7],[5,.8],[6,1],[7,1],[8,1.25],[10,1.5],[12,1.75],[14,2],[16,2],[18,2.5],[20,2.5],[22,2.5],[24,3],[27,3],[30,3.5]];
// name, TPI, G, Rc(PT), Rp(PS)
const P=[["1/16",28,6.7,6.2,6.5],["1/8",28,8.8,8.2,8.5],["1/4",19,11.8,10.9,11.4],["3/8",19,15.25,14.4,14.9],["1/2",14,19,18,18.5],["5/8",14,21],["3/4",14,24.5,23,24],["7/8",14,28.25],["1",11,30.75,29,30],["1-1/4",11,39.25,38,39],["1-1/2",11,45.25,44,45],["2",11,57,55,56]];
(()=>{
const $=id=>document.getElementById(id);
const KIND={M:"メートルねじ",G:"G（PF）平行",Rc:"PT（Rc）テーパ",Rp:"PS（Rp）平行"}, COL={G:2,Rc:3,Rp:4};
const list=()=>$("tk").value==="M"?M:P.filter(r=>r[COL[$("tk").value]]);
function fill(){$("tz").innerHTML=list().map((r,i)=>`<option value="${i}">${$("tk").value==="M"?"M"+r[0]:r[0]}</option>`).join("");pick()}
function pick(){const r=list()[$("tz").value];$("tp").value=$("tk").value==="M"?r[1]:(25.4/r[1]).toFixed(4);$("tp").readOnly=$("tk").value!=="M";show()}
function show(){
  const k=$("tk").value,r=list()[$("tz").value],p=k==="M"?Number($("tp").value.normalize("NFKC")):25.4/r[1];
  if(!(p>0)){$("r3").innerHTML='<p class="err">ピッチを入れてください。</p>';return}
  let hole;
  if(k==="M"){const std=p===r[1]&&({8:6.8,12:10.3})[r[0]];hole=std||Number((r[0]-p).toFixed(2))}else hole=r[COL[k]];
  const s=Number($("ts").value.normalize("NFKC")),ok=s>0;
  $("r3").innerHTML=`<table><tr><th>下穴径</th><td>φ${hole}</td></tr><tr><th>ピッチ</th><td>${p.toFixed(k==="M"?2:4)}</td></tr>${k==="M"?"":`<tr><th>山数</th><td>${r[1]}山</td></tr>`}<tr><th>送り F（mm/min、G94）</th><td>${ok?(s*p).toFixed(k==="M"?1:2):"回転数を入力"}</td></tr></table>`;
}
$("tk").innerHTML=Object.entries(KIND).map(([v,t])=>`<option value="${v}">${t}</option>`).join("");
$("tk").onchange=fill;$("tz").onchange=pick;$("tp").oninput=$("ts").oninput=show;fill();
})();
