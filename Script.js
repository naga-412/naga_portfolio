window.onload = function () {
  const slider = document.querySelector(".slider");
  const slides = document.querySelectorAll(".slider .people");
  const prevBtn = document.getElementById("an-le");
  const nextBtn = document.getElementById("an-ri");

  // 1. Clone the first slide and append it to the end
  const firstClone = slides[0].cloneNode(true);
  slider.appendChild(firstClone);

  let index = 0;
  let autoSlide;
  const totalSlides = slides.length; 

  function updateSlider() {
    slider.style.transition = "transform 0.5s ease-in-out";
    slider.style.transform = `translateX(-${index * 100}%)`;

    // 2. The "Magic" Loop: If we are on the clone, jump back to start
    if (index === totalSlides) {
      setTimeout(() => {
        slider.style.transition = "none"; 
        index = 0; 
        slider.style.transform = `translateX(0)`; 
      }, 500); 
    }
  }

  function startAutoSlide() {
    autoSlide = setInterval(() => {
      index++;
      updateSlider();
    }, 4000);
  }

  nextBtn.addEventListener("click", function () {
    clearInterval(autoSlide);
    index++;
    // If clicking too fast at the end
    if (index > totalSlides) index = 0; 
    updateSlider();
    startAutoSlide();
  });

  prevBtn.addEventListener("click", function () {
    clearInterval(autoSlide);
    index++;
    // If clicking too fast at the end
    if (index < totalSlides) index = 3; 
    updateSlider();
    startAutoSlide();
  });

  // Start the process
  startAutoSlide();
};


 


 

// Set progress bar widths
document.querySelectorAll(".card").forEach(card => {
    const percentage = card.querySelector(".per").textContent;
    const progressBar = card.querySelector(".progress-bar");
    progressBar.style.width = percentage;
});

//faq
  const faqs = document.querySelectorAll(".faq");

  faqs.forEach(faq => {
    faq.addEventListener("toggle", () => {
      if (faq.open) {
        faqs.forEach(other => {
          if (other !== faq) other.open = false;
        });
      }
    });
  });


  
