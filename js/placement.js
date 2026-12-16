const pos=v=>{
  v=v.trim();
  if(v.endsWith('%'))return parseFloat(v)/100;
  const[a,b]=v.split('/').map(Number);
  if(!b||isNaN(a)){console.warn('Geçersiz konum:',v);return .5}
  return (a-.5)/b;
};
document.querySelectorAll('[data-x][data-y]').forEach(e=>{
  e.style.setProperty('--x',pos(e.dataset.x));
  e.style.setProperty('--y',pos(e.dataset.y));
});
document.querySelectorAll('[data-size]').forEach(e=>e.style.setProperty('--h',e.dataset.size));
