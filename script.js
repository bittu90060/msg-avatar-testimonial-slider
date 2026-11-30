/* 1. Data */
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

/* 2. Elements */
const quoteText = document.querySelector("#quote-text");
const personName = document.querySelector("#person-name");
const personCompany = document.querySelector("#person-company");
const ratingEl = document.querySelector("#rating");
const avatarNav = document.querySelector("#avatar-navigation");
const currentCount = document.querySelector("#current-count");
const totalCount = document.querySelector("#total-count");
const quoteMark = document.querySelector(".quote-mark");
const prevBtn = document.querySelector("#prev-button");
const nextBtn = document.querySelector("#next-button");

let activeIndex = 0;
let autoplayTimer;

/* 3. Render Stars */
function renderStars(rating) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      html += '<i class="fa-solid fa-star"></i>';
    } else if (rating >= i - 0.5) {
      html += '<i class="fa-solid fa-star-half-stroke"></i>';
    } else {
      html += '<i class="fa-regular fa-star"></i>';
    }
  }
  ratingEl.innerHTML = html;
}

/* 4. Create Avatar Buttons */
function createAvatars() {
  avatarNav.innerHTML = testimonials
    .map(
      (person, index) => `
      <button type="button" class="avatar-button" aria-pressed="${index === 0}">
        <span class="avatar-initials">${person.avatar}</span>
      </button>`
    )
    .join("");

  avatarNav.querySelectorAll(".avatar-button").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      stopAutoplay();
      showSlide(index);
    });
  });
}

/* 5. Update Slide */
function showSlide(index) {
  activeIndex = (index + testimonials.length) % testimonials.length;
  const item = testimonials[activeIndex];

  quoteText.classList.add("is-changing");
  quoteMark.classList.remove("is-drawing");

  setTimeout(() => {
    quoteText.textContent = item.quote;
    personName.textContent = item.name;
    personCompany.textContent = item.company;
    currentCount.textContent = String(activeIndex + 1).padStart(2, "0");

    renderStars(item.rating);

    // Update active avatar button
    avatarNav.querySelectorAll(".avatar-button").forEach((btn, i) => {
      btn.setAttribute("aria-pressed", i === activeIndex);
    });

    // Restart animations
    quoteText.classList.remove("is-changing");
    void quoteMark.offsetWidth;
    quoteMark.classList.add("is-drawing");
  }, 180);
}

/* 6. Controls & Autoplay */
function stopAutoplay() {
  clearInterval(autoplayTimer);
}

prevBtn.addEventListener("click", () => {
  stopAutoplay();
  showSlide(activeIndex - 1);
});

nextBtn.addEventListener("click", () => {
  stopAutoplay();
  showSlide(activeIndex + 1);
});

/* 7. Start Slider */
totalCount.textContent = String(testimonials.length).padStart(2, "0");
createAvatars();
showSlide(0);
autoplayTimer = setInterval(() => showSlide(activeIndex + 1), 6000);
