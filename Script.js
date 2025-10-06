const faders = document.querySelectorAll('.fade-in, .fade-in-section');
const appearOptions = { threshold:0.2, rootMargin:"0px 0px -50px 0px" };

const appearOnScroll = new IntersectionObserver(function(entries, observer){
  entries.forEach(entry=>{
    if(!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));


particlesJS('particles-js',{
  particles:{
    number:{ value:60 },
    color:{ value:"#ffffff" },
    shape:{ type:"circle" },
    opacity:{ value:0.5, random:true },
    size:{ value:3, random:true },
    line_linked:{ enable:true, distance:150, color:"#ffffff", opacity:0.3, width:1 },
    move:{ enable:true, speed:2, direction:"none", random:true, straight:false, bounce:false }
  },
  interactivity:{
    detect_on:"canvas",
    events:{ onhover:{ enable:true, mode:"repulse" }, onclick:{ enable:true, mode:"push" } },
    modes:{ repulse:{ distance:100, duration:0.4 }, push:{ particles_nb:4 } }
  },
  retina_detect:true
});
