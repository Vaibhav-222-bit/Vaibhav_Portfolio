const $ = (s, root=document) => root.querySelector(s);
const intro = $("#intro");
const introLine = $("#intro-line");
const introSub = $("#intro-sub");
const introProgress = $("#intro-progress");
const introCounter = $("#intro-counter");
const skipIntro = $("#skip-intro");
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const introSlides = [
  {title:"Welcome to my world.", sub:"Curiosity in. Intelligent solutions out.", duration:2000},
  {title:"It’s not a bug, it’s just creative inference.", sub:"A little developer humour, a lot of curiosity.", duration:1500},
  {title:"I don't always test my prompts, but when I do, it's in production.", sub:"Dream it. Build it. Innovate it.", duration:1500}
];
let introTimer = [];
function finishIntro(){
  introTimer.forEach(clearTimeout);
  intro.classList.add("hidden");
  document.body.classList.remove("intro-lock");
}
function runIntro(){
  if(prefersReduced){ finishIntro(); return; }
  let elapsed=0;
  introSlides.forEach((slide,index)=>{
    const timer=setTimeout(()=>{
      introLine.classList.remove("quote-swap");
      void introLine.offsetWidth;
      introLine.textContent=slide.title;
      introSub.textContent=slide.sub;
      introCounter.textContent=`0${index+1} / 03`;
      introLine.classList.add("quote-swap");
      introProgress.style.transition=`width ${slide.duration}ms linear`;
      introProgress.style.width=`${((index+1)/3)*100}%`;
    },elapsed);
    introTimer.push(timer);
    elapsed+=slide.duration;
  });
  introTimer.push(setTimeout(finishIntro,elapsed+250));
}
skipIntro.addEventListener("click",finishIntro);
runIntro();

// Rotating homepage one-liners after the welcome animation.
const quotes=[
  ["It’s not a bug, it’s just creative inference.","A little developer humour, a lot of curiosity."],
  ["I don't always test my prompts, but when I do, it's in production.","The joke is fictional. The testing discipline is real."],
  ["Dream it. Build it. Innovate it.","Ideas become useful when you put them to work."],
  ["Turning data into decisions, one experiment at a time.","Learn. Experiment. Evaluate. Improve."]
];
let q=0;
function rotateQuote(){
  q=(q+1)%quotes.length;
  const card=$(".quote-card");
  card.classList.remove("quote-swap"); void card.offsetWidth; card.classList.add("quote-swap");
  $("#hero-quote").textContent=quotes[q][0];
  $("#hero-quote-note").textContent=quotes[q][1];
  $("#quote-index").textContent=`0${q+1} / 04`;
}
if(!prefersReduced) setInterval(rotateQuote,5200);

// Reveal-on-scroll
const revealEls=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window && !prefersReduced){
  const observer=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}});
  },{threshold:.12});
  revealEls.forEach(el=>observer.observe(el));
}else revealEls.forEach(el=>el.classList.add("visible"));

// Mobile navigation
const menu=$("#menu-toggle"), nav=$("#nav");
menu.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menu.setAttribute("aria-expanded",String(open));
  menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));

// Theme toggle
$("#theme-toggle").addEventListener("click",()=>document.body.classList.toggle("dark"));
$("#year").textContent=new Date().getFullYear();

// Highlight current navigation section
const sections=[...document.querySelectorAll("main section[id]")];
if("IntersectionObserver" in window){
  const sectionObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const link=nav.querySelector(`a[href="#${entry.target.id}"]`);
        if(link){nav.querySelectorAll("a").forEach(a=>a.classList.remove("active"));link.classList.add("active");}
      }
    });
  },{rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(s=>sectionObserver.observe(s));
}
