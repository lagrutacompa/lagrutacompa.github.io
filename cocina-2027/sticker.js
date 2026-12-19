document.querySelectorAll('.lc-nini').forEach(el=>{
 let timer;
 function reset(){el.classList.remove('activo');el.style.removeProperty('--x');el.style.removeProperty('--y')}
 function point(e){
   const r=el.getBoundingClientRect();
   el.style.setProperty('--x',(2*(e.clientX-r.left)/r.width-1).toFixed(3));
   el.style.setProperty('--y',(2*(e.clientY-r.top)/r.height-1).toFixed(3));
   el.classList.add('activo')
 }
 el.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')point(e)});
 el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')point(e)});
 el.addEventListener('pointerdown',e=>{clearTimeout(timer);point(e)});
 el.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')reset()});
 el.addEventListener('pointercancel',reset);
 el.addEventListener('pointerup',e=>{if(e.pointerType==='touch')timer=setTimeout(reset,1100)});
 el.addEventListener('blur',reset)
})
