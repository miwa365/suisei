/* ============================================================
   CometSky — 彗星・銀河・流れ星を描く決定論的レンダラー
   draw(t) は同じ t なら必ず同じ絵になる（動画の書き出し用）
   loop 秒で一周するので、ループ再生してもつなぎ目が目立たない
   ============================================================ */
(function (global) {
  "use strict";

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash01(n, seed) {
    let x = (n * 374761393 + seed * 668265263) | 0;
    x = (x ^ (x >>> 13)) * 1274126177 | 0;
    x = x ^ (x >>> 16);
    return ((x >>> 0) % 100000) / 100000;
  }
  function hexToRgb(hex) {
    const h = hex.replace("#", "");
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function mix(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
  function rgba(c, a) { return "rgba(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + "," + a.toFixed(3) + ")"; }
  function gauss(r) { let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  function makeSprite(color, size) {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grd.addColorStop(0, rgba(color, 1));
    grd.addColorStop(0.25, rgba(color, 0.55));
    grd.addColorStop(0.6, rgba(color, 0.12));
    grd.addColorStop(1, rgba(color, 0));
    g.fillStyle = grd;
    g.fillRect(0, 0, size, size);
    return c;
  }

  const DIPPER = [[40, 70], [130, 48], [215, 62], [300, 88], [320, 160], [450, 174], [465, 92]];
  const DIPPER_ORDER = [0, 1, 2, 3, 4, 5, 6, 3];

  function create(canvas, opts) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const S = Math.min(W, H) / 1080;          // 基準サイズ
    const L = opts.loop || 30;                 // ループ秒数
    const seed = opts.seed || 7;
    const mode = opts.mode || "video";
    const base = hexToRgb(opts.color || "#8FD3FF");
    const white = [255, 255, 255];
    const lilac = [200, 181, 255];
    const warm = [255, 236, 205];
    const ionCol = mix(base, white, 0.25);
    const dustCol = mix(warm, base, 0.35);
    const rnd = mulberry32(seed * 9973 + 17);

    const spriteBase = makeSprite(mix(base, white, 0.35), 64);
    const spriteDust = makeSprite(dustCol, 64);
    const spriteWhite = makeSprite(white, 64);

    /* ---------- 天の川（静止部分は先に描いておく） ---------- */
    const band = document.createElement("canvas");
    const PAD = 0.12;
    band.width = Math.round(W * (1 + PAD * 2));
    band.height = Math.round(H * (1 + PAD * 2));
    (function drawBand() {
      const g = band.getContext("2d");
      const BW = band.width, BH = band.height;
      const ax = -0.05 * BW, ay = (mode === "hero" ? 0.95 : 0.88) * BH;
      const bx = 1.05 * BW, by = (mode === "hero" ? 0.10 : 0.18) * BH;
      const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
      const nx = -dy / len, ny = dx / len;
      const width = (mode === "hero" ? 0.16 : 0.13) * Math.min(BW, BH) * (mode === "hero" ? 1.6 : 1.4);
      g.globalCompositeOperation = "lighter";
      // ぼんやりした星雲
      for (let i = 0; i < 70; i++) {
        const u = rnd(), off = gauss(rnd) * width * 0.45;
        const x = ax + dx * u + nx * off, y = ay + dy * u + ny * off;
        const r = (0.06 + rnd() * 0.16) * Math.min(BW, BH);
        const col = [base, base, lilac, [143, 211, 255], mix(base, [255, 170, 210], 0.5)][(rnd() * 5) | 0];
        const a = 0.04 + rnd() * 0.07;
        const grd = g.createRadialGradient(x, y, 0, x, y, r);
        grd.addColorStop(0, rgba(col, a));
        grd.addColorStop(1, rgba(col, 0));
        g.fillStyle = grd;
        g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      // 中心の明るい光の帯
      for (let i = 0; i < 140; i++) {
        const u = rnd(), off = gauss(rnd) * width * 0.16;
        const x = ax + dx * u + nx * off, y = ay + dy * u + ny * off;
        const r = (0.03 + rnd() * 0.07) * Math.min(BW, BH);
        const col = rnd() < 0.5 ? mix(base, white, 0.55) : mix(warm, white, 0.3);
        const grd = g.createRadialGradient(x, y, 0, x, y, r);
        grd.addColorStop(0, rgba(col, 0.05 + rnd() * 0.05));
        grd.addColorStop(1, rgba(col, 0));
        g.fillStyle = grd;
        g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      // 暗い塵の筋
      g.globalCompositeOperation = "source-over";
      for (let i = 0; i < 60; i++) {
        const u = rnd(), off = gauss(rnd) * width * 0.08;
        const x = ax + dx * u + nx * off, y = ay + dy * u + ny * off;
        const r = (0.012 + rnd() * 0.03) * Math.min(BW, BH);
        const grd = g.createRadialGradient(x, y, 0, x, y, r);
        grd.addColorStop(0, "rgba(2,3,10,0.28)");
        grd.addColorStop(1, "rgba(2,3,10,0)");
        g.fillStyle = grd;
        g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      // 細かい星の粒
      g.globalCompositeOperation = "lighter";
      const N = Math.round((mode === "hero" ? 5200 : 7000) * (BW * BH) / (1080 * 1920));
      for (let i = 0; i < N; i++) {
        const u = rnd(), off = gauss(rnd) * width * 0.38;
        const x = ax + dx * u + nx * off, y = ay + dy * u + ny * off;
        const r = (0.35 + rnd() * rnd() * 1.4) * S;
        const col = rnd() < 0.75 ? white : mix(base, white, 0.4);
        g.fillStyle = rgba(col, 0.25 + rnd() * 0.6);
        g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      }
    })();

    /* ---------- 瞬く星（3層） ---------- */
    const stars = [];
    const layerDef = [
      { n: 700, rMin: 0.4, rMax: 0.9, a: 0.6, sway: 6 },
      { n: 170, rMin: 0.7, rMax: 1.4, a: 0.8, sway: 14 },
      { n: 70, rMin: 1.3, rMax: 2.4, a: 1.0, sway: 26 }
    ];
    layerDef.forEach((Ld, li) => {
      const n = Math.round(Ld.n * (W * H) / (1080 * 1920));
      for (let i = 0; i < n; i++) {
        stars.push({
          x: rnd() * W, y: rnd() * H,
          r: (Ld.rMin + rnd() * (Ld.rMax - Ld.rMin)) * S,
          a: Ld.a * (0.5 + rnd() * 0.5),
          k: 1 + ((rnd() * 5) | 0),          // ループ内の瞬き回数（整数でループが閉じる）
          ph: rnd() * Math.PI * 2,
          layer: li, sway: Ld.sway,
          col: rnd() < 0.7 ? white : (rnd() < 0.5 ? mix(base, white, 0.3) : mix(lilac, white, 0.4)),
          glint: li === 2 && rnd() < 0.6
        });
      }
    });

    /* ---------- 流れ星（ループ内の決まった時刻） ---------- */
    const meteors = [];
    const meteorCount = mode === "hero" ? 3 : 7;
    for (let i = 0; i < meteorCount; i++) {
      const fromRight = rnd() < 0.6;
      meteors.push({
        t0: (L / meteorCount) * i + rnd() * (L / meteorCount) * 0.6 + 0.4,
        x: fromRight ? W * (0.45 + rnd() * 0.6) : W * (-0.05 + rnd() * 0.5),
        y: H * (0.02 + rnd() * (mode === "hero" ? 0.4 : 0.45)),
        ang: (fromRight ? 152 : 28) * Math.PI / 180 + (rnd() - 0.5) * 0.25,
        dur: 0.7 + rnd() * 0.5,
        speed: (900 + rnd() * 700) * S,
        len: (220 + rnd() * 180) * S,
        w: (1.2 + rnd() * 1.4) * S
      });
    }

    /* ---------- 彗星の軌道 ---------- */
    const P0 = mode === "hero" ? [1.05 * W, 0.02 * H] : [1.02 * W, 0.12 * H];
    const P1 = mode === "hero" ? [0.62 * W, 0.10 * H] : [0.62 * W, 0.16 * H];
    const tall = H > W;   // スマホの縦長ヒーローでは、タイトルより上を通す
    const P2 = mode === "hero" ? (tall ? [-0.06 * W, 0.27 * H] : [0.05 * W, 0.40 * H]) : [0.06 * W, 0.46 * H];
    // ループのつなぎ目では彗星を消す（フェードイン／アウト）
    // 塵の放出はループ終盤で先に止める（ループ開始時に尾の残骸が出ないように）
    function emitEnvelope(time) {
      const u = (((time % L) + L) % L) / L;
      const LIFE_U = (mode === "hero" ? 4.2 : 6.5) / L;
      const e = Math.max(0, Math.min(1, u / 0.09, (1 - LIFE_U - 0.01 - u) / 0.1));
      return e * e * (3 - 2 * e);
    }
    function envelope(time) {
      const u = (((time % L) + L) % L) / L;
      const e = Math.min(1, u / 0.09, (1 - u) / 0.09);
      return Math.max(0, e) * Math.max(0, e) * (3 - 2 * Math.max(0, e));
    }
    function cometPos(time) {
      const u = (((time % L) + L) % L) / L;
      const v = 1 - u;
      return [
        v * v * P0[0] + 2 * v * u * P1[0] + u * u * P2[0],
        v * v * P0[1] + 2 * v * u * P1[1] + u * u * P2[1]
      ];
    }
    function cometDir(time) {
      const a = cometPos(time - 0.05), b = cometPos(time + 0.05);
      const dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1;
      return [dx / m, dy / m];
    }
    const coma = (mode === "hero" ? 70 : 95) * S;

    function drawComet(t) {
      const N = cometPos(t);
      const d = cometDir(t);
      const back = [-d[0], -d[1]];
      const perp = [-back[1], back[0]];
      const env = envelope(t);
      ctx.globalCompositeOperation = "lighter";

      // ダストテイル（曲がった太い尾：粒子）
      const DT = 1 / 70, LIFE = mode === "hero" ? 4.2 : 6.5;
      const K = Math.round(LIFE / DT);
      const nowIdx = Math.floor(t / DT);
      for (let k = 0; k < K; k++) {
        const n = nowIdx - k;
        const b = n * DT;
        const age = t - b;
        if (age < 0 || age > LIFE) continue;
        const src = cometPos(b);
        const sd = cometDir(b);
        const sb = [-sd[0], -sd[1]], sp = [-sb[1], sb[0]];
        const r1 = hash01(n, seed), r2 = hash01(n + 7919, seed), r3 = hash01(n + 104729, seed);
        const spread = (r1 - 0.5) * 0.9;
        const speed = (60 + r2 * 110) * S;
        const curve = (40 + r3 * 40) * S;  // 外側へ押し出される量（尾が曲がる）
        const x = src[0] + sb[0] * speed * age + sp[0] * (spread * speed * age * 0.35 + curve * age * age * 0.25);
        const y = src[1] + sb[1] * speed * age + sp[1] * (spread * speed * age * 0.35 + curve * age * age * 0.25);
        const life = age / LIFE;
        const alpha = (1 - life) * (1 - life) * (0.24 + r2 * 0.28) * emitEnvelope(b);
        const size = (12 + life * 80 + r3 * 22) * S;
        ctx.globalAlpha = alpha;
        ctx.drawImage(r1 < 0.55 ? spriteDust : spriteBase, x - size / 2, y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;

      // イオンテイル（まっすぐ伸びる青白い尾）
      const ionLen = (mode === "hero" ? 760 : 980) * S;
      for (let i = 0; i < 18; i++) {
        const r = hash01(i * 31 + 5, seed);
        const wob = Math.sin((t / L) * Math.PI * 2 * (2 + (i % 3)) + i) * 0.018;
        const ang = (r - 0.5) * 0.14 + wob;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const dir = [back[0] * ca - back[1] * sa, back[0] * sa + back[1] * ca];
        const pp = [-dir[1], dir[0]];
        const len = ionLen * (0.6 + r * 0.45);
        const w0 = (1.5 + r * 4) * S, w1 = (14 + r * 46) * S;
        const tip = [N[0] + dir[0] * len, N[1] + dir[1] * len];
        const grd = ctx.createLinearGradient(N[0], N[1], tip[0], tip[1]);
        grd.addColorStop(0, rgba(mix(ionCol, white, 0.5), 0.16 * env));
        grd.addColorStop(0.3, rgba(ionCol, 0.07 * env));
        grd.addColorStop(1, rgba(ionCol, 0));
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.moveTo(N[0] + pp[0] * w0, N[1] + pp[1] * w0);
        ctx.lineTo(tip[0] + pp[0] * w1, tip[1] + pp[1] * w1);
        ctx.lineTo(tip[0] - pp[0] * w1, tip[1] - pp[1] * w1);
        ctx.lineTo(N[0] - pp[0] * w0, N[1] - pp[1] * w0);
        ctx.closePath();
        ctx.fill();
      }
      // 尾に沿ったやわらかい光
      for (let i = 0; i < 26; i++) {
        const f = i / 26;
        const px = N[0] + back[0] * ionLen * 0.7 * f, py = N[1] + back[1] * ionLen * 0.7 * f;
        const sz = (60 + f * 220) * S;
        ctx.globalAlpha = 0.10 * (1 - f) * env;
        ctx.drawImage(spriteBase, px - sz / 2, py - sz / 2, sz, sz);
      }
      ctx.globalAlpha = 1;
      // 尾の中心の明るい筋
      const coreTip = [N[0] + back[0] * ionLen * 0.4, N[1] + back[1] * ionLen * 0.4];
      const cg = ctx.createLinearGradient(N[0], N[1], coreTip[0], coreTip[1]);
      cg.addColorStop(0, rgba(white, 0.35 * env));
      cg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.strokeStyle = cg;
      ctx.lineWidth = 2.2 * S;
      ctx.beginPath(); ctx.moveTo(N[0], N[1]); ctx.lineTo(coreTip[0], coreTip[1]); ctx.stroke();

      // コマ（頭部のもや）と核
      const cgr = ctx.createRadialGradient(N[0], N[1], 0, N[0], N[1], coma);
      cgr.addColorStop(0, rgba(white, 0.95 * env));
      cgr.addColorStop(0.07, rgba(mix(base, white, 0.6), 0.7 * env));
      cgr.addColorStop(0.3, rgba(base, 0.2 * env));
      cgr.addColorStop(1, rgba(base, 0));
      ctx.fillStyle = cgr;
      ctx.beginPath(); ctx.arc(N[0], N[1], coma, 0, Math.PI * 2); ctx.fill();

      // 核の十字のきらめき
      const fl = (26 + 6 * Math.sin((t / L) * Math.PI * 2 * 6)) * S;
      ctx.strokeStyle = rgba(white, 0.7 * env);
      ctx.lineWidth = 1.2 * S;
      ctx.beginPath();
      ctx.moveTo(N[0] - fl, N[1]); ctx.lineTo(N[0] + fl, N[1]);
      ctx.moveTo(N[0], N[1] - fl); ctx.lineTo(N[0], N[1] + fl);
      ctx.stroke();
      ctx.fillStyle = rgba(white, env);
      ctx.beginPath(); ctx.arc(N[0], N[1], 3.6 * S, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = "source-over";
    }

    function drawMeteors(t) {
      ctx.globalCompositeOperation = "lighter";
      meteors.forEach(m => {
        let dt = t - m.t0;
        if (dt < 0) dt += L;
        if (dt > m.dur) return;
        const p = dt / m.dur;
        const fade = p < 0.2 ? p / 0.2 : (1 - p) / 0.8;
        const hx = m.x + Math.cos(m.ang) * m.speed * dt;
        const hy = m.y + Math.sin(m.ang) * m.speed * dt;
        const tx = hx - Math.cos(m.ang) * m.len, ty = hy - Math.sin(m.ang) * m.len;
        const g = ctx.createLinearGradient(hx, hy, tx, ty);
        g.addColorStop(0, rgba(white, 0.95 * fade));
        g.addColorStop(0.2, rgba(mix(base, white, 0.5), 0.5 * fade));
        g.addColorStop(1, rgba(base, 0));
        ctx.strokeStyle = g;
        ctx.lineWidth = m.w;
        ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.stroke();
        const s = 22 * S;
        ctx.globalAlpha = fade;
        ctx.drawImage(spriteWhite, hx - s / 2, hy - s / 2, s, s);
        ctx.globalAlpha = 1;
      });
      ctx.globalCompositeOperation = "source-over";
    }

    function drawStars(t) {
      const ph = (t / L) * Math.PI * 2;
      ctx.globalCompositeOperation = "lighter";
      for (const s of stars) {
        const tw = 0.55 + 0.45 * Math.sin(ph * s.k + s.ph);
        const x = s.x + Math.sin(ph + s.layer) * s.sway * S;
        const y = s.y + Math.cos(ph * 1 + s.layer) * s.sway * 0.5 * S;
        const a = s.a * tw;
        ctx.fillStyle = rgba(s.col, a);
        ctx.beginPath(); ctx.arc(x, y, s.r, 0, Math.PI * 2); ctx.fill();
        if (s.glint && tw > 0.75) {
          const g = (tw - 0.75) / 0.25;
          const len = s.r * 7 * g;
          ctx.strokeStyle = rgba(s.col, 0.75 * g);
          ctx.lineWidth = 0.8 * S;
          ctx.beginPath();
          ctx.moveTo(x - len, y); ctx.lineTo(x + len, y);
          ctx.moveTo(x, y - len); ctx.lineTo(x, y + len);
          ctx.stroke();
          const hs = s.r * 10;
          ctx.globalAlpha = 0.5 * g;
          ctx.drawImage(spriteBase, x - hs, y - hs, hs * 2, hs * 2);
          ctx.globalAlpha = 1;
        }
      }
      ctx.globalCompositeOperation = "source-over";
    }

    function drawConstellation(t) {
      if (opts.memberIndex === undefined || opts.memberIndex < 0) return;
      const sc = 0.88 * W / 520;
      const ox = W / 2 - 252.5 * sc, oy = H * 0.085;
      const pts = DIPPER.map(p => [ox + p[0] * sc, oy + p[1] * sc]);
      ctx.strokeStyle = "rgba(220,235,255,0.22)";
      ctx.lineWidth = 1.2 * S;
      ctx.setLineDash([3 * S, 6 * S]);
      ctx.beginPath();
      DIPPER_ORDER.forEach((i, k) => { k ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]); });
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalCompositeOperation = "lighter";
      const pulse = 0.75 + 0.25 * Math.sin((t / L) * Math.PI * 2 * 5);
      pts.forEach((p, i) => {
        if (i === opts.memberIndex) {
          const hr = 70 * S * pulse;
          const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], hr);
          g.addColorStop(0, "rgba(255,255,255,0.95)");
          g.addColorStop(0.15, rgba(base, 0.7));
          g.addColorStop(1, rgba(base, 0));
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(p[0], p[1], hr, 0, Math.PI * 2); ctx.fill();
          const fl = 34 * S * pulse;
          ctx.strokeStyle = "rgba(255,255,255,0.8)";
          ctx.lineWidth = 1.3 * S;
          ctx.beginPath();
          ctx.moveTo(p[0] - fl, p[1]); ctx.lineTo(p[0] + fl, p[1]);
          ctx.moveTo(p[0], p[1] - fl); ctx.lineTo(p[0], p[1] + fl);
          ctx.stroke();
          ctx.fillStyle = "#fff";
          ctx.beginPath(); ctx.arc(p[0], p[1], 4.5 * S, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = "rgba(255,255,255,0.7)";
          ctx.beginPath(); ctx.arc(p[0], p[1], 3 * S, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.globalCompositeOperation = "source-over";
    }

    function draw(t) {
      // 空のグラデーション
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#02030a");
      bg.addColorStop(0.45, rgba(mix([5, 8, 22], base, 0.16), 1));
      bg.addColorStop(1, "#03040c");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const glow = ctx.createRadialGradient(W * 0.75, H * 0.3, 0, W * 0.75, H * 0.3, Math.max(W, H) * 0.7);
      glow.addColorStop(0, rgba(base, 0.16));
      glow.addColorStop(1, rgba(base, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // 天の川（ゆっくり揺れる）
      const ph = (t / L) * Math.PI * 2;
      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.rotate(Math.sin(ph) * 0.02);
      ctx.translate(Math.cos(ph) * 10 * S, 0);
      ctx.globalCompositeOperation = "lighter";
      ctx.drawImage(band, -band.width / 2, -band.height / 2);
      ctx.restore();
      ctx.globalCompositeOperation = "source-over";

      drawStars(t);
      drawConstellation(t);
      drawMeteors(t);
      if (opts.comet !== false) drawComet(t);

      // 中央を少し落ち着かせる（文字を載せやすく）
      if (mode === "video") {
        const c = ctx.createRadialGradient(W / 2, H * 0.52, 0, W / 2, H * 0.52, W * 0.75);
        c.addColorStop(0, "rgba(0,0,0,0.22)");
        c.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = c;
        ctx.fillRect(0, 0, W, H);
      }
      // 周辺減光
      const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
      v.addColorStop(0, "rgba(0,0,0,0)");
      v.addColorStop(1, mode === "hero" ? "rgba(4,6,14,0.9)" : "rgba(0,0,0,0.55)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, W, H);
    }

    return { draw: draw, loop: L };
  }

  global.CometSky = { create: create };
})(window);
