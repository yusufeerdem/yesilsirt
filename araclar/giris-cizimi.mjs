// Ana sayfa girişindeki yamaç çizimini üretir: node araclar/giris-cizimi.mjs
import {writeFileSync} from 'node:fs';
let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
const W=1600,H=900;
const zemin=x=>800-190*Math.pow(x/W,1.25)-14*Math.sin(x/170);
const sirt=x=>520-170*Math.sin(x/W*2.4+.25)-22*Math.sin(x/130);
const sirt2=x=>660-210*Math.pow(x/W,1.1)-18*Math.sin(x/90+1);
const yol=f=>{let d=`M0 ${H}`;for(let x=0;x<=W;x+=40)d+=`L${x} ${f(x).toFixed(0)}`;return d+`L${W} ${H}z`};
const agac=(f,n,a,b,k=0)=>{let d='';for(let i=0;i<n;i++){const x=r()*W,h=a+r()*(b-a),w=h*.3,y=f(x)+k*r()+6;d+=`M${(x-w/2).toFixed(0)} ${y.toFixed(0)}l${(w/2).toFixed(0)}-${h.toFixed(0)} ${(w/2).toFixed(0)} ${h.toFixed(0)}z`}return d};
let blok='',cam='',isik='',ahsap='';
[935,1044,1153,1262,1371,1480].forEach((x,i)=>{const kat=5+(i%2),w=88,h=kat*27+16,y=Math.round(zemin(x+w/2)-h+16);
 blok+=`M${x} ${y}h${w}v${h+40}h-${w}z`;ahsap+=`M${x+w-14} ${y-9}h14v${h+49}h-14z`;
 for(let k=0;k<kat;k++)for(let c=0;c<3;c++){const p=`M${x+7+c*22} ${y+12+k*27}h16v14h-16z`;if(r()<.3)isik+=p;else cam+=p}});
writeFileSync(new URL('../kaynak/parcalar/yamac.html', import.meta.url),`<svg class="yamac" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
<path class="uzak" d="${yol(sirt)}${agac(sirt,120,18,40)}"/>
<path class="orta" d="${yol(sirt2)}${agac(sirt2,190,40,84,50)}"/>
<path class="blok" d="${blok}"/><path class="ahsap" d="${ahsap}"/><path class="cam" d="${cam}"/><path class="isik" d="${isik}"/>
<path class="on" d="${yol(zemin)}${agac(zemin,70,24,58,30)}"/>
</svg>`)
