(() => {
  "use strict";
  document.documentElement.classList.add("js-enabled");

  // Replace these only after DeeGoodFit approves the official contact details.
  const DEEGOODFIT_CONFIG = {
    whatsappNumber: "",
    instagramUrl: "https://www.instagram.com/deegoodfit/"
  };

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile navigation
  const menuToggle = $("#menuToggle");
  const mobileNav = $("#mobileNav");
  const closeMenu = () => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    mobileNav.hidden = true;
    document.body.classList.remove("no-scroll");
  };
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      mobileNav.hidden = !open;
      document.body.classList.toggle("no-scroll", open && window.innerWidth <= 760);
    });
    $$("a", mobileNav).forEach((link) => link.addEventListener("click", closeMenu));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  // Scroll progress, sticky navigation and back-to-top affordance
  const header = $("#siteHeader");
  const progress = $("#scrollProgress");
  const backTop = $("#backTop");
  let scrollQueued = false;
  const updateScrollUI = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    if (progress) progress.style.width = (ratio * 100) + "%";
    if (header) header.classList.toggle("scrolled", window.scrollY > 20);
    if (backTop) backTop.classList.toggle("is-visible", window.scrollY > 520);
    scrollQueued = false;
  };
  window.addEventListener("scroll", () => {
    if (!scrollQueued) {
      window.requestAnimationFrame(updateScrollUI);
      scrollQueued = true;
    }
  }, { passive: true });
  updateScrollUI();

  // Reveal effects are decorative; all content remains available without them.
  const revealItems = $$(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -30px 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Accessible training experience tabs
  const experiences = {
    strength: {
      count: "01 / 04",
      title: "Build a stronger foundation.",
      description: "Explore strength training in a supportive women-only environment. Build confidence with the movements, learn at your pace and make consistency part of your routine.",
      image: "https://images.unsplash.com/photo-1603503363848-6952525df449?auto=format&fit=crop&w=1100&q=84",
      alt: "Concept photograph of a woman training with a kettlebell; replace with approved DeeGoodFit photography"
    },
    coaching: {
      count: "02 / 04",
      title: "Support that starts with you.",
      description: "Ask about personalised coaching and the kind of guidance available for your goals, experience and preferred pace. The studio can help you understand what support is currently offered.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1100&q=84",
      alt: "Concept photograph for personalised fitness coaching; replace with approved DeeGoodFit photography"
    },
    group: {
      count: "03 / 04",
      title: "Move with the energy of a group.",
      description: "Find out about group training and the sessions that bring women together through movement. Ask the studio to confirm its current class formats and availability.",
      image: "https://images.unsplash.com/photo-1731325632701-90d4e869a98e?auto=format&fit=crop&w=1100&q=84",
      alt: "Concept photograph of a group fitness class; not DeeGoodFit members"
    },
    community: {
      count: "04 / 04",
      title: "Make consistency a team effort.",
      description: "Explore the accountability and community side of DeeGoodFit — encouragement, shared experiences and a space where showing up can feel more connected.",
      image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=1100&q=84",
      alt: "Concept photograph of women exercising together; not DeeGoodFit members"
    }
  };
  const experienceTabs = $$(".training-tab");
  const experienceTitle = $("#experienceTitle");
  const experienceDescription = $("#experienceDescription");
  const experienceImage = $("#experienceImage");
  const experienceCount = $("#experienceCount");
  const experiencePanel = $("#experiencePanel");
  const experienceCta = $("#experiencePanel .text-link");
  const showExperience = (key) => {
    const item = experiences[key];
    if (!item) return;
    experienceTabs.forEach((tab) => {
      const selected = tab.dataset.experience === key;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    if (experiencePanel) experiencePanel.setAttribute("aria-labelledby", "tab-" + key);
    if (experienceTitle) experienceTitle.textContent = item.title;
    if (experienceDescription) experienceDescription.textContent = item.description;
    if (experienceImage) {
      experienceImage.src = item.image;
      experienceImage.alt = item.alt;
    }
    if (experienceCount) experienceCount.textContent = item.count;
    if (experienceCta) experienceCta.dataset.interestLink = ({
      strength: "Strength training",
      coaching: "Personalised coaching",
      group: "Group training",
      community: "Accountability and community"
    })[key];
  };
  experienceTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => showExperience(tab.dataset.experience));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(event.key)) return;
      event.preventDefault();
      const direction = ["ArrowDown", "ArrowRight"].includes(event.key) ? 1 : -1;
      const next = (index + direction + experienceTabs.length) % experienceTabs.length;
      experienceTabs[next].focus();
      showExperience(experienceTabs[next].dataset.experience);
    });
  });

  showExperience("strength");

  // One-tap starting point helper for the membership enquiry journey
  const interestSelect = $("#interest");
  const interestChoices = $$(".choice");
  const finderResult = $("#finderResult");
  const interestMessages = {
    "Strength training": "Let's talk about strength training and what a good first step could look like for you.",
    "Personalised coaching": "Let's ask about the personalised coaching support DeeGoodFit currently offers.",
    "Group training": "Let's find out which group training sessions are currently available.",
    "Nutrition and meal prep": "Let's explore the meal preparation, meal plans and nutrition support currently available.",
    "Accountability and community": "Let's talk about community, encouragement and ways to build a consistent routine.",
    "Membership information": "Let's request the latest membership options, inclusions, durations and prices."
  };
  const updateInterest = (interest) => {
    if (!interest) return;
    if (interestSelect) {
      const optionExists = Array.from(interestSelect.options).some((option) => option.value === interest);
      interestSelect.value = optionExists ? interest : "Something else";
    }
    interestChoices.forEach((choice) => {
      const selected = choice.dataset.interest === interest;
      choice.classList.toggle("is-selected", selected);
      choice.setAttribute("aria-pressed", String(selected));
    });
    if (finderResult) finderResult.textContent = interestMessages[interest] || "Let's tell the studio what you're looking for and ask about the options available.";
  };
  interestChoices.forEach((choice) => choice.addEventListener("click", () => updateInterest(choice.dataset.interest)));
  $("[data-interest-link]").forEach((link) => {
    link.addEventListener("click", () => updateInterest(link.dataset.interestLink));
  });
  document.addEventListener("click", (event) => {
    const interestLink = event.target.closest("[data-interest-link]");
    if (interestLink) updateInterest(interestLink.dataset.interestLink);
  });
  if (interestSelect) {
    interestSelect.addEventListener("change", () => {
      if (interestMessages[interestSelect.value]) {
        updateInterest(interestSelect.value);
      } else {
        interestChoices.forEach((choice) => {
          choice.classList.remove("is-selected");
          choice.setAttribute("aria-pressed", "false");
        });
      }
    });
  }

  // Enquiry form: validate locally, then use an approved WhatsApp number if configured.
  const enquiryForm = $("#enquiryForm");
  const formFeedback = $("#formFeedback");
  const formFallback = $("#formFallback");
  const preparedMessage = $("#preparedMessage");
  const copyMessage = $("#copyMessage");
  const makeEnquiryMessage = (formData) => {
    return [
      "Hello DeeGoodFit Studio,",
      "",
      "I'd like to make an enquiry.",
      "Name: " + formData.get("name"),
      "Phone: " + (formData.get("phone") || "Not provided"),
      "Interest: " + formData.get("interest"),
      "Message: " + formData.get("message"),
      "",
      "Thank you."
    ].join("\n");
  };
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!enquiryForm.checkValidity()) {
        enquiryForm.reportValidity();
        if (formFeedback) formFeedback.textContent = "Please complete the required fields with a valid enquiry.";
        return;
      }
      const formData = new FormData(enquiryForm);
      const message = makeEnquiryMessage(formData);
      if (DEEGOODFIT_CONFIG.whatsappNumber && /^\d{10,15}$/.test(DEEGOODFIT_CONFIG.whatsappNumber)) {
        const target = "https://wa.me/" + DEEGOODFIT_CONFIG.whatsappNumber + "?text=" + encodeURIComponent(message);
        window.open(target, "_blank", "noopener,noreferrer");
        if (formFeedback) formFeedback.textContent = "Your enquiry has been prepared in WhatsApp. Review it there before sending.";
        return;
      }
      if (preparedMessage) preparedMessage.value = message;
      if (formFallback) formFallback.hidden = false;
      if (formFeedback) formFeedback.textContent = "Your enquiry is ready. This demo needs the studio's approved WhatsApp number before it can open a direct chat.";
      if (formFallback) formFallback.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
      if (copyMessage) copyMessage.focus();
    });
  }
  if (copyMessage && preparedMessage) {
    copyMessage.addEventListener("click", async () => {
      preparedMessage.focus();
      preparedMessage.select();
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(preparedMessage.value);
        } else {
          document.execCommand("copy");
        }
        copyMessage.textContent = "ENQUIRY COPIED ✓";
      } catch (error) {
        copyMessage.textContent = "SELECT THE TEXT ABOVE TO COPY";
      }
    });
  }

  // Swipeable gallery with keyboard-accessible lightbox
  const galleryTrack = $("#galleryTrack");
  const galleryItems = $$(".gallery-item", galleryTrack || document);
  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");
  const lightboxCaption = $("#lightboxCaption");
  const lightboxClose = $("#lightboxClose");
  const lightboxPrev = $("#lightboxPrev");
  const lightboxNext = $("#lightboxNext");
  let activeGalleryIndex = 0;
  let lastFocusedElement = null;
  const showGalleryImage = (index) => {
    if (!galleryItems.length || !lightboxImage) return;
    activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeGalleryIndex];
    lightboxImage.src = item.dataset.lightbox;
    lightboxImage.alt = item.dataset.alt || "Concept gallery photograph";
    if (lightboxCaption) lightboxCaption.textContent = "Temporary editorial image · Replace with approved DeeGoodFit photography";
  };
  const openLightbox = (index) => {
    if (!lightbox) return;
    lastFocusedElement = document.activeElement;
    showGalleryImage(index);
    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    if (lightboxClose) lightboxClose.focus();
  };
  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
  };
  galleryItems.forEach((item, index) => item.addEventListener("click", () => openLightbox(index)));
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => showGalleryImage(activeGalleryIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => showGalleryImage(activeGalleryIndex + 1));
  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
      closeMenu();
    }
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "ArrowLeft") showGalleryImage(activeGalleryIndex - 1);
    if (event.key === "ArrowRight") showGalleryImage(activeGalleryIndex + 1);
  });
  const galleryPrev = $("#galleryPrev");
  const galleryNext = $("#galleryNext");
  if (galleryPrev && galleryTrack) galleryPrev.addEventListener("click", () => galleryTrack.scrollBy({ left: -Math.min(500, galleryTrack.clientWidth * .72), behavior: reduceMotion ? "auto" : "smooth" }));
  if (galleryNext && galleryTrack) galleryNext.addEventListener("click", () => galleryTrack.scrollBy({ left: Math.min(500, galleryTrack.clientWidth * .72), behavior: reduceMotion ? "auto" : "smooth" }));

  // Year is generated client-side, so the footer stays current.
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  // No pointer-follow cursor on touch devices or reduced-motion setups.
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches && window.innerWidth > 900) {
    const cursor = document.createElement("div");
    cursor.className = "cursor-orb";
    cursor.setAttribute("aria-hidden", "true");
    document.body.appendChild(cursor);
    window.addEventListener("pointermove", (event) => {
      cursor.style.left = event.clientX + "px";
      cursor.style.top = event.clientY + "px";
    }, { passive: true });
    $$("a,button").forEach((element) => {
      element.addEventListener("pointerenter", () => cursor.classList.add("is-hovering"));
      element.addEventListener("pointerleave", () => cursor.classList.remove("is-hovering"));
    });
  }
})();