/*==========================================
  PORSCHE LANDING PAGE V2
==========================================*/

// =====================
// Sticky Navbar
// =====================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 70){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});


// =====================
// Reveal Animation
// =====================

const reveals = document.querySelectorAll("section");

const revealObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},{
    threshold:.15
});

reveals.forEach(section=>{

    section.classList.add("reveal");

    revealObserver.observe(section);

});


// =====================
// Counter Animation
// =====================

const counters=document.querySelectorAll(".counter");

const counterObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter=entry.target;

const target=parseFloat(counter.dataset.target);

const unit=counter.dataset.unit || "";

let current=0;

const speed=120;

const update=()=>{

current+=target/speed;

if(current<target){

if(target<10){

counter.innerHTML=current.toFixed(1) + unit;

}else{

counter.innerHTML=Math.floor(current) + unit;

}

requestAnimationFrame(update);

}else{

counter.innerHTML=target + unit;

}

}

update();

counterObserver.unobserve(counter);

}

})

},{
threshold:.5
})

counters.forEach(counter=>{

counterObserver.observe(counter);

})


// =====================
// Active Navigation
// =====================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-150;

if(scrollY>=top){

current=section.getAttribute("id");

}

})

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

})

})


// =====================
// Hero Parallax
// =====================

const heroImage=document.querySelector(".hero-image");

window.addEventListener("scroll",()=>{

let value=window.scrollY;

heroImage.style.transform=`translateY(${value*.15}px) scale(1.08)`;

})


// =====================
// Gallery Lightbox
// =====================

const images=document.querySelectorAll(".gallery-grid img");

const lightbox=document.createElement("div");

lightbox.id="lightbox";

lightbox.innerHTML="<img>";

document.body.appendChild(lightbox);

const lightImg=lightbox.querySelector("img");

images.forEach(image=>{

image.addEventListener("click",()=>{

lightbox.classList.add("show");

lightImg.src=image.src;

})

})

lightbox.addEventListener("click",()=>{

lightbox.classList.remove("show");

})


// =====================
// Back To Top
// =====================

const topBtn=document.createElement("button");

topBtn.innerHTML="<i class='fa-solid fa-arrow-up'></i>";

topBtn.id="topButton";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(scrollY>600){

topBtn.style.opacity="1";

topBtn.style.pointerEvents="all";

}else{

topBtn.style.opacity="0";

topBtn.style.pointerEvents="none";

}

})

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

})

}


// =====================
// Mouse Glow
// =====================

const glow=document.createElement("div");

glow.className="cursor-glow";

document.body.appendChild(glow);

window.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

})


// =====================
// Smooth Buttons
// =====================

const buttons=document.querySelectorAll("a");

buttons.forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="translateY(-5px)";

})

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translateY(0px)";

})

})


// =====================
// Loading Animation & 3D Tilt
// =====================

window.addEventListener("load",()=>{

const preloader = document.getElementById("preloader");
if (preloader) {
    const barFill = document.querySelector(".loading-bar-fill");
    const percentEl = document.querySelector(".loader-percentage");
    let progress = 0;
    const barSpeed = 2000; // total duration in ms
    const startTime = performance.now();

    const animateLoad = (now) => {
        const elapsed = now - startTime;
        progress = Math.min((elapsed / barSpeed) * 100, 100);
        if (barFill) barFill.style.width = progress + "%";
        if (percentEl) percentEl.textContent = Math.floor(progress) + "%";
        if (progress < 100) {
            requestAnimationFrame(animateLoad);
        } else {
            setTimeout(() => {
                preloader.classList.add("fade-out");
                document.body.classList.add("loaded");
            }, 400);
        }
    };

    requestAnimationFrame(animateLoad);
} else {
    document.body.classList.add("loaded");
}

if(typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll(".gallery-grid img"), {
        max: 10,
        speed: 400,
        glare: true,
        "max-glare": 0.15,
        scale: 1.02
    });
}

})


// =====================
// Console
// =====================

console.log("%c Porsche Landing Page Loaded",
"font-size:22px;color:#D5001C;font-weight:bold;");