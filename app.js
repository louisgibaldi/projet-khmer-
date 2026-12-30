gsap.registerPlugin(ScrollTrigger);


const pisteV = document.querySelector(".piste-v");
const distanceV = () => pisteV.scrollHeight - window.innerHeight;

const debut = gsap.timeline({
  defaults: { ease: "none" },
  scrollTrigger: {
    trigger: ".vertical",
    start: "top top",
    end: () => "+=" + window.innerHeight * 3,
    pin: true,
    scrub: 1,
    invalidateOnRefresh: true,
  }
});

const piste = document.querySelector(".piste");
const distance = () => piste.scrollWidth - document.documentElement.clientWidth;

const tl = gsap.timeline({
  defaults: { ease: "none" },
  scrollTrigger: {
    trigger: ".horizontal",
    start: "top top",
    end: () => "+=" + distance() *1.5,
    pin: true,
    scrub: 1,
    invalidateOnRefresh: true,
  }
});
 
debut.to(".fond1", { scale: 50, transformOrigin: "49.75% 75%", ease: "power2.in", duration: 2 })
  .to(".fond1", { opacity: 0, duration: 1 }, "-=0.3")
  .to(pisteV, { y: () => "-=" + window.innerHeight, duration:1})
  .to(".fond2>img", { opacity: 1, duration: 1 }, "-=0.3")
  .fromTo(".fond2", { transformOrigin: "90% 0%", scale:50}, { scale: 1, duration:5})
  .fromTo(".pl,.at", { yPercent: -100 }, { yPercent: 10, duration: 2})
  .fromTo(".pb", { xPercent: -100 }, { xPercent: 10, duration: 2})
  .fromTo(".mt", { xPercent: -250 }, { xPercent: -20, duration: 2})
  .fromTo(".tt", { xPercent: 100}, { xPercent: -20, duration: 2})
  .fromTo(".mt", { xPercent: 0},{ xPercent: 50, duration: 2})
  .fromTo(".at", { yPercent: 0},{ yPercent: 50, duration: 2})
  .fromTo(".mt", { xPercent: 50},{ xPercent: 0, duration: 2})
 .to(".pl, .mt, .pb, .at, .tt", { rotation: 360, duration: 2 })
.to(".fond3>img", {opacity:1})
 .to(".pl, .pb, .at, .tt, .fond2", { opacity: 0})
.fromTo(".tt2", { xPercent: -250 }, { xPercent: -20, duration: 2})
.to(".mt, .tt2", {opacity: 0})
.to(".fond3", { scale: 50, transformOrigin: "73% 60%", ease: "power2.in", duration: 2 })
.to( pisteV, { y: () =>  "-=" + window.innerHeight})
 .to(".fond4>img", { opacity: 1, duration: 1 }, "-=0.3")
 .fromTo(".fond4", { transformOrigin: "49.75% 75%", scale:50}, { scale: 1, duration:5})



  tl.to(piste, { x: () => -window.innerWidth })            
  .to(".personnage", { x: () => window.innerWidth }, "<") 
  .to(".personnage", { y: -200 })                         
  .to(piste, { x: () => -distance() });               