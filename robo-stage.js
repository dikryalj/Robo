(function () {
  "use strict";

  const canvas = document.getElementById("robo-canvas");
  const interactBtn = document.getElementById("robo-interact-btn");
  const statusLabel = document.getElementById("robo-status-label");
  if (!canvas || !interactBtn) return;

  const ctx = canvas.getContext("2d");
  const INK = "#1f1d33";
  const FONT = '"Plus Jakarta Sans", system-ui, sans-serif';
  const LW = 260;
  const LH = 220;

  function hex(h) {
    const clean = h.replace("#", "");
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16)
    ];
  }

  function mix(a, b, t) {
    const A = hex(a);
    const B = hex(b);
    return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
  }

  const darken = (c, t) => mix(c, "#000000", t);

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, Math.max(0, w), Math.max(0, h), r);
  }

  function poly(pts, fill, stroke = true, lw = 5) {
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.lineWidth = lw;
      ctx.strokeStyle = INK;
      ctx.lineJoin = "round";
      ctx.stroke();
    }
  }

  function toon(x, y, w, h, r, fill, o = {}) {
    const lw = o.lw ?? 5;
    if (o.shadow !== false) {
      ctx.save();
      ctx.fillStyle = "rgba(31,29,51,.16)";
      rr(x + 6, y + 10, w, h, r);
      ctx.fill();
      ctx.restore();
    }
    ctx.save();
    rr(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = darken(fill, 0.14);
    ctx.fillRect(x, y + h * 0.74, w, h * 0.3);
    ctx.fillStyle = "rgba(255,255,255,.38)";
    rr(x + 7, y + 7, Math.min(7, w / 4), Math.max(0, h - 14), 4);
    ctx.fill();
    ctx.restore();
    rr(x, y, w, h, r);
    ctx.lineWidth = lw;
    ctx.strokeStyle = INK;
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  function text(s, x, y, size, o = {}) {
    ctx.save();
    ctx.font = `${o.w || 800} ${size}px ${FONT}`;
    ctx.textAlign = o.align || "center";
    ctx.textBaseline = "middle";
    ctx.globalAlpha *= o.alpha ?? 1;
    if (o.stroke) {
      ctx.lineWidth = o.sw || 5;
      ctx.lineJoin = "round";
      ctx.strokeStyle = o.stroke;
      ctx.strokeText(s, x, y);
    }
    ctx.fillStyle = o.color || INK;
    ctx.fillText(s, x, y);
    ctx.restore();
  }

  function drawHandProp(prop, acc) {
    if (prop === "laptop") {
      ctx.translate(0, 40);
      ctx.rotate(0.6);
      toon(-6, -6, 44, 30, 5, "#2b2f55", { shadow: false, lw: 3 });
      ctx.fillStyle = acc;
      ctx.fillRect(2, 0, 28, 4);
      ctx.fillRect(2, 9, 18, 4);
    } else if (prop === "coffee") {
      ctx.translate(4, 38);
      toon(-12, -14, 24, 30, 5, "#ffffff", { shadow: false, lw: 3.5 });
      toon(-14, -18, 28, 7, 3, "#8b5a2b", { shadow: false, lw: 3 });
      toon(-12, -4, 24, 10, 2, "#f59e0b", { shadow: false, lw: 2.5 });
    } else if (prop === "fish") {
      ctx.translate(14, 42);
      ctx.rotate(0.3);
      poly([[-18, 0], [-28, -10], [-28, 10]], "#38bdf8", true, 3);
      toon(-20, -10, 34, 20, 10, "#38bdf8", { shadow: false, lw: 3 });
    }
  }

  function robot(x, y, s, t, o = {}) {
    const ph = o.ph || 0;
    const bob = o.noBob ? 0 : Math.sin(t * 4 + ph) * 2;
    const body = o.body || "#5b8cff";
    const acc = o.acc || "#38e1ff";
    const facing = o.facing || "front";
    const isSide = facing === "right" || facing === "left";
    const dir = facing === "left" ? -1 : 1;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s * dir, s);

    if (o.shadow !== false) {
      ctx.fillStyle = "rgba(31,29,51,.18)";
      ctx.beginPath();
      ctx.ellipse(0, 2, isSide ? 42 : 54, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.translate(0, bob + (o.jump || 0));

    const runSwing = o.run ? Math.sin(t * 14) * 14 : 0;
    if (isSide) {
      toon(-12 - runSwing, -14, 30, 16, 8, darken("#3a3f66", 0.18), { shadow: false, lw: 4 });
      toon(-12 + runSwing, -14, 30, 16, 8, "#3a3f66", { shadow: false, lw: 4 });
    } else {
      toon(-35, -14 + runSwing * 0.35, 30, 16, 8, "#3a3f66", { shadow: false, lw: 4 });
      toon(5, -14 - runSwing * 0.35, 30, 16, 8, "#3a3f66", { shadow: false, lw: 4 });
    }

    const wv = o.wave ? Math.sin(t * 9) * 0.45 : 0;
    const petAnim = o.pet ? Math.sin(t * 10) * 0.28 : 0;

    if (isSide) {
      ctx.save();
      ctx.translate(6, -60);
      ctx.rotate(-0.35 - (o.armL || 0) - runSwing * 0.04);
      toon(-8, 0, 16, 44, 8, darken(body, 0.15), { shadow: false, lw: 4 });
      ctx.restore();
    } else {
      ctx.save();
      ctx.translate(-34, -60);
      ctx.rotate(0.45 + (o.armL || 0));
      toon(-8, 0, 16, 44, 8, body, { shadow: false, lw: 4 });
      ctx.restore();
    }

    const twBody = isSide ? 50 : 64;
    toon(-twBody / 2, -72, twBody, 62, 20, body, { shadow: false });

    ctx.fillStyle = "#fff";
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.arc(isSide ? 16 : 0, -42, isSide ? 6 : 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 3;
    ctx.strokeStyle = INK;
    ctx.stroke();

    ctx.save();
    ctx.translate(isSide ? 0 : 34, -60);
    ctx.rotate((isSide ? -0.15 : -0.45) - (o.armR || 0) + wv + petAnim + (isSide ? runSwing * 0.04 : 0));
    toon(-8, 0, 16, 44, 8, body, { shadow: false, lw: 4 });
    if (o.prop && o.prop !== "none") drawHandProp(o.prop, acc);
    ctx.restore();

    const aw = Math.sin(t * 5 + ph) * 5;
    ctx.lineWidth = 5;
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.moveTo(0, -160);
    ctx.lineTo(aw, -186);
    ctx.stroke();
    ctx.fillStyle = o.ant || "#ff6b6b";
    ctx.beginPath();
    ctx.arc(aw, -190, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.stroke();

    const hw = isSide ? 76 : 96;
    toon(-hw / 2, -162, hw, 86, 28, o.head || "#f4f6ff", { shadow: false });

    const vw = isSide ? 52 : 74;
    const vx = isSide ? -12 : -37;
    toon(vx, -148, vw, 50, 18, "#232748", { shadow: false, lw: 3 });

    const mood = o.mood || "normal";
    const bl = Math.sin(t * 1.7 + ph) > 0.97 ? 0.15 : 1;
    ctx.strokeStyle = acc;
    ctx.fillStyle = acc;
    ctx.lineWidth = 4.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.save();
    if (isSide) ctx.translate(14, 0);
    const eyeXs = isSide ? [-10, 13] : [-16, 16];

    if (mood === "happy") {
      for (const ex of eyeXs) {
        ctx.beginPath();
        ctx.arc(ex, -118, 7.5, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, -114, 7.5, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else if (mood === "wink") {
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(eyeXs[0] - 5, -127);
      ctx.lineTo(eyeXs[0] + 4, -122);
      ctx.lineTo(eyeXs[0] - 5, -117);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(eyeXs[1], -122, 6.5, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, -113, 7.5, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
      ctx.fillStyle = "#ff6b6b";
      ctx.beginPath();
      ctx.arc(2, -107, 4, 0, Math.PI);
      ctx.fill();
    } else if (mood === "love") {
      const sc = 1 + Math.sin(t * 8 + ph) * 0.1;
      ctx.fillStyle = "#ff6b6b";
      for (const ex of eyeXs) {
        ctx.save();
        ctx.translate(ex, -122);
        ctx.scale(sc, sc);
        ctx.beginPath();
        ctx.moveTo(0, 7);
        ctx.bezierCurveTo(-10, -1, -10, -9, -4.5, -9);
        ctx.bezierCurveTo(-1.5, -9, 0, -6, 0, -4.5);
        ctx.bezierCurveTo(0, -6, 1.5, -9, 4.5, -9);
        ctx.bezierCurveTo(10, -9, 10, -1, 0, 7);
        ctx.fill();
        ctx.restore();
      }
      ctx.strokeStyle = acc;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, -113, 7.5, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else if (mood === "excited") {
      const sc = 1 + Math.sin(t * 10 + ph) * 0.12;
      ctx.fillStyle = "#ffc83d";
      for (const ex of eyeXs) {
        ctx.save();
        ctx.translate(ex, -123);
        ctx.scale(sc, sc);
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const r = i % 2 ? 3.2 : 9.5;
          const a = (i * Math.PI) / 4;
          i ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = acc;
      ctx.beginPath();
      ctx.arc(0, -113, 9, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
    } else if (mood === "sleepy") {
      for (const ex of eyeXs) {
        ctx.beginPath();
        ctx.arc(ex, -124, 7, 0.1 * Math.PI, 0.9 * Math.PI);
        ctx.stroke();
      }
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.ellipse(0, -108, 4, 5.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      const zy = (t * 12) % 14;
      ctx.font = `800 10px ${FONT}`;
      ctx.fillStyle = acc;
      ctx.globalAlpha = 1 - zy / 14;
      ctx.fillText("z", 18, -130 - zy);
      ctx.globalAlpha = 1;
    } else {
      for (const ex of eyeXs) {
        ctx.beginPath();
        ctx.ellipse(ex, -122, 6.5, 8 * bl, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, -112, 6, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  function drawCat(x, y, s, t, o = {}) {
    const mood = o.mood || "happy";
    const facing = o.facing || "front";
    const isSide = facing === "right" || facing === "left";
    const dir = facing === "left" ? -1 : 1;
    const bounce = mood === "run" ? Math.abs(Math.sin(t * 14)) * -12 : Math.sin(t * 5) * 2;
    const col = o.color || "#ff9f43";
    const stripe = darken(col, 0.24);

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s * dir, s);

    ctx.fillStyle = "rgba(31,29,51,.18)";
    ctx.beginPath();
    ctx.ellipse(0, 2, isSide ? 42 : 34, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(0, bounce);

    ctx.save();
    ctx.translate(isSide ? -26 : -20, -22);
    ctx.rotate(Math.sin(t * 6) * 0.35);
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(isSide ? -26 : -14, -22, isSide ? -18 : -6, -46);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.strokeStyle = col;
    ctx.stroke();
    ctx.restore();

    if (mood === "run" || isSide) {
      const legSwing = mood === "run" ? Math.sin(t * 16) * 0.65 : 0;
      ctx.save();
      ctx.translate(-16, -16);
      ctx.rotate(legSwing);
      toon(-6, 0, 12, 20, 6, col, { shadow: false, lw: 3.5 });
      ctx.restore();
      ctx.save();
      ctx.translate(16, -16);
      ctx.rotate(-legSwing);
      toon(-6, 0, 12, 20, 6, col, { shadow: false, lw: 3.5 });
      ctx.restore();
    }

    const bw = isSide ? 56 : 44;
    toon(-bw / 2, -42, bw, 36, 17, col, { shadow: false, lw: 4.5 });

    ctx.fillStyle = "#fff3d6";
    ctx.beginPath();
    ctx.ellipse(isSide ? 12 : 0, -20, isSide ? 10 : 13, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    if (mood !== "run" && !isSide) {
      toon(-14, -14, 12, 14, 6, "#fff3d6", { shadow: false, lw: 3.5 });
      toon(2, -14, 12, 14, 6, "#fff3d6", { shadow: false, lw: 3.5 });
    }

    const headX = isSide ? 16 : 0;
    ctx.save();
    ctx.translate(headX, -56);

    if (isSide) {
      poly([[-14, -12], [-8, -34], [6, -18]], darken(col, 0.1), true, 4);
      poly([[-4, -12], [2, -34], [14, -18]], col, true, 4);
    } else {
      poly([[-24, -12], [-20, -34], [-4, -18]], col, true, 4);
      poly([[24, -12], [20, -34], [4, -18]], col, true, 4);
      poly([[-20, -14], [-18, -27], [-8, -17]], "#fda4af", false);
      poly([[20, -14], [18, -27], [8, -17]], "#fda4af", false);
    }

    const hw = isSide ? 48 : 56;
    toon(-hw / 2, -22, hw, 44, 21, col, { shadow: false, lw: 4.5 });

    const fx = isSide ? 10 : 0;
    ctx.fillStyle = stripe;
    rr(fx - 3, -20, 6, 9, 3);
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.fillStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";

    if (mood === "sleep") {
      if (!isSide) {
        ctx.beginPath();
        ctx.arc(-11, 0, 5, 0.1 * Math.PI, 0.9 * Math.PI);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(fx + 6, 0, 5, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
      const zy = (t * 14) % 16;
      text("zZ", fx + 18, -18 - zy, 14, { color: "#38e1ff", alpha: 1 - zy / 16 });
    } else {
      if (!isSide) {
        ctx.beginPath();
        ctx.arc(-11, 1, 5.5, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(fx + 6, 1, 5.5, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.fillStyle = "#fb7185";
      ctx.beginPath();
      ctx.arc(fx + (isSide ? 12 : 0), 5, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(fx + (isSide ? 9 : 0), 8, 3.5, 0, Math.PI);
      ctx.stroke();
    }

    ctx.restore();
    ctx.restore();
  }

  function speechBubble(x, y, label) {
    ctx.save();
    ctx.font = `800 16px ${FONT}`;
    const w = ctx.measureText(label).width + 24;
    const h = 30;
    toon(x - w / 2, y - h / 2, w, h, 12, "#ffffff", { shadow: false, lw: 3 });
    text(label, x, y + 1, 15, { color: INK });
    ctx.restore();
  }

  const SCENES = [
    { id: "sapa", label: "Robo menyapa: Halo!" },
    { id: "meng", label: "Robo bermain dengan Meng Oren" },
    { id: "ngopi", label: "Robo ngopi sambil cek repo" },
    { id: "santai", label: "Robo dan Meng Oren istirahat" }
  ];

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let playing = !reduced;
  let sceneIndex = 0;
  let sceneTimer = 0;
  let simTime = 0;
  let lastTs = null;
  let rafId = null;

  function updateControls() {
    if (statusLabel) {
      statusLabel.textContent = SCENES[sceneIndex].label;
    }
  }

  function render() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = LW * dpr;
    const targetH = LH * dpr;
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, LW, LH);

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    ctx.fillStyle = isDark ? "#232036" : "#F1EDE4";
    ctx.fillRect(0, 0, LW, LH);

    const t = simTime;
    const scene = SCENES[sceneIndex].id;

    if (scene === "sapa") {
      const jump = Math.abs(Math.sin(t * 3.2)) * -10;
      robot(96, 198, 0.76, t, {
        mood: Math.floor(t) % 3 === 2 ? "wink" : "happy",
        wave: true,
        armR: 2.35,
        jump
      });
      drawCat(196, 198, 0.74, t, { mood: "happy", facing: "left" });
      speechBubble(188, 36, "Halo!");
    } else if (scene === "meng") {
      const catX = 182 + Math.sin(t * 2.2) * 16;
      const catFace = Math.cos(t * 2.2) >= 0 ? "right" : "left";
      robot(86, 198, 0.75, t, {
        mood: "love",
        facing: "right",
        pet: true,
        armR: 1.05,
        prop: "fish"
      });
      drawCat(catX, 198, 0.76, t, { mood: "run", facing: catFace });
      speechBubble(184, 36, "Main yuk!");
    } else if (scene === "ngopi") {
      robot(98, 198, 0.76, t, {
        mood: "excited",
        prop: "coffee",
        body: "#3b82f6",
        ant: "#ffc83d"
      });
      drawCat(196, 198, 0.74, t, { mood: "happy", facing: "front" });
      speechBubble(182, 36, "Cek repo!");
    } else {
      robot(94, 198, 0.75, t, {
        mood: "sleepy",
        body: "#8b5cf6",
        ant: "#ffc83d"
      });
      drawCat(194, 198, 0.74, t, { mood: "sleep", facing: "front" });
      speechBubble(184, 36, "Istirahat");
    }
  }

  function tick(ts) {
    if (lastTs === null) lastTs = ts;
    const dt = Math.min((ts - lastTs) / 1000, 0.05);
    lastTs = ts;

    if (playing) {
      simTime += dt;
      sceneTimer += dt;
      if (sceneTimer >= 4.2) {
        sceneTimer = 0;
        sceneIndex = (sceneIndex + 1) % SCENES.length;
        updateControls();
      }
    }
    render();
    rafId = window.requestAnimationFrame(tick);
  }

  interactBtn.addEventListener("click", () => {
    sceneIndex = (sceneIndex + 1) % SCENES.length;
    sceneTimer = 0;
    simTime += 0.35;
    updateControls();
    render();
  });

  const observer = new MutationObserver(() => render());
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  updateControls();
  render();
  rafId = window.requestAnimationFrame(tick);
})();
