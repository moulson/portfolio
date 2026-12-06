(function () {
  const toggle = document.querySelector("[data-menu-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  const header = document.querySelector("[data-site-header]");

  const HIGHLIGHT_DEFAULTS = {
    "#contact": ["contact-email", "contact-phone"],
    "#pricing": ["pricing-featured"],
    "#work": ["work-showcase"],
    "#services": ["services-grid"],
  };

  function pageParts() {
    return Array.prototype.filter.call(document.body.children, function (el) {
      return el.nodeType === 1 && !el.classList.contains("modal") && el.tagName !== "SCRIPT";
    });
  }

  let activeModal = null;
  let previousFocus = null;
  let highlightTimeout = null;

  function setMenuOpen(isOpen) {
    if (!toggle || !mobileNav) return;
    mobileNav.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      setMenuOpen(!mobileNav.classList.contains("is-open"));
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });
  }

  if (header) {
    const onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function clearHighlights() {
    document.querySelectorAll(".is-highlighted").forEach(function (el) {
      el.classList.remove("is-highlighted");
    });
  }

  function applyHighlights(targetIds) {
    clearHighlights();

    targetIds.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.classList.add("is-highlighted");
      }
    });

    if (targetIds.some(function (id) { return id.indexOf("contact-") === 0; })) {
      const panel = document.querySelector(".contact-panel");
      if (panel) {
        panel.classList.add("is-highlighted");
      }
    }

    window.clearTimeout(highlightTimeout);
    highlightTimeout = window.setTimeout(clearHighlights, 2800);
  }

  function getHighlightTargets(link, hash) {
    const custom = link.getAttribute("data-highlight");
    if (custom) {
      return custom.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    }
    if (hash && HIGHLIGHT_DEFAULTS[hash]) {
      return HIGHLIGHT_DEFAULTS[hash].slice();
    }
    return [];
  }

  function waitForScrollEnd(callback) {
    let called = false;
    const run = function () {
      if (called) return;
      called = true;
      callback();
    };

    window.addEventListener("scrollend", run, { once: true });
    window.setTimeout(run, 900);
  }

  function runHighlightAction(link) {
    const href = link.getAttribute("href") || "";
    const hash = href.charAt(0) === "#" && href.length > 1 ? href : null;
    const targets = getHighlightTargets(link, hash);
    const scrollTarget = hash ? document.querySelector(hash) : null;

    const highlight = function () {
      if (targets.length) {
        applyHighlights(targets);
      }
    };

    if (scrollTarget) {
      scrollTarget.scrollIntoView({ behavior: "smooth", block: "start" });
      waitForScrollEnd(highlight);
    } else if (targets.length) {
      highlight();
    }
  }

  function setPageInert(on) {
    pageParts().forEach(function (el) {
      el.inert = on;
    });
  }

  function focusableIn(root) {
    return Array.prototype.filter.call(
      root.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"),
      function (el) {
        return el.tabIndex !== -1 && (el.offsetWidth > 0 || el.offsetHeight > 0);
      }
    );
  }

  document.addEventListener("click", function (event) {
    const opener = event.target.closest("[data-modal-open]");
    if (opener) {
      event.preventDefault();
      const modalId = opener.getAttribute("data-modal-open");
      const modal = modalId ? document.getElementById(modalId) : null;
      if (modal) {
        openModal(modal, opener);
      }
      return;
    }

    const closer = event.target.closest("[data-modal-close]");
    if (closer) {
      const modal = closer.closest(".modal");
      if (modal) {
        event.preventDefault();
        closeModal(modal);
      }
      return;
    }

    const link = event.target.closest("a[href]");
    if (!link) return;

    const href = link.getAttribute("href") || "";
    const isMailto = href.indexOf("mailto:") === 0;
    const isTel = href.indexOf("tel:") === 0;
    const isHashLink = href.charAt(0) === "#" && href.length > 1;

    if (isMailto || isTel) {
      const targets = getHighlightTargets(link, "#contact");
      if (targets.length) {
        applyHighlights(targets);
      }
      return;
    }

    if (!isHashLink) return;

    const hasHighlight = link.hasAttribute("data-highlight");
    const hasDefaultHighlight = Boolean(HIGHLIGHT_DEFAULTS[href]);
    if (!hasHighlight && !hasDefaultHighlight) return;

    event.preventDefault();
    runHighlightAction(link);
    history.pushState(null, "", href);
  });

  function openModal(modal, opener) {
    if (!modal || activeModal === modal) return;

    previousFocus = opener || document.activeElement;
    activeModal = modal;
    modal.inert = false;
    modal.setAttribute("aria-hidden", "false");
    setPageInert(true);
    document.body.style.overflow = "hidden";

    const closeButton = modal.querySelector(".modal__close");
    requestAnimationFrame(function () {
      modal.classList.add("is-open");
      requestAnimationFrame(function () {
        if (closeButton) closeButton.focus();
      });
    });
  }

  function closeModal(modal) {
    if (!modal || !modal.classList.contains("is-open")) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");

    let finished = false;
    const finishClose = function () {
      if (finished) return;
      finished = true;
      modal.inert = true;
      setPageInert(false);
      document.body.style.overflow = "";
      if (activeModal === modal) {
        activeModal = null;
      }
      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus();
      }
      previousFocus = null;
    };

    const dialog = modal.querySelector(".modal__dialog");
    if (dialog) {
      dialog.addEventListener("transitionend", function onEnd(e) {
        if (e.target !== dialog) return;
        if (e.propertyName !== "opacity" && e.propertyName !== "transform") return;
        dialog.removeEventListener("transitionend", onEnd);
        finishClose();
      });
    }

    window.setTimeout(finishClose, 400);
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Tab" && activeModal) {
      const dialog = activeModal.querySelector(".modal__dialog") || activeModal;
      const items = focusableIn(dialog);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
        event.preventDefault();
        first.focus();
      }
      return;
    }

    if (event.key !== "Escape") return;

    if (activeModal) {
      closeModal(activeModal);
      return;
    }

    if (mobileNav && mobileNav.classList.contains("is-open") && toggle) {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  document.querySelectorAll(".hero .reveal").forEach(function (el) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.classList.add("is-visible");
      });
    });
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );

    document.querySelectorAll(".reveal").forEach(function (el) {
      if (!el.closest(".hero")) {
        revealObserver.observe(el);
      }
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
