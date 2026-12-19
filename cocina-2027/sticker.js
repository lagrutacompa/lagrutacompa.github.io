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

document.querySelectorAll('.lc-nini').forEach(el=>{
 const layers=Object.fromEntries([...el.querySelectorAll('[data-lc]')].map(g=>[g.dataset.lc,g]))
 if(Object.keys(layers).length!==4)return
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let pending=false,last=-1
 function draw(){
   pending=false
   const r=el.getBoundingClientRect(),half=innerHeight/2
   const d=reduced.matches||el.matches(':focus-visible')?0:Math.min(1,Math.abs(r.top+r.height/2-half)/(half+r.height*.15))
   if(d===last)return
   last=d
   function spread(start,end){
     const t=Math.max(0,Math.min(1,(d-start)/(end-start)))
     return t*t*(3-2*t)
   }
   function move(id,k,x,y,angle,cx,cy,scale){
     layers[id].setAttribute('transform','translate('+x*k+' '+y*k+') rotate('+angle*k+' '+cx+' '+cy+') translate('+cx+' '+cy+') scale('+(1+scale*k)+') translate('+-cx+' '+-cy+')')
   }
 move('izq',spread(.12,.91),-92,32,-19,98,320,.085)
 move('der',spread(.12,.91),83,-50,21,600,150,.085)
 move('persona',spread(.25,1),-13,-90,-6,350,240,-.095)
 move('frente',spread(.16,.98),30,109,10,390,390,.035)

 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(draw)}}
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 addEventListener('pageshow',schedule)
 addEventListener('load',schedule)
 reduced.addEventListener('change',schedule)
 el.addEventListener('focus',schedule)
 el.addEventListener('blur',schedule)
 draw()
})
