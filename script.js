
// 1. Testimonials data
const testimonials = [
  {
    name: "Olivia Rhye",
    company: "Founder, Layers",
    quote: "The team made a complicated process feel effortless. Every detail was thoughtful, and the result was better than we imagined.",
    rating: 5,
    avatar: "OR"
  },
  {
    name: "Phoenix Baker",
    company: "Product Lead, Circooles",
    quote: "From the first conversation to launch day, everything felt clear and collaborative. We finally have a partner who gets our vision.",
    rating: 4.5,
    avatar: "PB"
  },
  {
    name: "Lana Steiner",
    company: "Marketing Director, Catalog",
    quote: "They listened closely, challenged our assumptions in the best way, and delivered work that made an immediate difference.",
    rating: 5,
    avatar: "LS"
  },
  {
    name: "Demi Wilkinson",
    company: "Co-founder, Quotient",
    quote: "A genuinely lovely experience. The communication was excellent, the craft was exceptional, and we always felt in safe hands.",
    rating: 5,
    avatar: "DW"
  },
  {
    name: "Candice Wu",
    company: "Design Manager, Sisyphus",
    quote: "The result feels unmistakably us, only sharper. Our customers noticed the difference straight away.",
    rating: 4,
    avatar: "CW"
  },
  {
    name: "Natali Craig",
    company: "CEO, Klaviyo",
    quote: "Thoughtful people, smart ideas, and a process that respected our time. I would recommend them without hesitation.",
    rating: 5,
    avatar: "NC"
  },
  {
    name: "Drew Cano",
    company: "Creative Director, Quotient",
    quote: "They brought energy and care to every stage. It felt less like hiring a service and more like adding a brilliant team.",
    rating: 4.5,
    avatar: "DC"
  }
];

// 2. Select HTML elements
const quoteText = document.querySelector("#quote-text");
const personName = document.querySelector("#person-name");
const personCompany = document.querySelector("#person-company");
const ratingElement = document.querySelector("#rating");
const avatarNavigation = document.querySelector("#avatar-navigation");
const currentCount = document.querySelector("#current-count");
const quoteMark = document.querySelector(".quote-mark");

const prevButton = document.querySelector("#prev-button");
const nextButton = document.querySelector("#next-button");
const stage = document.querySelector(".testimonial-stage");

// 3. Slider variables
let activeIndex = 0;
let autoplayTimer;
let userInteracted = false;
let touchStartX = 0;

// 4. Display star ratings
function showStars(rating) {
  let stars = "";

  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars += '<i class="fa-solid fa-star"></i>';
    } else if (rating >= i - 0.5) {
      stars += '<i class="fa-solid fa-star-half-stroke"></i>';
    } else {
      stars += '<i class="fa-regular fa-star"></i>';
    }
  }

  ratingElement.innerHTML = stars;
  ratingElement.setAttribute("aria-label", `${rating} out of 5 stars`);
}

// 5. Create avatar buttons
function createAvatars() {
  testimonials.forEach((person, index) => {
    const button = document.createElement("button");

    button.className = "avatar-button";
    button.type = "button";
    button.setAttribute("aria-label", `Show testimonial from ${person.name}`);
    button.setAttribute("aria-pressed", index === activeIndex);

    const initials = document.createElement("span");

    initials.className = "avatar-initials";
    initials.textContent = person.avatar;

    button.appendChild(initials);

    button.addEventListener("click", () => {
      stopAutoplay();
      showTestimonial(index);
    });

    avatarNavigation.appendChild(button);
  });
}

// 6. Change testimonial
function showTestimonial(index) {
  activeIndex = (index + testimonials.length) % testimonials.length;

  const person = testimonials[activeIndex];

  // Fade out old quote
  quoteText.classList.add("is-changing");
  quoteMark.classList.remove("is-drawing");

  setTimeout(() => {
    // Update customer details
    quoteText.textContent = person.quote;
    personName.textContent = person.name;
    personCompany.textContent = person.company;

    currentCount.textContent = String(activeIndex + 1).padStart(2, "0");

    // Update stars
    showStars(person.rating);

    // Fade in new quote
    quoteText.classList.remove("is-changing");

    // Animate quotation marks
    void quoteMark.offsetWidth;
    quoteMark.classList.add("is-drawing");

    // Update active avatar
    const buttons = document.querySelectorAll(".avatar-button");

    buttons.forEach((button, i) => {
      button.setAttribute("aria-pressed", i === activeIndex);

      if (i === activeIndex) {
        button.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center"
        });
      }
    });

  }, 180);
}

// 7. Previous testimonial
prevButton.addEventListener("click", () => {
  stopAutoplay();
  showTestimonial(activeIndex - 1);
});

// 8. Next testimonial
nextButton.addEventListener("click", () => {
  stopAutoplay();
  showTestimonial(activeIndex + 1);
});

// 9. Stop autoplay after user interaction
function stopAutoplay() {
  userInteracted = true;
  clearInterval(autoplayTimer);
}

// 10. Automatic slider (6 seconds)
autoplayTimer = setInterval(() => {
  if (!userInteracted) {
    showTestimonial(activeIndex + 1);
  }
}, 6000);

// 11. Keyboard navigation
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    stopAutoplay();
    showTestimonial(activeIndex + 1);
  }

  if (event.key === "ArrowLeft") {
    stopAutoplay();
    showTestimonial(activeIndex - 1);
  }
});

// 12. Mobile swipe navigation
stage.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

stage.addEventListener("touchend", (event) => {
  const touchEndX = event.changedTouches[0].clientX;
  const distance = touchStartX - touchEndX;

  if (Math.abs(distance) > 45) {
    stopAutoplay();

    if (distance > 0) {
      showTestimonial(activeIndex + 1);
    } else {
      showTestimonial(activeIndex - 1);
    }
  }
}, { passive: true });

// 13. Start slider
createAvatars();
showTestimonial(0);
