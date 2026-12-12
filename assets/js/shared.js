'use strict';
const $=(selector,parent=document)=>parent.querySelector(selector);
const $$=(selector,parent=document)=>Array.from(parent.querySelectorAll(selector));
const lessMotion=matchMedia('(prefers-reduced-motion: reduce)');
const narrow=matchMedia('(max-width: 760px)');
function reveal(el,delay=0){
  if(!lessMotion.matches&&el.animate) el.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:580,delay,easing:'cubic-bezier(.22,.8,.28,1)',fill:'backwards'});
}
function watch(el,onView,once=false){
  if(!window.IntersectionObserver){onView(true);return}
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{
    onView(e.isIntersecting);
    if(e.isIntersecting&&once)obs.unobserve(el);
  }),{threshold:.03});
  obs.observe(el);
}
const menu=$('.menu'),nav=$('nav'),dropdown=$('.drop');
function setMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
  nav.classList.toggle('open',open);
  if(!open&&dropdown)dropdown.open=false;
}
menu.onclick=()=>{setMenu(!nav.classList.contains('open'));if(nav.classList.contains('open'))$('a',nav).focus({preventScroll:true})};
document.addEventListener('click',e=>{
  if(!e.target.closest('header')||e.target.closest('header a'))setMenu(false);
  if(dropdown&&!e.target.closest('.drop'))dropdown.open=false;
});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))setMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||$('dialog[open]'))return;
  if(dropdown?.open){dropdown.open=false;$('summary',dropdown).focus()}
  else if(nav.classList.contains('open')){setMenu(false);menu.focus()}
});
matchMedia('(max-width:1000px)').addEventListener('change',()=>setMenu(false));
const form=$('form'),fields=form.elements;
$$('[data-program]').forEach(a=>a.addEventListener('click',()=>{
  fields.program.selectedIndex=Number(a.dataset.program)+1;
  fields.program.dispatchEvent(new Event('change',{bubbles:true}));
}));
function cleanNumber(s){return s.replace(/[\s()-]/g,'').replace(/^(?:\+?91|0)(?=[6-9]\d{9}$)/,'')}
function problem(f){
  const val=f.value.trim();
  if(f.name==='student'&&(!/\p{L}/u.test(val)||val.length<2))return 'Enter the student’s full name.';
  if(f.name==='mobile'&&!/^[6-9]\d{9}$/.test(cleanNumber(val)))return 'Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9.';
  if(f.name==='email'&&val&&(f.validity.typeMismatch||!/^.+@[^\s]+\.[^\s]+$/.test(val)))return 'Check your email address.';
  if(f.name==='program'&&!val)return 'Choose a program or General Enquiry.';
  if(f.name==='consent'&&!f.checked)return 'Please agree before sharing your details.';
  return '';
}
function validate(f){
  const error=problem(f),label=f.closest('label');
  $('.error',label)?.remove();f.removeAttribute('aria-invalid');f.removeAttribute('aria-describedby');
  if(!error)return true;
  const note=document.createElement('span');
  note.id='error-'+f.name;note.className='error';note.textContent=error;
  label.append(note);f.setAttribute('aria-invalid','true');f.setAttribute('aria-describedby',note.id);return false;
}
for(const change of ['input','change']) form.addEventListener(change,e=>{
  $('.status').replaceChildren();if(e.target.hasAttribute('aria-invalid'))validate(e.target);
});
form.addEventListener('submit',e=>{
  e.preventDefault();
  const invalid=$$('input,select,textarea',form).filter(f=>!validate(f)),status=$('.status');
  if(invalid.length){status.textContent='Check the highlighted fields to continue.';invalid[0].focus();return}
  const val=name=>fields.namedItem(name).value.trim();
  const lines=["Hello Officer's Academy,","","I would like to enquire about admission for 2027–2028.","",
    'Student name: '+val('student'),val('parent')&&'Parent or guardian: '+val('parent'),
    'Mobile number: +91 '+cleanNumber(val('mobile')),val('email')&&'Email: '+val('email'),
    'Interested program: '+val('program'),val('message')&&'Message: '+val('message')].filter(Boolean);
  const msg=lines[0]+'\n\n'+lines[1]+'\n\n'+lines.slice(2).join('\n')+'\n\nPlease share the next steps for admission.';
  const url='https://wa.me/919458376581?text='+encodeURIComponent(msg);
  const link=document.createElement('a');link.href=url;link.rel='noopener noreferrer';link.target='_blank';link.textContent='Reopen WhatsApp';
  status.replaceChildren('Draft prepared. Tap Send in WhatsApp to share it. ',link);
  window.open(url,'_blank','noopener,noreferrer');
});
const viewer=$('#viewer'),stage=$('.stage'),caption=$('#caption');
let items=[],current=0,trigger;
function setImage(idx){
  current=(idx+items.length)%items.length;
  const item=items[current],picture=new Image();
  picture.alt=$('img',item).alt;picture.src='assets/images/'+item.dataset.image+'.webp';
  stage.replaceChildren(picture);caption.textContent=item.dataset.caption;
}
function openPhoto(button,context){
  trigger=button;
  items=Array.from(new Map($$('[data-image]',context||button.closest('section')||document).map(b=>[b.dataset.image,b])).values());
  if(items.length<2)items=Array.from(new Map($$('[data-image]').map(b=>[b.dataset.image,b])).values());
  setImage(items.findIndex(b=>b.dataset.image===button.dataset.image));
  $('.view-controls').hidden=items.length<2;viewer.showModal();
}
$$('[data-image]').forEach(btn=>btn.addEventListener('click',()=>openPhoto(btn)));
$$('[data-film]').forEach(btn=>btn.addEventListener('click',()=>{
  trigger=btn;stage.replaceChildren($('#movie').content.cloneNode(true));
  caption.textContent='Marching in step · Outdoor parade · 15 seconds · Silent';
  $('.view-controls').hidden=true;viewer.showModal();
  $('video',stage).play().catch(()=>{ /* Native controls remain available. */ });
}));
viewer.onclose=()=>{$('video',stage)?.pause();stage.replaceChildren();trigger?.focus({preventScroll:true})};
$('.close').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
$('.view-controls .prev').onclick=()=>setImage(current-1);
$('.view-controls .next').onclick=()=>setImage(current+1);
viewer.addEventListener('keydown',e=>{
  if($('video',stage))return;
  if(e.key==='ArrowLeft')setImage(current-1);
  if(e.key==='ArrowRight')setImage(current+1);
});
function swipe(el,action){
  let x,y;
  el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  el.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-x;
    if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y))action(dx>0?-1:1);
  },{passive:true});
}
swipe(stage,delta=>{if(!$('video',stage))setImage(current+delta)});
$$('[data-reveal]').forEach(el=>watch(el,visible=>{if(visible)reveal(el)},true));
$$('[data-motion]').forEach(el=>watch(el,visible=>el.classList.toggle('in-view',visible)));
function pausePage(){
  document.body.classList.toggle('paused',document.hidden);
  if(document.hidden)$('video',stage)?.pause();
}
document.addEventListener('visibilitychange',pausePage);pausePage();
