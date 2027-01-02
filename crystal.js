(function () {
  const holder = document.getElementById('crystal-holder');
  if (!holder) return;
  const style = document.createElement('style');
  style.textContent = `
    #crystal-holder{position:relative;width:100%;max-width:460px;height:380px;margin:0 auto;overflow:hidden;border-radius:14px;border:1px solid var(--line);background:radial-gradient(circle at 50% 45%,rgba(30,90,168,.25),rgba(10,14,20,.7) 70%);display:flex;align-items:center;justify-content:center}
    #crystal-holder .gem-img{width:72%;max-width:320px;height:auto;display:block;filter:drop-shadow(0 0 28px rgba(30,90,168,.7)) drop-shadow(0 0 60px rgba(212,175,55,.3));animation:gemFloat 4.2s ease-in-out infinite;user-select:none;pointer-events:none}
    @keyframes gemFloat{0%,100%{transform:translateY(0) rotateZ(0deg)}50%{transform:translateY(-12px) rotateZ(1.5deg)}}
  `;
  document.head.appendChild(style);
  holder.innerHTML = `<img class="gem-img" src="beni_logo_512.png" alt="Benitoite Reserve crystal">`;
  const img = holder.querySelector('.gem-img');
  let raf=null,targetRX=0,targetRY=0,curRX=0,curRY=0;
  holder.addEventListener('pointermove',e=>{
    const r=holder.getBoundingClientRect();
    targetRY=((e.clientX-r.left)/r.width-.5)*18;
    targetRX=-((e.clientY-r.top)/r.height-.5)*14;
    if(!raf) raf=requestAnimationFrame(loop);
  });
  holder.addEventListener('pointerleave',()=>{targetRX=0;targetRY=0;if(!raf)raf=requestAnimationFrame(loop);});
  function loop(){
    curRX+=(targetRX-curRX)*.12;curRY+=(targetRY-curRY)*.12;
    img.style.transform=`perspective(900px) rotateX(${curRX}deg) rotateY(${curRY}deg)`;
    if(Math.abs(curRX-targetRX)>.05||Math.abs(curRY-targetRY)>.05){raf=requestAnimationFrame(loop);}else{raf=null;}
  }
  holder.addEventListener('click',()=>{const b=document.getElementById('fireBtn');if(b)b.click();});
})();
