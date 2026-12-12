const slides=$$('.slide');
let slideNumber=0;
function changeSlide(direction){
  slides[slideNumber].hidden=true;
  slideNumber=(slideNumber+direction+slides.length)%slides.length;
  const next=slides[slideNumber];
  next.hidden=false;
  if(!lessMotion.matches&&next.animate)next.animate([{opacity:.65},{opacity:1}],{duration:360});
}
$('.slide-window .prev').onclick=()=>changeSlide(-1);
$('.slide-window .next').onclick=()=>changeSlide(1);
swipe($('.slide-window'),changeSlide);
const courseList=$$('.directory details');
function openCourse(target){
  const selected=courseList.find(el=>'#'+el.id===target);
  if(!selected)return;
  courseList.forEach(el=>el.open=el===selected);
  requestAnimationFrame(()=>selected.scrollIntoView({block:'start'}));
}
$$('.drop a').forEach(a=>a.addEventListener('click',()=>openCourse(a.hash)));
window.addEventListener('hashchange',()=>openCourse(location.hash));
openCourse(location.hash);
