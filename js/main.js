/* BARNYARD WARGAMING — core interactions */
(function () {
  "use strict";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) document.documentElement.classList.add("reduced-motion");

  /* ---------- nebula background ---------- */
  const canvas = document.getElementById("nebula");
  if (canvas && !reduced) {
    const ctx = canvas.getContext("2d");
    const SCALE = 0.4; // render low-res, CSS stretches it
    let w, h, blobs, stars, raf;

    function resize() {
      w = canvas.width = Math.ceil(innerWidth * SCALE);
      h = canvas.height = Math.ceil(innerHeight * SCALE);
      blobs = [];
      const palette = [
        [71, 168, 216], [69, 137, 172], [26, 74, 118],
        [127, 216, 201], [15, 45, 80], [40, 110, 160]
      ];
      for (let i = 0; i < 7; i++) {
        const c = palette[i % palette.length];
        blobs.push({
          x: Math.random() * w, y: Math.random() * h,
          r: (0.25 + Math.random() * 0.35) * Math.max(w, h),
          c, a: 0.05 + Math.random() * 0.08,
          sp: 0.0002 + Math.random() * 0.0004,
          ph: Math.random() * Math.PI * 2,
          ax: (0.15 + Math.random() * 0.3) * w,
          ay: (0.1 + Math.random() * 0.25) * h
        });
      }
      stars = [];
      for (let i = 0; i < 130; i++) {
        stars.push({
          x: Math.random() * w, y: Math.random() * h,
          s: Math.random() * 1.4 + 0.3,
          tw: Math.random() * Math.PI * 2,
          twS: 0.008 + Math.random() * 0.03
        });
      }
    }

    function frame(t) {
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#04101f");
      g.addColorStop(0.55, "#061423");
      g.addColorStop(1, "#04101f");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = "lighter";
      for (const b of blobs) {
        const x = b.x + Math.cos(t * b.sp + b.ph) * b.ax * 0.3;
        const y = b.y + Math.sin(t * b.sp * 1.3 + b.ph) * b.ay * 0.3;
        const rg = ctx.createRadialGradient(x, y, 0, x, y, b.r);
        rg.addColorStop(0, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},${b.a})`);
        rg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = rg;
        ctx.fillRect(x - b.r, y - b.r, b.r * 2, b.r * 2);
      }
      ctx.globalCompositeOperation = "source-over";

      for (const s of stars) {
        s.tw += s.twS;
        const o = 0.25 + Math.abs(Math.sin(s.tw)) * 0.65;
        ctx.fillStyle = `rgba(234,246,251,${o})`;
        ctx.fillRect(s.x, s.y, s.s, s.s);
      }
      raf = requestAnimationFrame(frame);
    }

    resize();
    addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(frame);
    });
  }

  /* ---------- header ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", scrollY > 24);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".main-nav");
  if (burger && nav) {
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open);
    });
    nav.querySelectorAll("a").forEach(a =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        burger.classList.remove("open");
      })
    );
  }

  /* ---------- GSAP reveals ---------- */
  if (window.gsap && !reduced) {
    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll("[data-reveal]").forEach(el => {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        delay: parseFloat(el.dataset.delay || 0),
        scrollTrigger: { trigger: el, start: "top 86%" }
      });
    });

    // hero title lines rise in
    const lines = document.querySelectorAll(".hero-title .line > span");
    if (lines.length) {
      gsap.from(lines, {
        yPercent: 110, duration: 1.05, ease: "power4.out", stagger: 0.12, delay: 0.15
      });
    }

    // brush strokes draw themselves
    document.querySelectorAll(".brush svg path").forEach(p => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(p, {
        strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut",
        scrollTrigger: { trigger: p.closest(".brush"), start: "top 85%" }
      });
    });

    // stat numbers count up
    document.querySelectorAll("[data-count]").forEach(el => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target, duration: 1.8, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
        onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString() + suffix; }
      });
    });

    // gentle parallax on tagged media
    document.querySelectorAll("[data-parallax]").forEach(el => {
      gsap.to(el, {
        yPercent: parseFloat(el.dataset.parallax || -8),
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 }
      });
    });
  }

  /* ---------- 3D tilt cards ---------- */
  if (!reduced && matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".tilt").forEach(el => {
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 12;
        el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });

    // magnetic buttons
    document.querySelectorAll(".btn").forEach(btn => {
      btn.addEventListener("mousemove", e => {
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        btn.style.transform = `translate(${dx * 0.18}px, ${dy * 0.28}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
  }

  /* ---------- tournament countdown ---------- */
  const cd = document.getElementById("countdown");
  if (cd) {
    const target = new Date(cd.dataset.date).getTime();
    const cells = {
      d: cd.querySelector("[data-u=d]"), h: cd.querySelector("[data-u=h]"),
      m: cd.querySelector("[data-u=m]"), s: cd.querySelector("[data-u=s]")
    };
    const tick = () => {
      let diff = Math.max(0, target - Date.now()) / 1000;
      const d = Math.floor(diff / 86400); diff -= d * 86400;
      const h = Math.floor(diff / 3600); diff -= h * 3600;
      const m = Math.floor(diff / 60);
      const s = Math.floor(diff - m * 60);
      cells.d.textContent = d;
      cells.h.textContent = String(h).padStart(2, "0");
      cells.m.textContent = String(m).padStart(2, "0");
      cells.s.textContent = String(s).padStart(2, "0");
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- video filters ---------- */
  const chips = document.querySelectorAll(".chip[data-filter]");
  if (chips.length) {
    const cards = document.querySelectorAll(".video-card");
    chips.forEach(chip => {
      chip.addEventListener("click", () => {
        chips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        const f = chip.dataset.filter;
        cards.forEach(card => {
          const show = f === "all" || card.dataset.cat === f;
          card.classList.toggle("hidden", !show);
        });
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      });
    });
  }

  /* ---------- expression-of-interest form ---------- */
  const form = document.getElementById("eoi-form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent("Barnyard Mat — Expression of Interest");
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\n` +
        `Items of interest: ${data.get("items")}\n\n${data.get("message")}`
      );
      window.location.href = `mailto:barnyardwargaming@gmail.com?subject=${subject}&body=${body}`;
      form.querySelectorAll(".field, .btn, .form-note").forEach(el => el.style.display = "none");
      const ok = form.querySelector(".form-success");
      if (ok) ok.style.display = "block";
    });
  }

  /* ---------- footer year ---------- */
  const yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
