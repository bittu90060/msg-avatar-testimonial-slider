
/* =========================================
   1. TESTIMONIAL DATA
========================================= */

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


/* =========================================
   2. SELECT HTML ELEMENTS
========================================= */

const quoteText = document.querySelector("#quote-text");
const personName = document.querySelector("#person-name");
const personCompany = document.querySelector("#person-company");

const ratingElement = document.querySelector("#rating");
const avatarNavigation = document.querySelector("#avatar-navigation");

const currentCount = document.querySelector("#current-count");
const totalCount = document.querySelector("#total-count");

const quoteMark = document.querySelector(".quote-mark");

const prevButton = document.querySelector("#prev-button");
const nextButton = document.querySelector("#next-button");

const stage = document.querySelector(".testimonial-stage");


/* =========================================
   3. CHECK REQUIRED ELEMENTS
========================================= */

const requiredElements = [
  quoteText,
  personName,
  personCompany,
  ratingElement,
  avatarNavigation,
  currentCount,
  quoteMark,
  prevButton,
  nextButton,
  stage
];

if (requiredElements.some(element => !element)) {
  console.error(
    "Slider could not start. Check the required HTML elements."
  );
} else {
  initializeSlider();
}


/* =========================================
   4. INITIALIZE SLIDER
========================================= */

