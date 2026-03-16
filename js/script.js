const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

navLinks.classList.toggle("active");

hamburger.classList.toggle("open");

});

const filterBtns = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterBtns.forEach(btn => {

btn.addEventListener("click", () => {

document.querySelector(".filter-btn.active").classList.remove("active");
btn.classList.add("active");

const filter = btn.getAttribute("data-filter");

menuItems.forEach(item => {

if(filter === "all" || item.classList.contains(filter)){
item.style.display = "block";
}
else{
item.style.display = "none";
}

});

});

});

const galleryItems = document.querySelectorAll(".gallery-item img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeLightbox = document.querySelector(".close-lightbox");

galleryItems.forEach(img => {

img.addEventListener("click", () => {

lightbox.style.display = "flex";
lightboxImg.src = img.src;

});

});

closeLightbox.addEventListener("click", () => {

lightbox.style.display = "none";

});

lightbox.addEventListener("click", (e) => {

if(e.target !== lightboxImg){

lightbox.style.display = "none";

}

});

const testimonials = document.querySelectorAll(".testimonial");

const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let index = 0;

function showTestimonial(i){

testimonials.forEach(t => t.classList.remove("active"));

testimonials[i].classList.add("active");

}

nextBtn.addEventListener("click", () => {

index++;

if(index >= testimonials.length){
index = 0;
}

showTestimonial(index);

});

prevBtn.addEventListener("click", () => {

index--;

if(index < 0){
index = testimonials.length - 1;
}

showTestimonial(index);

});

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");
    
    if(window.scrollY > 80){
    header.classList.add("scrolled");
    }
    else{
    header.classList.remove("scrolled");
    }
    
    });

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll(){

reveals.forEach(element => {

const windowHeight = window.innerHeight;
const elementTop = element.getBoundingClientRect().top;

if(elementTop < windowHeight - 100){
element.classList.add("active");
}

});

}

window.addEventListener("scroll", revealOnScroll);