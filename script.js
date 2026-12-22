const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        const targetId = tab.dataset.tab;
        const targetContent = document.getElementById(targetId);

        if (!targetContent) {
            console.error("Tab content not found:", targetId);
            return;
        }

        tabs.forEach(btn => {
            btn.classList.remove("active");
        });
    

        contents.forEach(content => {
            content.classList.remove("active");
        });

        tab.classList.add("active");
        targetContent.classList.add("active");

    });

});
const certificateCards=document.querySelectorAll(".certificate-card");

const lightbox=document.querySelector(".lightbox");

const lightboxImage=document.getElementById("lightbox-image");

const closeLightbox=document.querySelector(".close-lightbox");

certificateCards.forEach(card=>{

card.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImage.src=card.querySelector("img").src;

});

});

closeLightbox.addEventListener("click",()=>{

lightbox.style.display="none";

});

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.style.display="none";

}

});
const reveals=document.querySelectorAll(
".reveal,.reveal-left,.reveal-right,.reveal-scale"
);

function reveal(){

reveals.forEach(item=>{

const top=item.getBoundingClientRect().top;

const windowHeight=window.innerHeight;

if(top<windowHeight-100){

item.classList.add("active");

}

});

}

window.addEventListener("scroll",reveal);

reveal();
const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

if(scrollY>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});