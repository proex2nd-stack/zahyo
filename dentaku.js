const FN={"sin(":x=>Math.sin(x*Math.PI/180),"cos(":x=>Math.cos(x*Math.PI/180),"tan(":x=>Math.abs(x%180)===90?NaN:Math.tan(x*Math.PI/180),
"sin⁻¹(":x=>Math.asin(x)*180/Math.PI,"cos⁻¹(":x=>Math.acos(x)*180/Math.PI,"tan⁻¹(":x=>Math.atan(x)*180/Math.PI,"√(":Math.sqrt,"(":x=>x};
function calc(t,ans){
  let i=0;const num=c=>/^[0-9.]$/.test(c);
  const expr=()=>{let v=term();while(t[i]==="+"||t[i]==="−")v=t[i++]==="+"?v+term():v-term();return v};
  const starts=c=>c!==undefined&&(num(c)||c in FN||c==="π"||c==="Ans");
  const term=()=>{let v=unary();for(;;){if(t[i]==="×"){i++;v*=unary()}else if(t[i]==="÷"){i++;v/=unary()}else if(starts(t[i]))v*=power();else return v}};
  const unary=()=>t[i]==="−"?(i++,-unary()):power();
  const power=()=>{let v=atom();while(t[i]==="²"){i++;v*=v}if(t[i]==="^"){i++;v=v**unary()}return v};
  const atom=()=>{const c=t[i];
    if(c!==undefined&&num(c)){let s="";while(i<t.length&&num(t[i]))s+=t[i++];const v=Number(s);if(isNaN(v))throw 0;return v}
    i++;if(c==="π")return Math.PI;if(c==="Ans")return ans;
    if(c in FN){const v=expr();if(t[i]===")")i++;else if(i<t.length)throw 0;return FN[c](v)}
    throw 0};
  const v=expr();if(i<t.length||!isFinite(v))throw 0;return Number(v.toPrecision(12));
}
if(typeof module!=="undefined") module.exports={calc};
if(typeof document!=="undefined"){
  let t=[],ans=0,done=false;const $=id=>document.getElementById(id);
  const keys=["sin(","cos(","tan(","√(","²","sin⁻¹(","cos⁻¹(","tan⁻¹(","^","π","7","8","9","⌫","C","4","5","6","×","÷","1","2","3","+","−","0",".","(",")","Ans","="];
  $("keys").innerHTML=keys.map(k=>`<button data-k="${k}">${k==="("?k:k.replace(/\($/,"")}</button>`).join("");
  $("keys").onclick=e=>{const k=e.target.dataset.k;if(!k)return;
    if(k==="="){if(!t.length)return;try{ans=calc(t,ans);$("ans").textContent=ans;done=true}catch{$("ans").textContent="式を確認してください"}return}
    if(done){t=["+","−","×","÷","^","²"].includes(k)?["Ans"]:k==="⌫"?t:[];done=false}
    if(k==="C"){t=[];$("ans").textContent="0"}else if(k==="⌫")t.pop();else t.push(k);
    $("exp").textContent=t.join("")};
}
