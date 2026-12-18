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
  .fromTo(".pl", { yPercent: -100 }, { xPercent: 10, duration: 2})
  .fromTo(".pb", { xPercent: -100 }, { xPercent: 10, duration: 2})
  .fromTo(".mt", { xPercent: -100 }, { xPercent: 0, duration: 2})
  .to( pisteV, { y: () =>  "-=" + window.innerHeight})




  tl.to(piste, { x: () => -window.innerWidth })            
  .to(".personnage", { x: () => window.innerWidth }, "<") 
  .to(".personnage", { y: -200 })                         
  .to(piste, { x: () => -distance() });               