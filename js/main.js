(function () {
  const languageKey = "raihan-portfolio-language";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let typingTimer = 0;
  let toastTimer = 0;
  let certificateExpanded = false;
  let lastFocusedElement = null;

  function getLanguage() {
    return localStorage.getItem(languageKey) === "en" ? "en" : "id";
  }

  function getTranslations(language) {
    const translations = window.portfolioTranslations || {};
    return translations[language] || translations.id;
  }

  function getByPath(source, path) {
    return path.split(".").reduce(function (current, key) {
      return current && current[key] !== undefined ? current[key] : undefined;
    }, source);
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function applyTranslations(language) {
    const t = getTranslations(language);
    document.documentElement.lang = language;
    document.title = t.meta.title;

    const description = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');

    if (description) description.setAttribute("content", t.meta.description);
    if (ogTitle) ogTitle.setAttribute("content", t.meta.title);
    if (ogDescription) ogDescription.setAttribute("content", t.meta.description);

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const value = getByPath(t, element.dataset.i18n);
      if (value !== undefined) element.textContent = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
      const value = getByPath(t, element.dataset.i18nPlaceholder);
      if (value !== undefined) element.setAttribute("placeholder", value);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
      const value = getByPath(t, element.dataset.i18nAlt);
      if (value !== undefined) element.setAttribute("alt", value);
    });

    document.querySelectorAll("[data-nav-key]").forEach(function (link) {
      const label = t.nav[link.dataset.navKey];
      if (label) {
        link.dataset.label = label;
        link.setAttribute("aria-label", label);
      }
    });

    const languageButton = document.getElementById("languageToggle");
    if (languageButton) {
      languageButton.textContent = language === "id" ? "IND" : "ENG";
      languageButton.setAttribute("aria-label", t.controls.languageLabel);
    }

    const closeButton = document.querySelector("[data-modal-close].modal-close");
    if (closeButton) {
      closeButton.setAttribute("aria-label", t.controls.closeModal);
    }

    const backToTop = document.getElementById("backToTop");
    if (backToTop) {
      backToTop.setAttribute("aria-label", t.controls.backToTop);
    }

    if (window.portfolioTheme) {
      window.portfolioTheme.updateButton();
    }
  }

  function renderAbout(language) {
    const t = getTranslations(language);
    const facts = document.getElementById("aboutFacts");
    const details = document.getElementById("aboutDetails");

    if (facts) {
      facts.innerHTML = t.about.facts.map(function (item) {
        return '<article class="info-card reveal"><span>' + escapeHtml(item[0]) + '</span><p>' + escapeHtml(item[1]) + "</p></article>";
      }).join("");
    }

    if (details) {
      details.innerHTML = t.about.details.map(function (item) {
        return '<article class="detail-card reveal"><span>' + escapeHtml(item[0]) + '</span><p>' + escapeHtml(item[1]) + "</p></article>";
      }).join("");
    }
  }

  function renderEducation(language) {
    const t = getTranslations(language);
    const list = document.getElementById("courseList");
    if (!list) return;

    list.innerHTML = t.education.courses.map(function (course) {
      return '<span class="tag">' + escapeHtml(course) + "</span>";
    }).join("");
  }

  function renderSkills(language) {
    const t = getTranslations(language);
    const skillList = document.getElementById("skillList");
    const toolList = document.getElementById("toolList");

    if (skillList) {
      skillList.innerHTML = t.skills.items.map(function (skill) {
        const level = t.skills.levels[skill.level];
        return (
          '<article class="skill-item reveal" title="' + escapeHtml(t.skills.levelTooltip) + '">' +
            '<div class="skill-row">' +
              '<span class="skill-name">' + escapeHtml(skill.name) + "</span>" +
              '<span class="level-badge">' + escapeHtml(level) + "</span>" +
            "</div>" +
            '<div class="progress-track" aria-label="' + escapeHtml(skill.name + " - " + level) + '">' +
              '<div class="progress-fill" style="width: ' + Number(skill.value) + '%"></div>' +
            "</div>" +
          "</article>"
        );
      }).join("");
    }

    if (toolList) {
      toolList.innerHTML = t.skills.tools.map(function (tool) {
        return '<span class="tag">' + escapeHtml(tool) + "</span>";
      }).join("");
    }
  }

  function renderJourney(language) {
    const t = getTranslations(language);
    const list = document.getElementById("journeyList");
    if (!list) return;

    list.innerHTML = t.journey.items.map(function (item, index) {
      return (
        '<article class="journey-item reveal glowable">' +
          '<span class="journey-icon" aria-hidden="true">' + (index + 1) + "</span>" +
          "<div><strong>" + escapeHtml(item[0]) + "</strong><p>" + escapeHtml(item[1]) + "</p></div>" +
        "</article>"
      );
    }).join("");
  }

  function renderExperience(language) {
    const t = getTranslations(language);
    const grid = document.getElementById("experienceGrid");
    if (!grid) return;

    grid.innerHTML = t.experience.items.map(function (item) {
      const placeholderClass = item[2] ? " is-placeholder" : "";
      return '<article class="simple-card reveal glowable' + placeholderClass + '"><span>' + escapeHtml(item[0]) + '</span><p>' + escapeHtml(item[1]) + "</p></article>";
    }).join("");
  }

  function renderCertificates(language) {
    const t = getTranslations(language);
    const state = document.getElementById("certificateState");
    const template = document.getElementById("certificateTemplate");
    const toggle = document.getElementById("certificateToggle");

    if (state) {
      state.innerHTML = (
        "<h3>" + escapeHtml(t.certificates.emptyTitle) + "</h3>" +
        "<p>" + escapeHtml(t.certificates.emptyText) + "</p>" +
        "<p><strong>" + escapeHtml(t.certificates.platformIntro) + "</strong></p>" +
        '<div class="platform-list">' +
          t.certificates.platforms.map(function (platform) {
            return '<span class="tag">' + escapeHtml(platform) + "</span>";
          }).join("") +
        "</div>"
      );
    }

    if (toggle) {
      toggle.textContent = certificateExpanded ? t.certificates.toggleHide : t.certificates.toggleShow;
    }

    if (template) {
      template.hidden = !certificateExpanded;
      template.innerHTML = (
        '<article class="certificate-card reveal glowable">' +
          '<img src="assets/certificates/certificate-placeholder.svg" alt="' + escapeHtml(t.certificates.template.title) + '">' +
          "<div>" +
            "<h3>" + escapeHtml(t.certificates.template.title) + "</h3>" +
            '<p><strong>' + escapeHtml(t.certificates.template.issuer) + ":</strong> [Nama Lembaga]</p>" +
            '<p><strong>' + escapeHtml(t.certificates.template.date) + ":</strong> [Tanggal]</p>" +
            '<p><strong>' + escapeHtml(t.certificates.template.credential) + ":</strong> [Credential ID]</p>" +
            "<p>" + escapeHtml(t.certificates.template.note) + "</p>" +
            '<button class="disabled-button" type="button" aria-disabled="true">' + escapeHtml(t.certificates.template.button) + "</button>" +
          "</div>" +
        "</article>"
      );
    }
  }

  function renderBlog(language) {
    const t = getTranslations(language);
    const grid = document.getElementById("blogGrid");
    if (!grid) return;

    grid.innerHTML = t.blog.items.map(function (article, index) {
      return (
        '<article class="blog-card reveal glowable">' +
          '<div class="blog-meta">' +
            '<span class="status-pill">' + escapeHtml(article.category) + "</span>" +
            '<span class="status-pill">' + escapeHtml(article.readTime) + "</span>" +
          "</div>" +
          "<h3>" + escapeHtml(article.title) + "</h3>" +
          "<p>" + escapeHtml(article.summary) + "</p>" +
          '<button class="link-button glowable" type="button" data-blog-index="' + index + '">' + escapeHtml(t.blog.labels.readButton) + "</button>" +
        "</article>"
      );
    }).join("");
  }

  function renderContact(language) {
    const t = getTranslations(language);
    const cards = document.getElementById("contactCards");
    if (!cards) return;

    cards.innerHTML = t.contact.items.map(function (item) {
      return (
        '<article class="contact-card reveal glowable">' +
          "<div><strong>" + escapeHtml(item[0]) + "</strong><p>" + escapeHtml(item[1]) + "</p></div>" +
          '<button class="copy-button glowable" type="button" data-copy="' + escapeHtml(item[1]) + '">' + escapeHtml(t.contact.copy) + "</button>" +
        "</article>"
      );
    }).join("");
  }

  function renderLanguageContent(language) {
    renderAbout(language);
    renderEducation(language);
    renderSkills(language);
    renderJourney(language);
    renderExperience(language);
    renderCertificates(language);
    renderBlog(language);
    renderContact(language);
    observePortfolioReveals();
  }

  function setLanguage(language) {
    localStorage.setItem(languageKey, language);
    applyTranslations(language);
    renderLanguageContent(language);
    startTyping(getTranslations(language).home.subtitle);
    window.dispatchEvent(new CustomEvent("languagechange", { detail: { language: language } }));
  }

  function startTyping(text) {
    const target = document.getElementById("typingSubtitle");
    if (!target) return;

    clearTimeout(typingTimer);
    target.textContent = "";

    if (reducedMotion.matches) {
      target.textContent = text;
      return;
    }

    let index = 0;
    function typeNext() {
      target.textContent = text.slice(0, index);
      index += 1;
      if (index <= text.length) {
        typingTimer = window.setTimeout(typeNext, 58);
      }
    }

    typeNext();
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("visible");

    toastTimer = window.setTimeout(function () {
      toast.classList.remove("visible");
    }, 2600);
  }

  async function copyText(value) {
    const t = getTranslations(getLanguage());

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const area = document.createElement("textarea");
        area.value = value;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      showToast(t.controls.copied);
    } catch (error) {
      showToast(t.controls.copyUnavailable);
    }
  }

  function openModal(html) {
    const modal = document.getElementById("detailModal");
    const content = document.getElementById("modalContent");
    if (!modal || !content) return;

    lastFocusedElement = document.activeElement;
    content.innerHTML = html;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const closeButton = modal.querySelector(".modal-close");
    if (closeButton) closeButton.focus();
  }

  function closeModal() {
    const modal = document.getElementById("detailModal");
    const content = document.getElementById("modalContent");
    if (!modal || modal.getAttribute("aria-hidden") === "true") return;

    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (content) content.innerHTML = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function openBlogModal(index) {
    const t = getTranslations(getLanguage());
    const article = t.blog.items[index];
    if (!article) return;

    const paragraphs = article.paragraphs.map(function (paragraph) {
      return "<p>" + escapeHtml(paragraph) + "</p>";
    }).join("");

    const html = (
      '<div class="blog-meta">' +
        '<span class="status-pill">' + escapeHtml(article.date) + "</span>" +
        '<span class="status-pill">' + escapeHtml(article.category) + "</span>" +
        '<span class="status-pill">' + escapeHtml(article.readTime) + "</span>" +
      "</div>" +
      '<h2 id="modalTitle">' + escapeHtml(article.title) + "</h2>" +
      paragraphs
    );

    openModal(html);
  }

  function initLanguageToggle() {
    const button = document.getElementById("languageToggle");
    if (!button) return;

    button.addEventListener("click", function () {
      setLanguage(getLanguage() === "id" ? "en" : "id");
    });
  }

  function initNavigation() {
    const links = Array.from(document.querySelectorAll(".nav-link"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    function setActive(id) {
      links.forEach(function (link) {
        link.classList.toggle("active", link.dataset.section === id);
      });
    }

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        if (link.dataset.section) setActive(link.dataset.section);
      });
    });

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(function (entries) {
      const visible = entries
        .filter(function (entry) { return entry.isIntersecting; })
        .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; })[0];

      if (visible) setActive(visible.target.id);
    }, {
      rootMargin: "-42% 0px -46% 0px",
      threshold: [0.08, 0.18, 0.32]
    });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  const revealObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 })
    : null;

  function observePortfolioReveals() {
    const elements = document.querySelectorAll(".reveal:not([data-reveal-observed])");

    elements.forEach(function (element) {
      element.dataset.revealObserved = "true";
      if (reducedMotion.matches || !revealObserver) {
        element.classList.add("is-visible");
      } else {
        revealObserver.observe(element);
      }
    });
  }

  function initCursorGlow() {
    const glow = document.getElementById("cursorGlow");
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!glow || !canHover || reducedMotion.matches) return;

    window.addEventListener("pointermove", function (event) {
      glow.style.opacity = "1";
      glow.style.left = event.clientX + "px";
      glow.style.top = event.clientY + "px";
    });

    window.addEventListener("pointerleave", function () {
      glow.style.opacity = "0";
    });
  }

  function initBackToTop() {
    const button = document.getElementById("backToTop");
    if (!button) return;

    button.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
    });

    window.addEventListener("scroll", function () {
      button.classList.toggle("visible", window.scrollY > 520);
    }, { passive: true });
  }

  function initCertificateToggle() {
    const button = document.getElementById("certificateToggle");
    if (!button) return;

    button.addEventListener("click", function () {
      certificateExpanded = !certificateExpanded;
      renderCertificates(getLanguage());
      observePortfolioReveals();
    });
  }

  function initBlogClicks() {
    const blogGrid = document.getElementById("blogGrid");
    if (!blogGrid) return;

    blogGrid.addEventListener("click", function (event) {
      const button = event.target.closest("[data-blog-index]");
      if (button) {
        openBlogModal(Number(button.dataset.blogIndex));
      }
    });
  }

  function initCopyButtons() {
    document.addEventListener("click", function (event) {
      const button = event.target.closest("[data-copy]");
      if (!button) return;
      copyText(button.dataset.copy);
    });
  }

  function initModal() {
    const modal = document.getElementById("detailModal");
    if (!modal) return;

    modal.addEventListener("click", function (event) {
      if (event.target.closest("[data-modal-close]")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeModal();
      }
    });
  }

  function setFieldError(field, message) {
    const wrapper = field.closest(".form-field");
    const error = document.querySelector('[data-error-for="' + field.name + '"]');

    if (wrapper) wrapper.classList.toggle("is-invalid", Boolean(message));
    if (error) error.textContent = message || "";
  }

  function validateForm(form, language) {
    const t = getTranslations(language);
    const fields = ["name", "email", "subject", "message"].map(function (name) {
      return form.elements[name];
    });
    let valid = true;

    fields.forEach(function (field) {
      const value = field.value.trim();
      let message = "";

      if (!value) {
        message = t.contact.form.required;
      } else if (field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        message = t.contact.form.invalidEmail;
      }

      setFieldError(field, message);
      if (message) valid = false;
    });

    return valid;
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    const submit = document.getElementById("submitButton");
    const status = document.getElementById("formStatus");
    if (!form || !submit || !status) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const language = getLanguage();
      const t = getTranslations(language);

      if (!validateForm(form, language)) {
        status.textContent = "";
        return;
      }

      // Front-end only: this simulates sending so the static site works without a backend.
      submit.disabled = true;
      submit.textContent = t.contact.form.sending;
      status.textContent = t.contact.form.sending;

      window.setTimeout(function () {
        submit.disabled = false;
        submit.textContent = t.contact.form.submit;
        status.textContent = t.contact.form.success;
        form.reset();
      }, 900);
    });

    form.addEventListener("input", function (event) {
      if (event.target.matches("input, textarea")) {
        setFieldError(event.target, "");
      }
    });
  }

  function init() {
    const language = getLanguage();
    localStorage.setItem(languageKey, language);
    applyTranslations(language);
    renderLanguageContent(language);
    startTyping(getTranslations(language).home.subtitle);
    initLanguageToggle();
    initNavigation();
    initCursorGlow();
    initBackToTop();
    initCertificateToggle();
    initBlogClicks();
    initCopyButtons();
    initModal();
    initContactForm();
  }

  window.showPortfolioToast = showToast;
  window.observePortfolioReveals = observePortfolioReveals;
  window.portfolioModal = {
    open: openModal,
    close: closeModal
  };

  document.addEventListener("DOMContentLoaded", init);
})();
