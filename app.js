const sticky=document.getElementById('sticky');
const signup=document.getElementById('signup');
const final=document.querySelector('.final');
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(()=>{const r=signup.getBoundingClientRect(),f=final.getBoundingClientRect();sticky.hidden=!(r.bottom<0&&f.top>innerHeight*.5);},{threshold:[0,.2,.8,1]});
 observer.observe(signup);observer.observe(final);
}

const jarReveal=document.getElementById('jarReveal');
const jarToggle=document.getElementById('jarToggle');
const jarState=document.getElementById('jarState');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const textureNotes=document.getElementById('textureNotes');
let playedJar=false, jarOpen=false, revealTimer, closeTimer;
function setJarOpen(open){
  clearTimeout(revealTimer); clearTimeout(closeTimer);
  jarOpen=open;
  jarToggle.setAttribute('aria-pressed',String(open));
  jarToggle.textContent=open?'Close the jar':'Discover the texture';
  if(open){
    // Start the lid, then push the virtual camera towards the opening.
    jarState.textContent='Opening the jar…';
    jarReveal.classList.add('is-open');
    const showDetail=()=>{
      if(!jarOpen)return;
      jarReveal.classList.add('is-detail');
      textureNotes.setAttribute('aria-hidden','false');
      jarState.textContent='A closer look at the whipped balm';
    };
    if(reducedMotion.matches)showDetail();
    else revealTimer=setTimeout(showDetail,1250);
  }else{
    jarReveal.classList.remove('is-detail');
    textureNotes.setAttribute('aria-hidden','true');
    jarState.textContent='A closer look inside';
    if(reducedMotion.matches)jarReveal.classList.remove('is-open');
    else closeTimer=setTimeout(()=>{if(!jarOpen)jarReveal.classList.remove('is-open')},650);
  }
}
jarToggle.addEventListener('click',()=>{playedJar=true;setJarOpen(!jarOpen)});
if('IntersectionObserver' in window && !reducedMotion.matches){
 const jarObserver=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)&&!playedJar){playedJar=true;setJarOpen(true);jarObserver.disconnect()}},{threshold:.56});
 jarObserver.observe(jarReveal);
}
