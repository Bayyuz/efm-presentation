/* Dalgali progress bar: genlik uclara dogru sifira iner, uclar duz cizgi uzerinde ve yuvarlak.
   Genislik CSS'teki --p degerinden okunur (animasyonlu), dalga her karede yeniden cizilir. */
const H=14,L=40,A=3,R=2,T=L*.75,NS='http://www.w3.org/2000/svg';
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const bars=[...document.querySelectorAll('.bar i')].map(i=>{
  const svg=document.createElementNS(NS,'svg'),path=document.createElementNS(NS,'path');
  svg.appendChild(path);i.appendChild(svg);return{i,svg,path};
});
const sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
function draw(t){
  const ph=reduce?0:t/1400*2*Math.PI;
  for(const b of bars){
    const sl=b.i.closest('.s');
    if(sl&&!sl.classList.contains('active'))continue;
    const W=b.i.clientWidth,p=parseFloat(getComputedStyle(b.i).getPropertyValue('--p'))||0,w=W*p/100;
    b.svg.setAttribute('viewBox','0 0 '+W+' '+H);
    if(w<R*2+1){b.path.removeAttribute('d');continue}
    let d='';
    for(let x=R;;x+=2){
      if(x>w-R)x=w-R;
      const env=sm(Math.min(x-R,w-R-x)/T);
      const y=H/2+A*env*Math.sin(2*Math.PI*x/L-ph);
      d+=(d?'L':'M')+x.toFixed(1)+' '+y.toFixed(2);
      if(x>=w-R)break;
    }
    b.path.setAttribute('d',d);
  }
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
