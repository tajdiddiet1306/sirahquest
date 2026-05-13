/* =========================
   HAMBURGER MENU MOBILE
========================= */

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

/* =========================
   SMOOTH SCROLL
========================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", function(e){

    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    target.scrollIntoView({
      behavior: "smooth"
    });

    // Menutup menu mobile setelah klik
    navMenu.classList.remove("show");

  });

});

/* =========================
   ANIMASI SAAT SCROLL
========================= */

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll(){

  const windowHeight = window.innerHeight;

  reveals.forEach(reveal => {

    const revealTop = reveal.getBoundingClientRect().top;

    if(revealTop < windowHeight - 100){
      reveal.classList.add("active");
    }

  });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* =========================
   FALLBACK GAMBAR
========================= */

const images = document.querySelectorAll(".image-with-fallback");

images.forEach(img => {

  img.addEventListener("error", function(){

    // Membuat elemen fallback
    const fallback = document.createElement("div");

    fallback.className = "image-fallback";

    fallback.innerHTML = "Gambar belum ditambahkan";

    // Menggantikan gambar yang error
    this.parentNode.replaceChild(fallback, this);

  });

});