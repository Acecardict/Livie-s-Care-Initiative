// Fade animation

const elements=document.querySelectorAll(".fade");

const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});
},{threshold:0.2});

elements.forEach(el=>observer.observe(el));


// Sponsor button

function thankYou(){

alert("Thank you for supporting Livie's Care Initiative 💗");

}


// SHOW MORE STORY

const showMoreBtn=document.getElementById("show-more-btn");

const aboutFull=document.getElementById("about-full");

showMoreBtn.addEventListener("click",()=>{

if(aboutFull.style.display==="none"){

aboutFull.style.display="block";
showMoreBtn.textContent="Show Less";

}else{

aboutFull.style.display="none";
showMoreBtn.textContent="Show More";

}

});


// SLIDESHOW

let slides=document.querySelectorAll(".slide");

let index=0;

function showSlide(){

slides.forEach(slide=>{
slide.classList.remove("active");
});

index++;

if(index>slides.length){
index=1;
}

slides[index-1].classList.add("active");

}

setInterval(showSlide,4000);