function initializeSlider() {

  let activeIndex = 0;

  let autoplayTimer = null;
  let transitionTimer = null;

  let userInteracted = false;

  let touchStartX = 0;
  let touchStartY = 0;

  let avatarButtons = [];

  const AUTOPLAY_DELAY = 6000;
  const TRANSITION_DURATION = 180;
  const SWIPE_THRESHOLD = 45;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );


  /* =========================================
     5. INITIALIZE COUNTER
  ========================================= */

  if (totalCount) {
    totalCount.textContent = String(
      testimonials.length
    ).padStart(2, "0");
  }


  /* =========================================
     6. DISPLAY STAR RATINGS
  ========================================= */

  function showStars(rating) {

    if (
      typeof rating !== "number" ||
      rating < 0 ||
      rating > 5 ||
      !Number.isInteger(rating * 2)
    ) {
      console.error("Invalid testimonial rating:", rating);
      return;
    }

    let stars = "";

    for (let i = 1; i <= 5; i++) {

      if (rating >= i) {
        stars +=
          '<i class="fa-solid fa-star" aria-hidden="true"></i>';
      }

      else if (rating >= i - 0.5) {
        stars +=
          '<i class="fa-solid fa-star-half-stroke" aria-hidden="true"></i>';
      }

      else {
        stars +=
          '<i class="fa-regular fa-star" aria-hidden="true"></i>';
      }
    }

    ratingElement.innerHTML = stars;

    ratingElement.setAttribute("role", "img");

    ratingElement.setAttribute(
      "aria-label",
      `${rating} out of 5 stars`
    );
  }


  /* =========================================
     7. CREATE AVATAR BUTTONS
  ========================================= */

  function createAvatars() {

    const fragment = document.createDocumentFragment();

    testimonials.forEach((person, index) => {

      const button = document.createElement("button");

      button.type = "button";
      button.className = "avatar-button";

      button.setAttribute(
        "aria-label",
        `Show testimonial from ${person.name}`
      );

      button.setAttribute(
        "aria-pressed",
        String(index === activeIndex)
      );

      const initials = document.createElement("span");

      initials.className = "avatar-initials";
      initials.textContent = person.avatar;

      button.appendChild(initials);

      button.addEventListener("click", () => {
        stopAutoplay();
        showTestimonial(index);
      });

      fragment.appendChild(button);
    });

    avatarNavigation.replaceChildren(fragment);

    avatarButtons = Array.from(
      avatarNavigation.querySelectorAll(".avatar-button")
    );
  }


  /* =========================================
     8. UPDATE ACTIVE AVATAR
  ========================================= */

  function updateAvatars() {

    avatarButtons.forEach((button, index) => {

      const isActive = index === activeIndex;

      button.setAttribute(
        "aria-pressed",
        String(isActive)
      );

      if (isActive) {
        button.scrollIntoView({
          behavior: reducedMotion.matches ? "auto" : "smooth",
          block: "nearest",
          inline: "center"
        });
      }
    });
  }


  /* =========================================
     9. CHANGE TESTIMONIAL
  ========================================= */

  function showTestimonial(index) {

    activeIndex =
      (index + testimonials.length) % testimonials.length;

    const person = testimonials[activeIndex];

    clearTimeout(transitionTimer);

    quoteText.classList.add("is-changing");
    quoteMark.classList.remove("is-drawing");

    function updateContent() {

      quoteText.textContent = person.quote;
      personName.textContent = person.name;
      personCompany.textContent = person.company;

      currentCount.textContent = String(
        activeIndex + 1
      ).padStart(2, "0");

      showStars(person.rating);

      updateAvatars();

      quoteText.classList.remove("is-changing");

      // Restart quotation mark animation.
      void quoteMark.offsetWidth;

      quoteMark.classList.add("is-drawing");
    }

    if (reducedMotion.matches) {
      updateContent();
    } else {
      transitionTimer = setTimeout(
        updateContent,
        TRANSITION_DURATION
      );
    }
  }


  /* =========================================
     10. PREVIOUS TESTIMONIAL
  ========================================= */

  function showPrevious() {

    stopAutoplay();

    showTestimonial(activeIndex - 1);
  }


  /* =========================================
     11. NEXT TESTIMONIAL
  ========================================= */

  function showNext() {

    stopAutoplay();

    showTestimonial(activeIndex + 1);
  }

  prevButton.addEventListener("click", showPrevious);
  nextButton.addEventListener("click", showNext);


  /* =========================================
     12. STOP AUTOPLAY
  ========================================= */

  function stopAutoplay() {

    userInteracted = true;

    clearTimeout(autoplayTimer);

    autoplayTimer = null;
  }


  /* =========================================
     13. AUTOMATIC SLIDER
  ========================================= */

  function startAutoplay() {

    if (userInteracted) return;

    clearTimeout(autoplayTimer);

    autoplayTimer = setTimeout(() => {

      showTestimonial(activeIndex + 1);

      startAutoplay();

    }, AUTOPLAY_DELAY);
  }


  /* =========================================
     14. KEYBOARD NAVIGATION
  ========================================= */

  document.addEventListener("keydown", (event) => {

    const activeElement = document.activeElement;

    const isTyping =
      activeElement &&
      (
        activeElement.tagName === "INPUT" ||
        activeElement.tagName === "TEXTAREA" ||
        activeElement.isContentEditable
      );

    if (isTyping) return;

    // Keyboard navigation works only inside the slider.
    if (!stage.contains(activeElement)) return;

    if (event.key === "ArrowRight") {

      event.preventDefault();

      showNext();
    }

    else if (event.key === "ArrowLeft") {

      event.preventDefault();

      showPrevious();
    }
  });


  /* =========================================
     15. MOBILE SWIPE NAVIGATION
  ========================================= */

  stage.addEventListener(
    "touchstart",
    (event) => {

      if (event.touches.length !== 1) return;

      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;

    },
    { passive: true }
  );


  stage.addEventListener(
    "touchend",
    (event) => {

      if (event.changedTouches.length !== 1) return;

      const touchEndX = event.changedTouches[0].clientX;
      const touchEndY = event.changedTouches[0].clientY;

      const distanceX = touchStartX - touchEndX;
      const distanceY = touchStartY - touchEndY;

      // Ignore vertical scrolling gestures.
      if (Math.abs(distanceY) > Math.abs(distanceX)) {
        return;
      }

      if (Math.abs(distanceX) < SWIPE_THRESHOLD) {
        return;
      }

      stopAutoplay();

      if (distanceX > 0) {
        showTestimonial(activeIndex + 1);
      } else {
        showTestimonial(activeIndex - 1);
      }

    },
    { passive: true }
  );


  /* =========================================
     16. START SLIDER
  ========================================= */

  createAvatars();

  showTestimonial(0);

  startAutoplay();

}
