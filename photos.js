(async()=>{
 const frame=document.querySelector(".photo"),img=frame.querySelector("img");
 const pager=frame.querySelector(".pager"),play=pager.querySelector(".play");
 const files=await (await fetch("slides.json",{cache:"no-cache"})).json();
 const list=files.filter(f=>/\.(jpe?g|png|webp|avif)$/i.test(f)).sort((a,b)=>a.localeCompare(b,"en",{numeric:true}));
 if(!list.length)return;
 let index=0,timer,start,request=0;
 let running=true;
 function schedule(){
  clearTimeout(timer);
  play.textContent=running?"Pause":"Play";
  if(running&&!document.hidden&&list.length>1)timer=setTimeout(()=>show(index+1),3000);
 }
 function show(n){
  const token=++request;
  index=(n+list.length)%list.length;
  const name=list[index],next=new Image();
  next.onload=()=>{
   if(token!==request)return;
   img.src=next.src;
   img.alt="PoochPerfectGrooms dog photo "+(index+1);
   pager.querySelector("span").textContent=(index+1)+" / "+list.length;
   schedule();
  };
  next.onerror=()=>{if(token===request)schedule()};
  next.src="slideshow/"+encodeURIComponent(name);
 }
 function step(delta){clearTimeout(timer);show(index+delta)}
 pager.hidden=list.length<2;
 pager.querySelector(".back").onclick=()=>step(-1);
 pager.querySelector(".forward").onclick=()=>step(1);
 play.onclick=()=>{running=!running;schedule()};
 pager.onkeydown=e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();step(e.key==="ArrowLeft"?-1:1)}};
 img.ontouchstart=e=>start=e.touches[0];
 img.ontouchend=e=>{if(!start)return;const t=e.changedTouches[0],x=t.clientX-start.clientX;if(Math.abs(x)>40&&Math.abs(x)>Math.abs(t.clientY-start.clientY))step(x<0?1:-1);start=null};
 document.addEventListener("visibilitychange",schedule);
 show(0);
})().catch(()=>{});
