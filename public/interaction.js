/* Shubh V3.4: event-driven, dependency-free enhancement layer.
   Desktop: no React rerenders during scroll or pointer motion.
   Motion off / reduced motion: all content stays accessible. */
(() => {
  "use strict";
  const html = document.documentElement;
  html.classList.add("has-js");
  const $ = (s, root = document) => root.querySelector(s),
    $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const storage = {
    get: (key) => {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set: (key, val) => {
      try {
        localStorage.setItem(key, val);
      } catch {}
    },
  };
  const routeStore = {
    get: (key) => {
      try {
        return sessionStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set: (key, val) => {
      try {
        sessionStorage.setItem(key, val);
      } catch {}
    },
    remove: (key) => {
      try {
        sessionStorage.removeItem(key);
      } catch {}
    },
  };
  const motionKey = "shubh-motion-disabled";
  let motionOff = reduce.matches || storage.get(motionKey) === "1";
  if (motionOff) html.classList.add("motion-off");
  const idle = (fn) =>
    window.requestIdleCallback
      ? requestIdleCallback(fn, { timeout: 1200 })
      : setTimeout(fn, 120);
  const clamp = (n, a, b) => Math.max(a, Math.min(n, b));
  const intro = $("#introCover"),
    route = $("#routeCover");
  const waitForImages = () => {
    const heroImage = $("#portrait");
    if (!heroImage || heroImage.complete) return Promise.resolve();
    return Promise.race([
      new Promise((r) => {
        heroImage.addEventListener("load", r, { once: true });
        heroImage.addEventListener("error", r, { once: true });
      }),
      new Promise((r) => setTimeout(r, 1800)),
    ]);
  };
  function startHero() {
    const name = $(".hero-name");
    const hero = $(".hero");
    hero?.classList.add("hero-is-in");
    $$(".name-char", name || document).forEach((n, i) => {
      if (motionOff) n.classList.add("is-in");
      else setTimeout(() => n.classList.add("is-in"), 100 + i * 125);
    });
    const dot = $(".name-dot", name || document);
    setTimeout(() => dot?.classList.add("is-in"), motionOff ? 0 : 700);
    setTimeout(
      () => $("#topbar")?.classList.add("nav-in"),
      motionOff ? 0 : 100,
    );
  }
  function openInitial() {
    const arriving = routeStore.get("shubh-route-entry") === "1";
    routeStore.remove("shubh-route-entry");
    if (motionOff) {
      intro?.classList.add("intro-done");
      route?.classList.remove("is-arriving");
      startHero();
      return;
    }
    if (arriving && route) {
      intro?.classList.add("intro-done");
      route.classList.add("is-arriving");
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          route.classList.remove("is-arriving");
          route.classList.add("is-opening");
          startHero();
        }),
      );
      setTimeout(() => route.classList.remove("is-opening"), 1200);
      return;
    }
    if (!intro) {
      startHero();
      return;
    }
    setTimeout(() => {
      intro.classList.add("is-opening");
      startHero();
    }, 210);
    setTimeout(() => intro.classList.add("intro-done"), 1330);
  }
  waitForImages().then(openInitial);
  // Scroll-linked entrance and section shutter. The shutter visually originates in the previous environment.
  const sectionPalette = {
    work: "#151b1d",
    skills: "#e8ede7",
    about: "#c8d4cb",
    contact: "#b52658",
    "case-story": "#dce1db",
  };
  $$(".scene")
    .filter(
      (scene) =>
        !scene.classList.contains("hero") &&
        !scene.classList.contains("case-cover"),
    )
    .forEach((scene) => {
      const curtain = document.createElement("div");
      curtain.className = "scene-curtain";
      curtain.setAttribute("aria-hidden", "true");
      const theme =
        Object.keys(sectionPalette).find((key) =>
          scene.classList.contains(key),
        ) || "work";
      curtain.style.setProperty("--curtain-color", sectionPalette[theme]);
      curtain.innerHTML =
        '<i class="curtain-left"></i><i class="curtain-top"></i><i class="curtain-right"></i>';
      scene.insertBefore(curtain, scene.firstChild);
    });
  const inview = $$("[data-inview]"),
    sections = $$(".scene-curtain").map((v) => v.parentElement);
  const appearObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          appearObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
  );
  inview.forEach((el) => appearObs.observe(el));
  const sceneObs = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("scene-open");
          sceneObs.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -22% 0px", threshold: 0.02 },
  );
  sections.forEach((s) => sceneObs.observe(s));
  const ambientObs = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) =>
        e.target.classList.toggle("is-running", e.isIntersecting),
      ),
    { rootMargin: "15% 0px 15% 0px" },
  );
  $$(".bloom,.about-marquee,.contact-coin").forEach((n) =>
    ambientObs.observe(n),
  );
  // Project technical highlighting only as the actual text is read.
  const highlighted = new WeakSet();
  const highlightObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          if (el.closest(".case-under:not(.is-open)")) return;
          el.classList.add("is-marked");
          highlighted.add(el);
          highlightObs.unobserve(el);
        }
      });
    },
    { threshold: 1, rootMargin: "0px 0px -13% 0px" },
  );
  $$(".case-main mark").forEach((el) => {
    if (!el.closest(".case-under")) highlightObs.observe(el);
  });
  function revealUnderHighlights() {
    const under = $(".case-under");
    if (under)
      $$("mark", under).forEach((el) => {
        if (!highlighted.has(el)) highlightObs.observe(el);
      });
  }
  // Coalesced scroll updates: one rAF per frame, only near-visible elements.
  const parallaxEls = $$("[data-parallax]");
  const visibleParallax = new Set();
  const paraObs = new IntersectionObserver(
    (es) =>
      es.forEach((e) =>
        e.isIntersecting
          ? visibleParallax.add(e.target)
          : visibleParallax.delete(e.target),
      ),
    { rootMargin: "40% 0px 40% 0px" },
  );
  parallaxEls.forEach((el) => paraObs.observe(el));
  let tick = false;
  function onScroll() {
    if (motionOff || tick) return;
    tick = true;
    requestAnimationFrame(() => {
      tick = false;
      const h = innerHeight;
      const bar = $("#topbar");
      if (bar) {
        bar.classList.toggle("is-scrolled", scrollY > h * 0.67);
        const light = $$(".work,.skills,.about,.case-cover,.case-story").some(
          (el) => {
            const r = el.getBoundingClientRect();
            return r.top < 95 && r.bottom > 95;
          },
        );
        bar.classList.toggle("on-light", light);
      }
      visibleParallax.forEach((el) => {
        const r = el.getBoundingClientRect();
        const strength = Number(el.dataset.parallax) || 0;
        const travel = clamp(
          (h * 0.5 - (r.top + r.height * 0.5)) * strength,
          -85,
          85,
        );
        el.style.setProperty("--parallax-y", travel.toFixed(2) + "px");
      });
      const photo = $("#portrait");
      if (photo) {
        const hero = $("#hero");
        if (hero) {
          const r = hero.getBoundingClientRect();
          if (r.bottom > 0 && r.top < h)
            photo.style.setProperty(
              "--portrait-y",
              clamp(-r.top * 0.12, -5, 90) + "px",
            );
        }
      }
      const bloom = $(".bloom");
      if (bloom) {
        /* CSS animation handles its own compositor; no manual rotation loop. */
      }
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll, { passive: true });
  onScroll();
  const heroPointer = $("#hero");
  if (heroPointer) {
    let pointerFrame = 0;
    heroPointer.addEventListener(
      "pointermove",
      (e) => {
        if (motionOff || !matchMedia("(pointer:fine)").matches) return;
        if (pointerFrame) cancelAnimationFrame(pointerFrame);
        pointerFrame = requestAnimationFrame(() => {
          const r = heroPointer.getBoundingClientRect();
          const dx = (e.clientX - r.left) / r.width - 0.5;
          $("#portrait")?.style.setProperty(
            "--portrait-x",
            (dx * 24).toFixed(1) + "px",
          );
        });
      },
      { passive: true },
    );
    heroPointer.addEventListener("pointerleave", () =>
      $("#portrait")?.style.setProperty("--portrait-x", "0px"),
    );
  }
  // Hero seam: drag, click, arrow keys and range semantics. Interactive project wall is inside.
  const hero = $("#hero"),
    seam = $("#heroSeam");
  let currentSeam = 88,
    dragStart = 0,
    dragged = false;
  const minSeam = innerWidth < 650 ? 12 : 18;
  function setSeam(percent, drag = false) {
    if (!hero || !seam) return;
    currentSeam = clamp(percent, minSeam, 94);
    hero.style.setProperty("--seam-percent", currentSeam + "%");
    hero.dataset.revealed = String(currentSeam < 70);
    const hiddenLayer = $("#heroUnder");
    if (hiddenLayer) {
      hiddenLayer.inert = currentSeam >= 70;
      hiddenLayer.setAttribute("aria-hidden", String(currentSeam >= 70));
    }
    seam.setAttribute("aria-valuenow", String(Math.round(100 - currentSeam)));
    hero.classList.toggle("dragging", drag);
  }
  function seamFromClientX(x) {
    if (!hero) return currentSeam;
    const r = hero.getBoundingClientRect();
    return ((x - r.left) / r.width) * 100;
  }
  setSeam(innerWidth < 650 ? 90 : 88);
  if (seam && hero) {
    seam.addEventListener("pointerdown", (e) => {
      dragStart = e.clientX;
      dragged = false;
      seam.setPointerCapture(e.pointerId);
      hero.classList.add("dragging");
    });
    seam.addEventListener("pointermove", (e) => {
      if (!seam.hasPointerCapture(e.pointerId)) return;
      if (Math.abs(e.clientX - dragStart) > 5) dragged = true;
      setSeam(seamFromClientX(e.clientX), true);
    });
    seam.addEventListener("pointerup", (e) => {
      try {
        seam.releasePointerCapture(e.pointerId);
      } catch {}
      hero.classList.remove("dragging");
      if (!dragged) setSeam(currentSeam < 50 ? 88 : 31);
    });
    seam.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        setSeam(currentSeam + (e.key === "ArrowLeft" ? -7 : 7));
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setSeam(currentSeam < 50 ? 88 : 31);
      } else if (e.key === "Home") setSeam(minSeam);
      else if (e.key === "End") setSeam(92);
    });
    $$(".name-char").forEach((ch) =>
      ch.addEventListener("click", () => setSeam(currentSeam < 50 ? 88 : 32)),
    );
  }
  // Project media tilts only when pointer exists; rAF per hovered element, not global.
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    $$(".tile-image").forEach((link) => {
      let frame = 0;
      link.addEventListener("pointermove", (e) => {
        if (motionOff) return;
        if (frame) cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const r = link.getBoundingClientRect(),
            x = (e.clientX - r.left) / r.width - 0.5,
            y = (e.clientY - r.top) / r.height - 0.5;
          link.style.setProperty("--tilt-x", (x * 7).toFixed(2) + "deg");
          link.style.setProperty("--tilt-y", (-y * 7).toFixed(2) + "deg");
        });
      });
      link.addEventListener("pointerleave", () => {
        link.style.setProperty("--tilt-x", "0deg");
        link.style.setProperty("--tilt-y", "0deg");
      });
    });
  }
  // Persistent menu button: exactly one fixed click target in both states.
  const menuBtn = $("#menuToggle"),
    menu = $("#mainMenu");
  let previousFocus;
  function setMenu(open) {
    if (!menuBtn || !menu) return;
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    const label = $(".menu-state", menuBtn);
    if (label) label.textContent = open ? "Close" : "Menu";
    if (open) {
      previousFocus = document.activeElement;
      setTimeout(() => $(".menu-links a", menu)?.focus(), motionOff ? 0 : 260);
    } else {
      menuBtn.focus({ preventScroll: true });
    }
  }
  menuBtn?.addEventListener("click", () =>
    setMenu(!document.body.classList.contains("menu-open")),
  );
  document.addEventListener("keydown", (e) => {
    if (!document.body.classList.contains("menu-open")) return;
    if (e.key === "Escape") {
      setMenu(false);
      return;
    }
    if (e.key === "Tab") {
      const focusables = $$("a,button", menu)
        .filter((el) => el.offsetParent !== null)
        .concat([menuBtn]);
      if (!focusables.length) return;
      const first = focusables[0],
        last = focusables.at(-1);
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  // Motion control. Always recover text and content when off.
  const motionBtn = $("#motionControl");
  function syncMotion() {
    html.classList.toggle("motion-off", motionOff);
    if (motionBtn) {
      motionBtn.textContent = motionOff ? "Motion: off" : "Motion: on";
      motionBtn.setAttribute("aria-pressed", String(!motionOff));
    }
    if (motionOff) {
      inview.forEach((n) => n.classList.add("is-visible"));
      sections.forEach((s) => s.classList.add("scene-open"));
      $$("mark").forEach((m) => m.classList.add("is-marked"));
    }
  }
  motionBtn?.addEventListener("click", () => {
    motionOff = !motionOff;
    storage.set(motionKey, motionOff ? "1" : "0");
    syncMotion();
  });
  syncMotion();
  // Music: opt-in original soft ambient chord. No autoplay, external files, or per-frame work.
  let audio = null,
    voices = [],
    scoreTimer = null,
    musicOn = false;
  const musicBtn = $("#musicControl");
  function stopMusic() {
    if (scoreTimer) {
      clearInterval(scoreTimer);
      scoreTimer = null;
    }
    if (audio) {
      const contextToClose = audio;
      const now = audio.currentTime;
      voices.forEach(({ node, gain }) => {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(0.0001, now, 0.25);
        try {
          node.stop(now + 1.4);
        } catch {}
      });
      setTimeout(() => contextToClose.close().catch(() => {}), 1500);
    }
    audio = null;
    voices = [];
    musicOn = false;
    syncMusic();
  }
  function playMusic() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audio = new Audio();
    audio.resume();
    const master = audio.createGain();
    master.gain.value = 0.035;
    master.connect(audio.destination);
    const chord = [196, 246.94, 293.66, 369.99];
    voices = chord.map((freq, i) => {
      const node = audio.createOscillator();
      const gain = audio.createGain();
      node.type = "sine";
      node.frequency.value = freq;
      gain.gain.value = 0;
      node.connect(gain).connect(master);
      node.start();
      gain.gain.setTargetAtTime(0.1, audio.currentTime + 0.15 + i * 0.05, 1.4);
      return { node, gain };
    });
    let phase = 0;
    scoreTimer = setInterval(() => {
      if (!audio) return;
      phase += 1;
      const t = audio.currentTime;
      voices.forEach(({ gain }, i) => {
        gain.gain.setTargetAtTime(
          0.07 + 0.025 * Math.sin((phase + i) * 0.52),
          t,
          0.55,
        );
      });
    }, 2600);
    musicOn = true;
    syncMusic();
  }
  function syncMusic() {
    if (musicBtn) {
      musicBtn.innerHTML = `Music: ${musicOn ? "on" : "off"} <span aria-hidden="true">♫</span>`;
      musicBtn.setAttribute("aria-pressed", String(musicOn));
    }
  }
  musicBtn?.addEventListener("click", () =>
    musicOn ? stopMusic() : playMusic(),
  );
  addEventListener("pagehide", stopMusic);
  // Expand only content that earns its space.

  // Skill tracks reflect levels from profile.json while keeping a playful spring-back interaction.
  $$(".skill-play").forEach((track) => {
    const knob = $(".skill-knob", track),
      wrap = $(".skill-track-wrap", track) || track;
    if (!knob) return;
    let startX = 0,
      active = false,
      hideTimer = 0;
    const reveal = (x) => {
      clearTimeout(hideTimer);
      track.classList.add("skill-surprised");
      const r = wrap.getBoundingClientRect();
      track.style.setProperty(
        "--impact-x",
        clamp(x - r.left, 26, r.width - 26) + "px",
      );
      hideTimer = setTimeout(
        () => track.classList.remove("skill-surprised"),
        1700,
      );
    };
    const move = (x) => {
      const r = wrap.getBoundingClientRect();
      const level = Number(track.dataset.level);
      const pct = Number.isFinite(level) ? level * 10 : 36;
      const basePx = (pct / 100) * r.width;
      const minSlide = -Math.max(16, Math.min(48, basePx));
      const maxSlide = Math.max(12, Math.min(48, r.width - basePx));
      track.style.setProperty(
        "--skill-slide",
        clamp(x - startX, minSlide, maxSlide) + "px",
      );
      reveal(x);
    };
    knob.addEventListener("pointerdown", (e) => {
      active = true;
      startX = e.clientX;
      knob.setPointerCapture(e.pointerId);
      reveal(e.clientX);
    });
    knob.addEventListener("pointermove", (e) => {
      if (active) move(e.clientX);
    });
    const end = () => {
      active = false;
      track.style.setProperty("--skill-slide", "0px");
    };
    knob.addEventListener("pointerup", end);
    knob.addEventListener("pointercancel", end);
    knob.addEventListener("click", (e) =>
      reveal(e.clientX || knob.getBoundingClientRect().left + 20),
    );
    knob.addEventListener("keydown", (e) => {
      if (["ArrowRight", "ArrowLeft", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        reveal(knob.getBoundingClientRect().left + 35);
      }
    });
  });
  const flip = $(".about-flip"),
    flipPanel = $("#about-flip-panel");
  flip?.addEventListener("click", () => {
    const open = flip.getAttribute("aria-expanded") === "true";
    flip.setAttribute("aria-expanded", String(!open));
    flipPanel.hidden = open;
    flip.querySelector("span").textContent = open ? "↗" : "↘";
  });
  const caseToggle = $(".case-reveal-toggle"),
    caseUnder = $(".case-under");
  caseToggle?.addEventListener("click", () => {
    const open = caseToggle.getAttribute("aria-expanded") === "true";
    caseToggle.setAttribute("aria-expanded", String(!open));
    caseUnder.classList.toggle("is-open", !open);
    caseUnder.setAttribute("aria-hidden", String(open));
    caseToggle.innerHTML = `${open ? "Show the engineering" : "Show the product"} <span>↗</span>`;
    if (!open) setTimeout(revealUnderHighlights, 250);
  });
  const copy = $(".copy-email");
  copy?.addEventListener("click", async () => {
    const value = copy.dataset.email;
    try {
      await navigator.clipboard.writeText(value);
      copy.textContent = "Copied ✓";
    } catch {
      copy.textContent = "Use the email link above";
    }
    setTimeout(() => (copy.textContent = "Copy address"), 2000);
  });
  // Purely playful controls get concise, explicit behavior.
  $$(".bloom-button").forEach((btn) =>
    btn.addEventListener("click", () => {
      const bloom = $(".bloom", btn);
      bloom?.animate(
        [{ transform: "rotate(0deg)" }, { transform: "rotate(540deg)" }],
        { duration: 1000, easing: "cubic-bezier(.18,.82,.16,1)" },
      );
    }),
  );
  $$(".orbit-seal").forEach((btn) =>
    btn.addEventListener("click", () => {
      btn.animate(
        [
          { transform: "rotate(-16deg) scale(1)" },
          { transform: "rotate(340deg) scale(1.17)" },
          { transform: "rotate(-16deg) scale(1)" },
        ],
        { duration: 1100, easing: "ease-in-out" },
      );
    }),
  );
  const footerBrand = $(".footer-brand");
  if (footerBrand && matchMedia("(pointer:fine)").matches) {
    let frame = 0;
    footerBrand.addEventListener("pointermove", (e) => {
      if (motionOff) return;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        $$("i", footerBrand).forEach((el, i) => {
          const r = el.getBoundingClientRect(),
            dx = e.clientX - (r.left + r.width / 2),
            dy = e.clientY - (r.top + r.height / 2),
            d = Math.hypot(dx, dy),
            f = Math.max(0, 1 - d / 210);
          el.style.setProperty("--letter-x", (dx * f * 0.09).toFixed(1) + "px");
          el.style.setProperty("--letter-y", (dy * f * 0.17).toFixed(1) + "px");
          el.style.setProperty(
            "--letter-r",
            ((i % 2 ? 1 : -1) * f * 7).toFixed(1) + "deg",
          );
        });
      });
    });
    footerBrand.addEventListener("pointerleave", () =>
      $$("i", footerBrand).forEach((el) => {
        el.style.removeProperty("--letter-x");
        el.style.removeProperty("--letter-y");
        el.style.removeProperty("--letter-r");
      }),
    );
  }
  // Contextual cursor and click spark. Never blocks native pointer semantics.
  const cursor = $("#cursorArt"),
    cursorLabel = $("#cursorLabel"),
    spark = $("#clickSpark");
  let cx = -200,
    cy = -200,
    tx = -200,
    ty = -200,
    needsFrame = false;
  function cursorFrame() {
    needsFrame = false;
    cx += (tx - cx) * 0.24;
    cy += (ty - cy) * 0.24;
    if (cursor)
      cursor.style.transform = `translate3d(${cx + 25}px,${cy + 24}px,0) translate(-50%,-50%) scale(var(--cursor-scale,0))`;
    if (Math.abs(cx - tx) + Math.abs(cy - ty) > 1) {
      needsFrame = true;
      requestAnimationFrame(cursorFrame);
    }
  }
  if (cursor && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    addEventListener(
      "pointermove",
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
        if (!needsFrame) {
          needsFrame = true;
          requestAnimationFrame(cursorFrame);
        }
        const target = e.target.closest("[data-cursor],a,button");
        cursor.style.setProperty(
          "--cursor-scale",
          !motionOff && target ? "1" : "0",
        );
        cursorLabel.textContent =
          target?.dataset?.cursor || (target ? "↗" : "");
      },
      { passive: true },
    );
    addEventListener(
      "pointerdown",
      (e) => {
        if (motionOff || !spark) return;
        spark.style.left = e.clientX + "px";
        spark.style.top = e.clientY + "px";
        spark.classList.remove("burst");
        void spark.offsetWidth;
        spark.classList.add("burst");
      },
      { passive: true },
    );
  }
  // Full-screen leave -> arrive route transition. Same-document anchors keep native behavior.
  let navigating = false;
  function qualifies(a, e) {
    if (
      !a ||
      a.hasAttribute("download") ||
      (a.target && a.target !== "_self") ||
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      e.shiftKey
    )
      return false;
    try {
      const dest = new URL(a.href, location.href);
      return (
        dest.origin === location.origin &&
        (dest.pathname !== location.pathname || dest.search !== location.search)
      );
    } catch {
      return false;
    }
  }
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target.closest("a");
      if (!qualifies(a, e)) return;
      if (navigating) return;
      e.preventDefault();
      const dest = a.href;
      if (motionOff) {
        location.assign(dest);
        return;
      }
      navigating = true;
      document.body.classList.add("is-routing");
      setMenu(false);
      routeStore.set("shubh-route-entry", "1");
      route?.classList.add("is-closing");
      const proceed = () => location.assign(dest);
      setTimeout(proceed, 760);
      setTimeout(() => {
        if (document.visibilityState === "visible" && navigating) {
          navigating = false;
          document.body.classList.remove("is-routing");
          route?.classList.remove("is-closing");
        }
      }, 2300);
    },
    true,
  );
  // Close overlay on same-document navigation and preserve native history.
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href*="#"]');
    if (a && document.body.classList.contains("menu-open")) setMenu(false);
  });
  // Accessibility: no traps if a tab becomes hidden in the middle of animation.
  addEventListener("pageshow", () => {
    if (route?.classList.contains("is-closing")) {
      route.classList.remove("is-closing");
      document.body.classList.remove("is-routing");
      navigating = false;
    }
  });
})();
