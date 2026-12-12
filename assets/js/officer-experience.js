/*
 * The closing ring is an original CSS interpretation of Closing Tiles Sphere.
 * © 2026 Andrii Boichuk · https://aboichuk.com · Code: MIT License, keep this notice
 * (https://aboichuk.com/privacy/#license) · ref ab-fbf82ebd
 */
const motion=$('.motion'),sheet=$('.shelf'),cards=$$('.morph'),rail=$('.rail'),panels=$$('button',rail);
const quiet=()=>lessMotion.matches||document.body.classList.contains('still');
motion.onclick=()=>{
  const off=document.body.classList.toggle('still');
  motion.setAttribute('aria-pressed',String(off));
  motion.setAttribute('aria-label',off?'Resume motion':'Pause motion');
  if(off)$$('.editorial,.editorial span').forEach(el=>el.style.transform='');
};
if(!quiet()){
  $$('.opening h1>*').forEach((line,j)=>{
    line.animate([{opacity:0,translate:'0 18px',clipPath:'inset(0 0 85% 0)'},{opacity:1,translate:'0 0',clipPath:'inset(-20%)'}],{duration:780,delay:110*j,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'});
  });
}
watch($('.road'),()=>{if(!quiet())$$('.road>div').forEach((el,j)=>reveal(el,140*j))},true);
watch($('.manifesto'),()=>{
  if(quiet())return;
  const word=$('.editorial>span');word.textContent='';
  Array.from('Purpose').forEach((letter,index)=>{
    const tag=document.createElement('b');tag.textContent=letter;word.append(tag);
    tag.animate([{opacity:0},{opacity:1}],{duration:440,delay:index*55,fill:'backwards'});
  });
  reveal($('.manifesto h2'),190);
},true);
const mission=$('.manifesto');
let ticking=false;
mission.addEventListener('pointermove',e=>{
  if(ticking||quiet()||narrow.matches||e.pointerType!=='mouse')return;
  ticking=true;
  requestAnimationFrame(()=>{
    const delta=e.clientX/innerWidth-.5;
    $('.editorial').style.transform='translateX('+delta*13+'px)';
    $('.editorial>span').style.transform='translateX('+delta*(-25)+'px)';
    ticking=false;
  });
});
function toggleCard(card,open){
  card.classList.toggle('is-open',open);
  $('.more',card).inert=!open;
  const button=$('.explore',card);button.setAttribute('aria-expanded',String(open));
  button.firstChild.nodeValue=open?'Close details ':'Explore program ';
}
let pinned=null;
cards.forEach(card=>{
  const button=$('.explore',card);
  card.addEventListener('pointerenter',e=>{
    if(e.pointerType==='mouse'&&matchMedia('(hover:hover)').matches)toggleCard(card,true);
  });
  card.addEventListener('pointerleave',()=>{
    if(pinned!==card&&!card.contains(document.activeElement))toggleCard(card,false);
  });
  button.onfocus=()=>{if(button.matches(':focus-visible')&&!card.classList.contains('is-open'))toggleCard(card,true)};
  button.onclick=()=>{
    if(pinned&&pinned!==card)toggleCard(pinned,false);
    const open=!card.classList.contains('is-open');
    pinned=open?card:null;toggleCard(card,open);
  };
  card.addEventListener('focusout',e=>{if(!card.contains(e.relatedTarget)&&card!==pinned)toggleCard(card,false)});
  card.addEventListener('keydown',e=>{if(e.key==='Escape'){button.focus();pinned=null;toggleCard(card,false)}});
});
document.addEventListener('click',e=>{
  if(!e.target.closest('.morph')){cards.forEach(c=>toggleCard(c,false));pinned=null}
});
const pathButtons=$$('.path-controls button');
function edges(){
  pathButtons[0].disabled=sheet.scrollLeft<2;
  pathButtons[1].disabled=sheet.scrollLeft>=sheet.scrollWidth-sheet.clientWidth-2;
}
pathButtons.forEach((b,j)=>b.onclick=()=>{
  const step=cards[1].offsetLeft-cards[0].offsetLeft;
  sheet.scrollBy({left:(j?1:-1)*step,behavior:quiet()?'instant':'smooth'});
});
sheet.addEventListener('scroll',edges,{passive:true});window.addEventListener('resize',edges);edges();
let active=0;
function selectPanel(index,move=true){
  active=(index+panels.length)%panels.length;
  const selected=panels[active];
  panels.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===active)));
  $('.rail-info h3').textContent=selected.getAttribute('aria-label');
  $('.rail-info p').textContent=selected.dataset.text;
  if(narrow.matches&&move)rail.scrollTo({left:selected.offsetLeft-panels[0].offsetLeft,behavior:quiet()?'instant':'smooth'});
}
panels.forEach((b,j)=>{
  b.onclick=()=>selectPanel(j);
  b.onkeydown=e=>{
    const pos={ArrowLeft:j-1,ArrowRight:j+1,Home:0,End:panels.length-1}[e.key];
    if(pos!==undefined){
      e.preventDefault();selectPanel(pos);panels[active].focus({preventScroll:true});
    }
  };
});
$('.rail-controls .prev').onclick=()=>selectPanel(active-1);
$('.rail-controls .next').onclick=()=>selectPanel(active+1);
let debounce;
rail.addEventListener('scroll',()=>{
  clearTimeout(debounce);
  debounce=setTimeout(()=>{
    if(narrow.matches)selectPanel(Math.round(rail.scrollLeft/(panels[1].offsetLeft-panels[0].offsetLeft)),false);
  },100);
},{passive:true});
narrow.addEventListener('change',()=>selectPanel(active));
$('.enlarge').onclick=()=>{
  trigger=$('.enlarge');
  items=panels.map(b=>{
    const img=$('img',b);
    b.dataset.image=img.getAttribute('src').split('/').pop().split('.')[0];b.dataset.caption=b.getAttribute('aria-label');return b;
  });
  setImage(active);$('.view-controls').hidden=false;viewer.showModal();
};
