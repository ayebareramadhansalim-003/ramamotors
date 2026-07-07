document.addEventListener("DOMContentLoaded", function() {
  const toggle = document.getElementById("darkToggle");
  const body = document.body;

  if (localStorage.getItem("darkMode") === "enabled") {
    body.classList.add("dark-mode");
  }

  toggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    if (body.classList.contains("dark-mode")) {
      localStorage.setItem("darkMode", "enabled");
      toggle.textContent = "☀️";
    } else {
      localStorage.setItem("darkMode", "disabled");
      toggle.textContent = "🌙";
    }
  });
});

if (typeof Swiper !== "undefined" && document.querySelector(".mySwiper")) {
  const swiper = new Swiper(".mySwiper", {
    loop: true,
    centeredSlides: true,
    slidesPerView: 1.1,
    spaceBetween: 30,
    speed: 1200,
    grabCursor: true,
    slideToClickedSlide: true,
    allowTouchMove: true,  // swipe only
    mousewheel: false,     // disable scroll
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    breakpoints: {
      768: {
        slidesPerView: 1.2,
      },
      1024: {
        slidesPerView: 1.5,
      },
    }
  });
}

// Scroll animation
const elements = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      el.classList.add('show');
    }
  });
});

emailjs.init("bp03nv3KSZ_KvK6uu"); // public key

const form = document.getElementById("contactForm");
const btn = document.getElementById("button");
const btnText = document.getElementById("btnText");       
const feedback = document.getElementById("formFeedback");

function showToast(message, color) {
  feedback.textContent = message;
  feedback.style.backgroundColor = color;
  feedback.classList.add("show");

  setTimeout(() => {
    feedback.classList.remove("show");
  }, 4000);
}

form.addEventListener("submit", function(e){
  e.preventDefault();

  // Validation
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  if(!name || !email || !message || !validateEmail(email)){
    showToast("Please fill in all required fields correctly!", "#dc3545");
    return;
  }

  btn.disabled = true;
  btnText.textContent = "Sending...";

  // Send email to you
  emailjs.sendForm("service_003", "template_003", form)
    .then(() => {
      // Send auto-reply to client
      emailjs.sendForm("service_003", "template_004", form);

      btn.disabled = false;
      btnText.textContent = "Send Message";
      form.reset();

      showToast(" Message sent! We will contact you soon.", "#28a745");
    })
    .catch((err)=>{
      btn.disabled = false;
      btnText.textContent = "Send Message";
      showToast(" Failed to send. Try again later.", "#dc3545");
      console.error(err);
    });
});

// Simple email validation
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
} 

