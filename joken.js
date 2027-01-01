// ドリル: OSG AD-2D/4D（径, 各材質の回転数, 送りmm/rev 下限・上限）
const DD=[2,4,6,8,10,12,14,16,18,20];
const DF=[[.06,.08],[.08,.16],[.12,.24],[.16,.28],[.2,.3],[.21,.3],[.22,.35],[.25,.36],[.28,.38],[.3,.4]];
const DS={"FC250":[10400,7200,4800,3600,2900,2400,2050,1800,1600,1450],
"SS400・軟鋼":[12000,8000,5300,4000,3200,2700,2300,2000,1800,1600],
"S35C・S50C":[10400,7200,4800,3600,2900,2400,2050,1800,1600,1450],
"SCM 16〜28HRC":[10400,7200,4800,3600,2900,2400,2050,1800,1600,1450],
"FCD450・600":[9600,6000,4000,3000,2400,2000,1700,1500,1350,1200],
"SCM 28〜35HRC":[8800,5600,3700,2800,2200,1900,1400,1200,1050,950]};
// エンドミル: 不二越 GSXVLRE4-2.5D（S, F）
const ED=[4,6,8,10,12,16,20];
const EM={"側面":{"FC・SS・S-C":[[12000,900],[8000,1200],[6000,1200],[4800,1200],[4000,1200],[3000,900],[2400,720],.5,1.5],
"SCM 25〜35HRC":[[10300,630],[6900,680],[5100,680],[4100,680],[3400,680],[2600,630],[2000,560],.3,1.5]},
"溝":{"FC・SS・S-C":[[9000,700],[6000,900],[4500,900],[3600,900],[3000,900],[2200,700],[1800,520],0,1],
"SCM 25〜35HRC":[[7500,350],[5000,440],[3700,440],[3000,440],[2500,440],[1900,350],[1500,300],0,1]}};
const VD=[3,4,5,6,8,10,12,16,20], z=(s,f)=>s.map((v,i)=>[v,f[i]]);
const FS=[12700,9600,8300,6900,5200,4200,3500,2600,2100], SS=[10600,8000,7000,5800,4400,3500,2900,2200,1800];
EM["V側面"]={"FC・SS・S-C":[...z(FS,[1100,1200,1300,1500,1500,1500,1400,1200,980]),.2,1.5],"SCM 25〜35HRC":[...z(SS,[930,1000,1100,1300,1300,1300,1200,1000,800]),.2,1.5]};
EM["V溝"]={"FC・SS・S-C":[...z(FS,[760,840,1100,1200,1200,1000,950,700,620]),0,1],"SCM 25〜35HRC":[...z(SS,[640,700,880,950,950,800,700,610,530]),0,1]};
const dias=k=>k==="drill"?DD:k[0]==="V"?VD:ED;
function joken(tool,mat,i,max){
  if(tool==="drill"){
    const t=DS[mat][i], s=max>0?Math.min(t,max):t;
    return {s,f:[Math.round(s*DF[i][0]),Math.round(s*DF[i][1])],rev:DF[i]};
  }
  const m=EM[tool][mat],D=dias(tool),n=D.length,[t,f]=m[i],s=max>0?Math.min(t,max):t;
  return {s,f:[Math.round(f*s/t)],ae:Math.round(m[n]*D[i]*100)/100,ap:tool==="V溝"?Math.min(m[n+1]*D[i],12):m[n+1]*D[i]};
}
if(typeof module!=="undefined") module.exports={joken};
if(typeof document!=="undefined"){
  const $=id=>document.getElementById(id), opt=a=>a.map((v,i)=>`<option value="${i}">${v}</option>`).join("");
  const row=(a,b)=>`<tr><th>${a}</th><td>${b}</td></tr>`;
  let mats=[];
  const show=()=>{
    const k=$("jk").value,max=Number($("jx").value.normalize("NFKC")),p=joken(k,mats[$("jm").value],Number($("jd").value),max);
    $("r7").innerHTML=`<table>${row("回転数 S",p.s)}${row("送り F（mm/min）",p.f.join(" 〜 "))}${k==="drill"?row("1回転の送り",p.rev.join(" 〜 ")):row("切込み ap（最大目安）",p.ap+" mm")+(p.ae?row("切込み ae",p.ae+" mm"):"")}</table>`;
  };
  const fill=()=>{const k=$("jk").value;mats=Object.keys(k==="drill"?DS:EM[k]);$("jm").innerHTML=opt(mats);$("jd").innerHTML=opt(dias(k).map(d=>"φ"+d));
    $("jn").textContent=k==="drill"?"水溶性切削油で穴深さ3D以下の値です。不水溶性などは切削速度を30%下げます。":"びびる場合は、SとFを同じ割合で下げるか、切込みを減らします。";show()};
  $("jk").onchange=fill;$("jm").onchange=$("jd").onchange=$("jx").oninput=show;fill();
}
