// Ember Roastery App Scripts

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  // 1. Loading Screen Fade Out
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    loader.classList.add("opacity-0");
    setTimeout(() => loader.remove(), 500);
  });
  if (document.readyState === "complete" || document.readyState === "interactive") {
    setTimeout(() => {
      loader.classList.add("opacity-0");
      setTimeout(() => loader.remove(), 500);
    }, 400);
  }

  // 2. Sticky Header & Back to Top Scroll Actions
  const header = document.getElementById("mainHeader");
  const backToTopBtn = document.getElementById("backToTop");
  const scrollProgress = document.getElementById("scrollProgress");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Header shadow/background toggle
    if (scrollY > 50) {
      header.classList.remove("bg-transparent", "py-6");
      header.classList.add("bg-ember-charcoal/95", "dark:bg-ember-lightBg/95", "backdrop-blur-md", "py-4", "shadow-lg", "border-b", "border-white/10");
    } else {
      header.classList.remove("bg-ember-charcoal/95", "dark:bg-ember-lightBg/95", "backdrop-blur-md", "py-4", "shadow-lg", "border-b", "border-white/10");
      header.classList.add("bg-transparent", "py-6");
    }

    // Back to top button show/hide
    if (scrollY > 500) {
      backToTopBtn.classList.remove("translate-y-20", "scale-0", "opacity-0");
      backToTopBtn.classList.add("translate-y-0", "scale-100", "opacity-100");
    } else {
      backToTopBtn.classList.add("translate-y-20", "scale-0", "opacity-0");
      backToTopBtn.classList.remove("translate-y-0", "scale-100", "opacity-100");
    }

    // Scroll progress update
    const scrollPercent = (scrollY / docHeight) * 100;
    scrollProgress.style.width = `${scrollPercent}%`;
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 3. Mobile Navigation Menu Toggle
  const menuOpenBtn = document.getElementById("menuOpenBtn");
  const menuCloseBtn = document.getElementById("menuCloseBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  const openMobileMenu = () => {
    mobileMenu.classList.remove("translate-x-full");
  };

  const closeMobileMenu = () => {
    mobileMenu.classList.add("translate-x-full");
  };

  menuOpenBtn.addEventListener("click", openMobileMenu);
  menuCloseBtn.addEventListener("click", closeMobileMenu);
  mobileLinks.forEach(link => link.addEventListener("click", closeMobileMenu));

  // 4. Dark / Light Mode Toggle
  const themeToggle = document.getElementById("themeToggle");
  const mobileThemeToggle = document.getElementById("mobileThemeToggle");

  const toggleTheme = () => {
    const isLight = document.documentElement.classList.toggle("dark");
    localStorage.setItem("ember_theme", isLight ? "light" : "dark");
  };

  themeToggle.addEventListener("click", toggleTheme);
  mobileThemeToggle.addEventListener("click", toggleTheme);

  // Restore Theme preference (Default Dark Mode, class "dark" flips to Light)
  const savedTheme = localStorage.getItem("ember_theme");
  if (savedTheme === "light") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }

  // 5. Cookie Consent Banner
  const cookieBanner = document.getElementById("cookieBanner");
  const acceptCookies = document.getElementById("acceptCookies");
  const declineCookies = document.getElementById("declineCookies");

  if (!localStorage.getItem("cookiesConsent")) {
    setTimeout(() => {
      cookieBanner.classList.remove("translate-y-20", "opacity-0");
      cookieBanner.classList.add("translate-y-0", "opacity-100");
    }, 2000);
  }

  const handleCookieChoice = (choice) => {
    localStorage.setItem("cookiesConsent", choice);
    cookieBanner.classList.add("translate-y-20", "opacity-0");
    setTimeout(() => cookieBanner.remove(), 500);
  };

  acceptCookies.addEventListener("click", () => handleCookieChoice("accepted"));
  declineCookies.addEventListener("click", () => handleCookieChoice("declined"));

  // 6. Favorites System (localStorage)
  const favCountBadge = document.getElementById("favCount");
  const mobileFavCountBadge = document.getElementById("mobileFavCount");
  const viewFavoritesBtn = document.getElementById("viewFavoritesBtn");
  const mobileFavBtn = document.getElementById("mobileFavBtn");
  const favModal = document.getElementById("favModal");
  const closeFavBtn = document.getElementById("closeFavBtn");
  const favItemsList = document.getElementById("favItemsList");
  const favHearts = document.querySelectorAll(".fav-heart-btn");

  let favorites = JSON.parse(localStorage.getItem("ember_favorites")) || [];

  const updateFavUI = () => {
    const totalFavs = favorites.length;
    [favCountBadge, mobileFavCountBadge].forEach(badge => {
      if (totalFavs > 0) {
        badge.textContent = totalFavs;
        badge.classList.remove("scale-0");
        badge.classList.add("scale-100");
      } else {
        badge.classList.add("scale-0");
        badge.classList.remove("scale-100");
      }
    });

    // Color active flame icons
    favHearts.forEach(btn => {
      const itemId = btn.getAttribute("data-id");
      const icon = btn.querySelector("i");
      if (favorites.includes(itemId)) {
        icon.classList.remove("text-ember-ash");
        icon.classList.add("text-ember-orange", "fill-ember-orange/20");
      } else {
        icon.classList.add("text-ember-ash");
        icon.classList.remove("text-ember-orange", "fill-ember-orange/20");
      }
    });

    // Populate favorites list modal
    if (totalFavs === 0) {
      favItemsList.innerHTML = `<p class="text-ember-ash text-xs italic">Flame select items from the menu card to bookmark them.</p>`;
    } else {
      favItemsList.innerHTML = "";
      favorites.forEach(id => {
        const matchingCard = document.querySelector(`.fav-heart-btn[data-id="${id}"]`)?.parentElement?.parentElement;
        if (matchingCard) {
          const name = matchingCard.querySelector("h3").textContent;
          const price = matchingCard.querySelector(".font-mono").textContent;
          
          const favEl = document.createElement("div");
          favEl.className = "flex justify-between items-center bg-black/40 border border-white/10 p-4 rounded-none";
          favEl.innerHTML = `
            <div>
              <h4 class="font-serif text-sm font-bold uppercase text-ember-orange">${name}</h4>
              <span class="text-xs font-mono text-ember-ash mt-0.5 inline-block">${price}</span>
            </div>
            <button class="remove-fav-btn p-1.5 hover:text-red-500 transition" data-id="${id}">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          `;
          favItemsList.appendChild(favEl);
        }
      });
      lucide.createIcons();
      
      document.querySelectorAll(".remove-fav-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          const itemId = btn.getAttribute("data-id");
          toggleFav(itemId);
        });
      });
    }
  };

  const toggleFav = (id) => {
    if (favorites.includes(id)) {
      favorites = favorites.filter(favId => favId !== id);
    } else {
      favorites.push(id);
    }
    localStorage.setItem("ember_favorites", JSON.stringify(favorites));
    updateFavUI();
  };

  favHearts.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const itemId = btn.getAttribute("data-id");
      toggleFav(itemId);
    });
  });

  const toggleFavModal = (open) => {
    if (open) {
      favModal.classList.remove("pointer-events-none", "opacity-0");
      favModal.querySelector("div").classList.remove("translate-x-full");
    } else {
      favModal.classList.add("pointer-events-none", "opacity-0");
      favModal.querySelector("div").classList.add("translate-x-full");
    }
  };

  [viewFavoritesBtn, mobileFavBtn].forEach(btn => btn.addEventListener("click", () => toggleFavModal(true)));
  [closeFavBtn, favModal].forEach(btn => btn.addEventListener("click", (e) => {
    if (e.target === favModal || e.currentTarget === closeFavBtn) toggleFavModal(false);
  }));

  updateFavUI();

  // 7. Dynamic Menu Filter & Search
  const tabs = document.querySelectorAll(".menu-tab");
  const menuSearch = document.getElementById("menuSearch");
  const menuCards = document.querySelectorAll(".menu-card");

  const filterMenu = () => {
    const activeTab = document.querySelector(".menu-tab.active").getAttribute("data-cat");
    const searchQuery = menuSearch.value.toLowerCase().trim();

    menuCards.forEach(card => {
      const cardCategory = card.getAttribute("data-category");
      const cardName = card.getAttribute("data-name");
      
      const matchesCategory = activeTab === "all" || cardCategory === activeTab;
      const matchesSearch = !searchQuery || cardName.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.classList.remove("hidden");
        card.style.opacity = "0";
        setTimeout(() => card.style.opacity = "1", 50);
      } else {
        card.classList.add("hidden");
      }
    });
  };

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      filterMenu();
    });
  });

  menuSearch.addEventListener("input", filterMenu);

  // 8. Custom Coffee Quiz
  const quizPrevBtn = document.getElementById("quizPrevBtn");
  const quizQuestionBody = document.getElementById("quizQuestionBody");
  const quizStepText = document.getElementById("quizStepText");
  const barStep1 = document.getElementById("barStep1");
  const barStep2 = document.getElementById("barStep2");
  const barStep3 = document.getElementById("barStep3");

  const quizQuestions = [
    {
      question: "SELECT ROAST FIRE TEMPERATURE:",
      options: [
        { text: "Deep wood charcoal fire (Bold espresso)", val: "dark" },
        { text: "Caramelized ash fire (Sweet berry brew)", val: "medium" }
      ]
    },
    {
      question: "SELECT SWEETNESS PROFILES SPECIFICATION",
      options: [
        { text: "Rich caramelized gold sugars", val: "caramel" },
        { text: "Zero molecular sweetness parameters", val: "zero" }
      ]
    },
    {
      question: "CHOOSE LIQUID COMPILER TYPE",
      options: [
        { text: "Fresh hot milk profiles", val: "milk" },
        { text: "Straight water drip values", val: "straight" }
      ]
    }
  ];

  let currentQuizStep = 0;
  let quizAnswers = [];

  const updateQuizProgress = () => {
    quizStepText.textContent = `Question ${currentQuizStep + 1} of 3`;
    barStep1.className = currentQuizStep >= 0 ? "w-6 h-1 bg-ember-orange transition-all" : "w-6 h-1 bg-white/10 dark:bg-black/10 transition-all";
    barStep2.className = currentQuizStep >= 1 ? "w-6 h-1 bg-ember-orange transition-all" : "w-6 h-1 bg-white/10 dark:bg-black/10 transition-all";
    barStep3.className = currentQuizStep >= 2 ? "w-6 h-1 bg-ember-orange transition-all" : "w-6 h-1 bg-white/10 dark:bg-black/10 transition-all";
    
    quizPrevBtn.disabled = currentQuizStep === 0;
  };

  const renderQuizQuestion = () => {
    const qData = quizQuestions[currentQuizStep];
    quizQuestionBody.innerHTML = `
      <h3 class="font-serif text-xl font-bold mb-6 text-ember-orange uppercase">${qData.question}</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${qData.options.map(opt => `
          <button class="quiz-option text-left px-5 py-4 border border-ember-orange/20 hover:border-ember-orange rounded-none transition text-xs uppercase tracking-widest flex justify-between items-center" data-val="${opt.val}">
            <span>${opt.text}</span>
            <i data-lucide="chevron-right" class="w-4 h-4 text-ember-orange opacity-0"></i>
          </button>
        `).join('')}
      </div>
    `;
    lucide.createIcons();

    document.querySelectorAll(".quiz-option").forEach(btn => {
      btn.addEventListener("click", () => {
        btn.classList.add("selected");
        const val = btn.getAttribute("data-val");
        quizAnswers[currentQuizStep] = val;
        
        setTimeout(() => {
          if (currentQuizStep < 2) {
            currentQuizStep++;
            renderQuizQuestion();
            updateQuizProgress();
          } else {
            showQuizResults();
          }
        }, 300);
      });
    });
  };

  const showQuizResults = () => {
    quizStepText.textContent = "FIRE PAIR COMPLETED";
    [barStep1, barStep2, barStep3].forEach(bar => bar.className = "w-6 h-1 bg-ember-orange");
    quizPrevBtn.style.display = "none";

    const [roast, sweet, dilution] = quizAnswers;
    let coffeeMatch = {
      name: "Fire Roasted Espresso",
      desc: "Oak-fired double shot espresso pulled under high pressure. Thick copper crema.",
      img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=400&q=80"
    };

    if (roast === "medium" || sweet === "caramel" || dilution === "milk") {
      coffeeMatch = {
        name: "Slow Ember Cold Brew",
        desc: "12-hour wood-charred cold brew infused with sweet chocolate berry profiles.",
        img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80"
      };
    }

    quizQuestionBody.innerHTML = `
      <div class="flex flex-col md:flex-row gap-6 items-center">
        <img src="${coffeeMatch.img}" alt="${coffeeMatch.name}" class="w-32 h-32 md:w-40 md:h-40 object-cover rounded-none border border-ember-orange filter sepia-[5%]">
        <div>
          <span class="text-[9px] uppercase tracking-widest border border-ember-orange text-ember-orange px-2 py-0.5 rounded-none font-bold">ROAST PAIR COMPLETED</span>
          <h3 class="font-serif text-lg font-bold uppercase mt-2 mb-3 text-ember-orange">${coffeeMatch.name}</h3>
          <p class="text-xs text-ember-ash leading-relaxed">${coffeeMatch.desc}</p>
        </div>
      </div>
      <div class="flex justify-end gap-3 mt-8 pt-6 border-t border-white/10">
        <button id="quizRestartBtn" class="px-5 py-2.5 border border-ember-orange text-ember-orange text-xs font-bold uppercase tracking-wider transition rounded-none">Recompile</button>
        <a href="#menu" class="px-5 py-2.5 bg-ember-orange text-white text-xs font-bold uppercase tracking-wider transition rounded-none hover:bg-ember-orangeDark">Roastery Menu</a>
      </div>
    `;

    document.getElementById("quizRestartBtn").addEventListener("click", () => {
      currentQuizStep = 0;
      quizAnswers = [];
      quizPrevBtn.style.display = "inline-flex";
      renderQuizQuestion();
      updateQuizProgress();
    });
  };

  quizPrevBtn.addEventListener("click", () => {
    if (currentQuizStep > 0) {
      currentQuizStep--;
      renderQuizQuestion();
      updateQuizProgress();
    }
  });

  renderQuizQuestion();

  // 9. Stats Counter Animation
  const stats = document.querySelectorAll("[id^='stat-']");
  const animateStats = () => {
    stats.forEach(stat => {
      const target = +stat.getAttribute("data-target");
      const count = +stat.textContent;
      const speed = target / 100;
      
      const updateCount = () => {
        const current = +stat.textContent;
        if (current < target) {
          stat.textContent = Math.ceil(current + speed);
          setTimeout(updateCount, 15);
        } else {
          stat.textContent = target.toLocaleString();
        }
      };
      if (count === 0) updateCount();
    });
  };

  const statsSection = document.querySelector("#stat-cups")?.parentElement?.parentElement;
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateStats();
        observer.unobserve(statsSection);
      }
    }, { threshold: 0.5 });
    observer.observe(statsSection);
  }

  // 10. Lightbox Zoom Gallery
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeLightbox = document.getElementById("closeLightbox");
  const galleryItems = document.querySelectorAll("#galleryGrid div");

  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      const imgSrc = item.querySelector("img").getAttribute("src");
      lightboxImg.setAttribute("src", imgSrc);
      lightbox.classList.remove("pointer-events-none", "opacity-0");
    });
  });

  const hideLightbox = () => lightbox.classList.add("pointer-events-none", "opacity-0");
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.currentTarget === closeLightbox) hideLightbox();
  });

  // 11. Testimonials Carousel
  const track = document.getElementById("carouselTrack");
  const prevBtn = document.getElementById("prevReviewBtn");
  const nextBtn = document.getElementById("nextReviewBtn");
  let currentIndex = 0;
  const slideCount = track.children.length;

  const updateCarousel = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  };

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex > 0) ? currentIndex - 1 : slideCount - 1;
    updateCarousel();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex < slideCount - 1) ? currentIndex + 1 : 0;
    updateCarousel();
  });

  setInterval(() => {
    currentIndex = (currentIndex < slideCount - 1) ? currentIndex + 1 : 0;
    updateCarousel();
  }, 8000);

  // 12. FAQ Accordions
  const faqTriggers = document.querySelectorAll(".faq-trigger");

  faqTriggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
      const content = trigger.nextElementSibling;
      const isOpen = content.style.maxHeight && content.style.maxHeight !== "0px";
      const icon = trigger.querySelector("i");

      faqTriggers.forEach(t => {
        t.nextElementSibling.style.maxHeight = "0px";
        t.querySelector("i").style.transform = "rotate(0deg)";
      });

      if (!isOpen) {
        content.style.maxHeight = content.scrollHeight + "px";
        icon.style.transform = "rotate(45deg)";
      }
    });
  });

  // 13. Form validation
  const reservationForm = document.getElementById("reservationForm");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const bookingResetBtn = document.getElementById("bookingResetBtn");

  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let isFormValid = true;

    reservationForm.querySelectorAll("input, select").forEach(input => {
      input.classList.add("touched");
      if (!input.checkValidity()) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      bookingSuccess.classList.remove("pointer-events-none", "opacity-0");
      bookingSuccess.classList.add("opacity-100");
    }
  });

  bookingResetBtn.addEventListener("click", () => {
    reservationForm.reset();
    reservationForm.querySelectorAll("input, select").forEach(input => {
      input.classList.remove("touched");
    });
    bookingSuccess.classList.add("pointer-events-none", "opacity-0");
    bookingSuccess.classList.remove("opacity-100");
  });

  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let isFormValid = true;

    contactForm.querySelectorAll("input, textarea").forEach(input => {
      input.classList.add("touched");
      if (!input.checkValidity()) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      contactSuccess.classList.remove("pointer-events-none", "opacity-0");
      contactSuccess.classList.add("opacity-100");
    }
  });

  const newsletterForm = document.getElementById("newsletterForm");
  const newsSuccess = document.getElementById("newsSuccess");

  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector("input");
    if (emailInput.checkValidity()) {
      newsSuccess.classList.remove("opacity-0");
      emailInput.value = "";
      setTimeout(() => newsSuccess.classList.add("opacity-0"), 5000);
    }
  });

  // 14. Loyalty Stamps visit simulator
  const addStampBtn = document.getElementById("addStampBtn");
  const loyaltyStamps = document.getElementById("loyaltyStamps");

  addStampBtn.addEventListener("click", () => {
    const emptyStamp = Array.from(loyaltyStamps.children).find(stamp => !stamp.classList.contains("bg-ember-orange"));
    if (emptyStamp) {
      const idx = Array.from(loyaltyStamps.children).indexOf(emptyStamp) + 1;
      emptyStamp.className = "w-6 h-6 rounded-none border border-ember-orange flex items-center justify-center text-[10px] bg-ember-orange text-white font-bold";
      emptyStamp.innerHTML = idx === 7 ? '<i data-lucide="flame" class="w-3 h-3 text-white"></i>' : idx;
      lucide.createIcons();
    } else {
      Array.from(loyaltyStamps.children).forEach((stamp, idx) => {
        if (idx < 2) {
          stamp.className = "w-6 h-6 rounded-none border border-ember-orange flex items-center justify-center text-[10px] bg-ember-orange text-white font-bold";
          stamp.innerHTML = idx + 1;
        } else {
          stamp.className = "w-6 h-6 rounded-none border border-white/20 flex items-center justify-center text-[10px]";
          stamp.innerHTML = idx === 6 ? '<i data-lucide="flame" class="w-3 h-3 text-ember-orange"></i>' : "";
        }
      });
      lucide.createIcons();
    }
  });

  // Gift Card Voucher Picker Selector
  const giftButtons = document.querySelectorAll(".gift-val-btn");
  giftButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      giftButtons.forEach(b => {
        b.className = "gift-val-btn px-4 py-2 bg-black border border-white/10 text-[10px] font-mono text-ember-ash";
      });
      btn.className = "gift-val-btn px-4 py-2 bg-black border border-ember-orange text-[10px] font-mono text-ember-orange font-bold";
    });
  });

  const buyGiftBtn = document.getElementById("buyGiftBtn");
  buyGiftBtn.addEventListener("click", () => {
    alert("Fire Voucher compiled successfully.");
  });
});
