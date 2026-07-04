/* BARNYARD TROOPS — tiny pixel fan-art heroes roaming the site.
   Hand-drawn pixel interpretations of 40K legends (unofficial fan content):
   Trazyn the Infinite, Roboute Guilliman, Ciaphas Cain, the God-Emperor. */
(function () {
  "use strict";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const canvas = document.getElementById("troops-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;

  /* ---------------- sprite definitions ---------------- */
  // Each char in the rows maps to a palette colour, "." = transparent.
  const SPRITES = {
    trazyn: {
      // Necron Overlord-archaeovist: silver necrodermis, green gaze,
      // dark verdigris cloak, staff crowned with a green-burning head.
      name: "TRAZYN THE INFINITE",
      palette: {
        s: "#aebfbe", e: "#39ff8e", k: "#0c1210", m: "#1f4433",
        p: "#5f6f6e", G: "#39ff8e", d: "#6f7f7e"
      },
      body: [
        "..sss....G..",
        ".sssss..GGG.",
        ".seses...p..",
        ".sssss...p..",
        "..kkk....p..",
        ".msssm...p..",
        "msssssss.p..",
        "mdsssdsmpp..",
        ".msssm......",
        ".dsssd......",
        ".dd..dd....."
      ],
      legsA: [".s...s......", ".s...s......"],
      legsB: ["..s.s.......", ".s...s......"],
      cries: [
        "A FINE ADDITION TO MY COLLECTION!",
        "I HAVE A DISPLAY CASE YOUR SIZE!",
        "HISTORY? I OWN IT.",
        "EVERYTHING BELONGS IN A MUSEUM!"
      ]
    },
    guilliman: {
      // Primarch of the Ultramarines: ultramarine plate, gold trim,
      // golden halo over a bare head, pale burning blade.
      name: "ROBOUTE GUILLIMAN",
      palette: {
        b: "#2456a8", g: "#d4a940", f: "#e8b890", w: "#cfe8ff",
        d: "#16336b", k: "#111820", h: "#f2d24b"
      },
      body: [
        "..hhhh......",
        ".h....h..w..",
        "..ffff...w..",
        "..ffff...w..",
        "..gggg...w..",
        ".bbbbbb..w..",
        "bbgbbgbb.w..",
        "bdbbbbdbgg..",
        ".bbbbbb.....",
        ".gbbbbg.....",
        ".dd..dd....."
      ],
      legsA: [".d...d......", ".d...d......"],
      legsB: ["..d.d.......", ".d...d......"],
      cries: [
        "COURAGE AND HONOUR!",
        "THEORETICAL: WE WIN. PRACTICAL: WE WIN.",
        "FOR ULTRAMAR!",
        "10,000 YEARS AND I STILL HAVE PAPERWORK."
      ]
    },
    cain: {
      // HERO OF THE IMPERIUM (allegedly): commissar's peaked cap with
      // scarlet band and gold badge, black greatcoat, sash, chainsword.
      name: "CIAPHAS CAIN",
      palette: {
        k: "#15181d", r: "#b03030", g: "#d4a940", f: "#e8b890",
        c: "#8fa3b0", t: "#dfe8ee", d: "#2a2f38"
      },
      body: [
        ".kkkkk......",
        ".krgrk...t..",
        "..ffff...c..",
        "..ffff...t..",
        "..kkk....c..",
        ".gkkkkg..t..",
        "kkkkkkkk.c..",
        "kdkrrkdkcc..",
        ".kkkkk......",
        ".dkkkd......",
        ".dd..dd....."
      ],
      legsA: [".k...k......", ".k...k......"],
      legsB: ["..k.k.......", ".k...k......"],
      cries: [
        "FOR THE EMPEROR! (RELUCTANTLY)",
        "A HERO NEVER RUNS... VISIBLY.",
        "JURGEN! THE MELTA!",
        "TANNA TEA FIRST, HERESY LATER."
      ]
    },
    emperor: {
      // The Master of Mankind: auric plate, long dark hair,
      // crimson cape, a sword wreathed in flame.
      name: "THE GOD-EMPEROR",
      palette: {
        G: "#e8c34a", D: "#b8922e", h: "#2a2118", f: "#e8b890",
        F: "#f2762e", y: "#f7e07a", r: "#a03c34", k: "#111820"
      },
      body: [
        ".hhhhh...y..",
        ".hffffh..F..",
        ".hffffh..F..",
        ".hhhhh...F..",
        "..GGG....F..",
        "rGGGGGGr.F..",
        "rGGGGGGG.F..",
        "rDGGGGDrDD..",
        ".GGGGGG.....",
        ".DGGGGD.....",
        ".DD..DD....."
      ],
      legsA: [".D...D......", ".D...D......"],
      legsB: ["..D.D.......", ".D...D......"],
      cries: [
        "I AM... MILDLY DISAPPOINTED.",
        "10,000 YEARS ON THAT CHAIR...",
        "BRING ME MY SWORD.",
        "UNITE THE STARS!"
      ]
    }
  };

  const SCALE = 4;
  const GROUND = 6; // px above canvas bottom

  // pre-render each sprite frame to an offscreen canvas
  function bake(rows, palette) {
    const w = rows[0].length, h = rows.length;
    const off = document.createElement("canvas");
    off.width = w; off.height = h;
    const c = off.getContext("2d");
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        const col = palette[row[x]];
        if (col) { c.fillStyle = col; c.fillRect(x, y, 1, 1); }
      }
    });
    return off;
  }

  const frames = {};
  for (const key in SPRITES) {
    const s = SPRITES[key];
    frames[key] = {
      A: bake(s.body.concat(s.legsA), s.palette),
      B: bake(s.body.concat(s.legsB), s.palette),
      meta: s
    };
  }

  /* ---------------- troop entities ---------------- */
  const mobile = innerWidth < 700;
  const KINDS = Object.keys(SPRITES);
  const troops = [];
  const mouse = { x: -9999, y: -9999 };

  function spawn(kind, opts = {}) {
    const f = frames[kind];
    const w = f.A.width * SCALE, h = f.A.height * SCALE;
    troops.push({
      kind, w, h,
      x: opts.x !== undefined ? opts.x : Math.random() * innerWidth,
      dir: opts.dir || (Math.random() < 0.5 ? 1 : -1),
      speed: opts.speed || (18 + Math.random() * 16),      // px / second
      phase: Math.random() * 10,
      state: "walk",
      stateT: 0,
      jumpV: 0, jumpY: 0,
      transient: !!opts.transient,
      nextIdle: 3 + Math.random() * 7
    });
  }

  const troopCount = mobile ? 3 : 4;
  for (let i = 0; i < troopCount; i++) spawn(KINDS[i % KINDS.length]);

  /* ---------------- speech bubbles ---------------- */
  function say(troop, text, ms = 1700) {
    const b = document.createElement("div");
    b.className = "troop-bubble";
    b.textContent = text;
    document.body.appendChild(b);
    const place = () => {
      b.style.left = (troop.x + troop.w / 2) + "px";
      b.style.top = (innerHeight - canvas.height + groundY(troop) - troop.jumpY - 6) + "px";
    };
    place();
    const iv = setInterval(place, 40);
    setTimeout(() => { clearInterval(iv); b.remove(); }, ms);
  }

  function groundY(t) { return canvas.height - GROUND - t.h; }

  function cry(t) {
    const lines = frames[t.kind].meta.cries;
    say(t, lines[Math.floor(Math.random() * lines.length)]);
    t.state = "cry"; t.stateT = 0; t.jumpV = -150;
  }

  /* ---------------- interactions ---------------- */
  addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  addEventListener("click", e => {
    const yInStrip = e.clientY > innerHeight - canvas.height;
    if (!yInStrip) return;
    const localY = e.clientY - (innerHeight - canvas.height);
    for (const t of troops) {
      if (e.clientX >= t.x && e.clientX <= t.x + t.w &&
          localY >= groundY(t) - t.jumpY && localY <= groundY(t) + t.h) {
        cry(t);
        break;
      }
    }
  });

  // troops salute when the user aims at a CTA
  let saluteCooldown = 0;
  document.addEventListener("mouseover", e => {
    if (!e.target.closest || !e.target.closest(".btn")) return;
    const now = performance.now();
    if (now < saluteCooldown) return;
    saluteCooldown = now + 2500;
    const t = troops[Math.floor(Math.random() * troops.length)];
    if (t) { say(t, "SIR, YES SIR!", 1200); t.jumpV = -130; }
  });

  // stampede easter egg
  document.querySelectorAll("[data-stampede]").forEach(el => {
    el.addEventListener("click", e => {
      e.preventDefault();
      const fromLeft = Math.random() < 0.5;
      for (let i = 0; i < 9; i++) {
        spawn(KINDS[i % KINDS.length], {
          x: fromLeft ? -80 - i * 70 : innerWidth + 80 + i * 70,
          dir: fromLeft ? 1 : -1,
          speed: 160 + Math.random() * 120,
          transient: true
        });
      }
      const herald = troops[0];
      if (herald) say(herald, "SQUAD, ADVANCE!", 2000);
    });
  });

  /* ---------------- main loop ---------------- */
  function resize() {
    canvas.width = innerWidth;
    canvas.height = 110;
    ctx.imageSmoothingEnabled = false;
  }
  resize();
  addEventListener("resize", resize);

  let last = performance.now();
  let running = true;
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) { last = performance.now(); requestAnimationFrame(loop); }
  });

  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = troops.length - 1; i >= 0; i--) {
      const t = troops[i];
      t.stateT += dt;
      t.phase += dt;

      // flee from the cursor
      const cx = t.x + t.w / 2;
      const nearX = Math.abs(mouse.x - cx) < 90;
      const nearY = mouse.y > innerHeight - 170;
      if (nearX && nearY && t.state !== "flee" && !t.transient) {
        t.state = "flee"; t.stateT = 0;
        t.dir = mouse.x > cx ? -1 : 1;
        if (Math.random() < 0.25) say(t, "RETREAT!", 900);
      }

      let v = 0;
      if (t.state === "walk") {
        v = t.speed;
        t.nextIdle -= dt;
        if (t.nextIdle <= 0) { t.state = "idle"; t.stateT = 0; }
      } else if (t.state === "idle") {
        if (t.stateT > 1.2 + Math.random()) {
          t.state = "walk"; t.nextIdle = 4 + Math.random() * 8;
          if (Math.random() < 0.4) t.dir *= -1;
        }
      } else if (t.state === "flee") {
        v = t.speed * 4;
        if (t.stateT > 0.8) { t.state = "walk"; t.nextIdle = 3 + Math.random() * 6; }
      } else if (t.state === "cry") {
        if (t.stateT > 0.9) t.state = "walk";
      }
      if (t.transient) v = t.speed;

      t.x += v * t.dir * dt;

      // bounce at edges (transients despawn)
      if (t.transient) {
        if (t.x < -160 || t.x > innerWidth + 160) { troops.splice(i, 1); continue; }
      } else {
        if (t.x < 4) { t.x = 4; t.dir = 1; }
        if (t.x > innerWidth - t.w - 4) { t.x = innerWidth - t.w - 4; t.dir = -1; }
      }

      // jump physics
      if (t.jumpV !== 0 || t.jumpY !== 0) {
        t.jumpV += 620 * dt;
        t.jumpY -= t.jumpV * dt;
        if (t.jumpY <= 0) { t.jumpY = 0; t.jumpV = 0; }
      }

      // draw
      const moving = v > 0;
      const frame = moving && Math.floor(t.phase * 7) % 2 === 0 ? "B" : "A";
      const img = frames[t.kind][frame];
      const bob = moving ? Math.sin(t.phase * 14) * 1.5 : 0;
      const y = groundY(t) - t.jumpY + bob;

      ctx.save();
      if (t.dir === -1) {
        ctx.translate(t.x + t.w, y);
        ctx.scale(-SCALE, SCALE);
      } else {
        ctx.translate(t.x, y);
        ctx.scale(SCALE, SCALE);
      }
      ctx.drawImage(img, 0, 0);
      ctx.restore();
    }

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
