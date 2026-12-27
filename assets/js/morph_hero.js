/* ============================================================================
   BHARATVANSH EXPORTS — Scroll-Driven Hero Morph Engine
   Stage 1 (0.00 → 0.16): Solid single-color luxury opening screen showing ONLY
                          "BHARATVANSH EXPORTS" + "AUTHORISED GST EXPORTER" +
                          "FOUNDER & CEO — ASHISH KUMAR MAURYA"
   Stage 2 (0.16 → 0.48): The giant typography breaks into luminous champagne-gold
                          & emerald dots that swirl outward in 3D space.
   Stage 3 (0.48 → 0.72): Those exact dots assemble smoothly into a spinning
                          3D dotted Earth Globe highlighting India ↔ Europe.
   Stage 4 (0.72 → 1.00): Glowing geodesic routes erupt from India to Europe &
                          Dubai with animated CARGO SHIP (wake trail) and
                          AIR FREIGHTER JET (glowing contrail) flying/sailing.
   Zero external dependencies • 60fps DPR-aware Canvas • Touch & Mobile friendly
   ============================================================================ */

export const TRADE_ROUTES = [
  {
    id: "rotterdam",
    name: "Netherlands (Rotterdam)",
    port: "Port of Rotterdam",
    code: "NL-RTM",
    lat: 51.9244,
    lon: 4.4777,
    transit: "19–24 Days (Reefer)",
    air: "1–2 Days Air Freight",
    focus: "Red Onions, Green Chillies, Pomegranates",
    mode: "Sea FCL & Air",
    kind: "ship"
  },
  {
    id: "hamburg",
    name: "Germany (Hamburg)",
    port: "Port of Hamburg",
    code: "DE-HAM",
    lat: 53.5511,
    lon: 9.9937,
    transit: "22–26 Days (Reefer)",
    air: "1–2 Days Air Freight",
    focus: "Basmati Rice, Turmeric, Dried Chillies",
    mode: "Sea FCL",
    kind: "ship"
  },
  {
    id: "antwerp",
    name: "Belgium (Antwerp)",
    port: "Port of Antwerp-Bruges",
    code: "BE-ANR",
    lat: 51.2194,
    lon: 4.4025,
    transit: "20–25 Days (Reefer)",
    air: "1–2 Days Air Freight",
    focus: "Red Onions, Fresh Garlic & Ginger",
    mode: "Sea FCL",
    kind: "ship"
  },
  {
    id: "london",
    name: "United Kingdom (Felixstowe)",
    port: "Felixstowe / London LHR",
    code: "GB-FXT",
    lat: 51.9617,
    lon: 1.3513,
    transit: "20–24 Days (Reefer)",
    air: "1–2 Days (LHR)",
    focus: "Green Chillies, Onions, 1121 Basmati",
    mode: "Sea FCL & Air",
    kind: "plane"
  },
  {
    id: "genoa",
    name: "Italy (Genoa)",
    port: "Port of Genoa",
    code: "IT-GOA",
    lat: 44.4056,
    lon: 8.9463,
    transit: "16–20 Days (Reefer)",
    air: "1–2 Days Air Freight",
    focus: "Spices, Turmeric, Red Onions",
    mode: "Sea FCL",
    kind: "ship"
  },
  {
    id: "dubai",
    name: "UAE (Jebel Ali, Dubai)",
    port: "Jebel Ali Port",
    code: "AE-JEA",
    lat: 24.9857,
    lon: 55.0273,
    transit: "3–5 Days Direct",
    air: "Same / Next Day",
    focus: "Nasik Red Onions, Green Chillies, Garlic",
    mode: "Express Sea",
    kind: "plane"
  }
];

const INDIA_SEA = { lat: 18.95, lon: 72.95 }; // JNPT Nhava Sheva
const INDIA_AIR = { lat: 28.56, lon: 77.10 }; // New Delhi / Mumbai Air Hub

// Simplified continent polygons [lon, lat] used to detect land dots on the 3D globe
const LAND_POLYGONS = [
  // Europe (highlighted)
  { pts: [[-9.5,37],[-9,43],[-2,43.5],[-4.5,48],[2,51],[8.5,54],[10,57.5],[12,56],[14,54],[18,54.5],[21,57],[28,60],[30,66],[26,70],[18,69],[11,64],[5,60],[5,58],[10.5,59],[18,59],[25,58],[28,53],[34,49],[39,47],[41,42],[30,41],[26,40],[23,37],[20,39],[18,41],[14,45],[12,44],[16,40],[13,41],[8,44],[3,42],[0,39],[-5.5,36]], hi: true },
  // UK & Ireland (highlighted)
  { pts: [[-5.5,50.1],[1.8,51.2],[1.2,52.8],[-1.5,55],[-2,57.8],[-5.5,58.4],[-4.8,55],[-3,53],[-4.8,51.6]], hi: true },
  { pts: [[-10,51.6],[-6.2,52.2],[-5.8,55],[-8.8,55],[-10,53.5]], hi: true },
  // Arabian Peninsula (highlighted)
  { pts: [[35,29],[36,36],[43,38],[49,30],[56,26],[59,22.5],[53,16],[44,12.8],[39,20],[35,28]], hi: true },
  // Eurasia & India (highlighted)
  { pts: [[28,41],[41,42],[49,38],[54,44],[58,50],[66,54],[78,56],[98,55],[118,54],[134,48],[141,54],[144,44],[135,34],[128,36],[122,40],[121,31],[120,22],[110,20],[105,10],[100,13],[103,1.5],[98,8],[95,16],[90,22],[87,20],[80,10],[77.2,8.1],[72.8,19],[69,22],[66,25],[58,25],[52,27],[48,30],[42,37],[35,36]], hi: true },
  // Africa
  { pts: [[-17,14.8],[-13,10],[-8,5],[2,6],[9,4],[12,-6],[15,-18],[18,-34],[26,-33],[33,-26],[40,-15],[41,-4],[49,11],[43,12],[39,20],[34,30],[25,31.5],[15,32],[10,37],[2,36],[-5.5,35.8],[-9.5,31],[-14,26]], hi: false },
  // Australia
  { pts: [[114,-22],[122,-17],[131,-12],[142,-11],[150,-22],[153,-28],[149,-37],[140,-38],[131,-32],[122,-34],[115,-34]], hi: false },
  // North America
  { pts: [[-168,65],[-140,70],[-115,69],[-94,68],[-82,64],[-78,52],[-60,46],[-67,44],[-75,36],[-80,25],[-83,30],[-97,26],[-95,18],[-87,21],[-83,10],[-79,8],[-88,14],[-95,16],[-105,20],[-112,28],[-117,33],[-124,42],[-126,50],[-138,59],[-154,58],[-165,55]], hi: false },
  // South America
  { pts: [[-79,8],[-70,12],[-60,8],[-50,1],[-35,-6],[-38,-14],[-42,-23],[-52,-33],[-62,-40],[-68,-54],[-73,-50],[-74,-34],[-71,-18],[-80,-5],[-78,2]], hi: false }
];

function pointInPoly(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect = ((yi > lat) !== (yj > lat)) && (lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function classifyLand(lon, lat) {
  for (const land of LAND_POLYGONS) {
    if (pointInPoly(lon, lat, land.pts)) {
      // India boost
      const isIndia = lon >= 68 && lon <= 89 && lat >= 7 && lat <= 34;
      const isEurope = lon >= -10 && lon <= 26 && lat >= 36 && lat <= 61;
      if (isIndia) return 3;
      if (isEurope) return 2;
      return land.hi ? 1.5 : 1;
    }
  }
  return 0;
}

function clamp(v, a = 0, b = 1) { return Math.max(a, Math.min(b, v)); }
function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function easeOutQuint(t) { return 1 - Math.pow(1 - t, 5); }
function lerp(a, b, t) { return a + (b - a) * t; }

// Draw sleek golden cargo ship silhouette oriented along tangent angle
function drawCargoShip(ctx, x, y, angle, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  // Soft water glow beneath hull
  ctx.shadowColor = "rgba(52, 211, 153, 0.85)";
  ctx.shadowBlur = 14;

  // Hull
  ctx.beginPath();
  ctx.moveTo(-18, 4);
  ctx.lineTo(15, 4);
  ctx.lineTo(22, -2);
  ctx.lineTo(-16, -2);
  ctx.closePath();
  ctx.fillStyle = "#f4da88";
  ctx.fill();

  // Container stacks
  ctx.shadowBlur = 4;
  ctx.fillStyle = "#10b981";
  ctx.fillRect(-13, -7, 7, 5);
  ctx.fillStyle = "#d4af37";
  ctx.fillRect(-5, -8, 8, 6);
  ctx.fillStyle = "#f6f2e9";
  ctx.fillRect(4, -6, 6, 4);

  // Bridge tower
  ctx.fillStyle = "#f6f2e9";
  ctx.fillRect(-16, -12, 4, 10);
  ctx.fillStyle = "#f4da88";
  ctx.fillRect(-16, -13, 5, 2);

  ctx.restore();
}

// Draw crisp golden jet freighter silhouette oriented along tangent angle
function drawAirplane(ctx, x, y, angle, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  ctx.shadowColor = "rgba(244, 218, 136, 0.95)";
  ctx.shadowBlur = 16;
  ctx.fillStyle = "#fff7db";

  ctx.beginPath();
  // Nose -> fuselage -> tail -> swept wings
  ctx.moveTo(19, 0);
  ctx.quadraticCurveTo(10, -2.6, 2, -2.6);
  ctx.lineTo(-6, -13.5);
  ctx.lineTo(-9.5, -13.5);
  ctx.lineTo(-4.5, -2.6);
  ctx.lineTo(-13, -2.2);
  ctx.lineTo(-17, -7);
  ctx.lineTo(-19.5, -7);
  ctx.lineTo(-16.5, 0);
  ctx.lineTo(-19.5, 7);
  ctx.lineTo(-17, 7);
  ctx.lineTo(-13, 2.2);
  ctx.lineTo(-4.5, 2.6);
  ctx.lineTo(-9.5, 13.5);
  ctx.lineTo(-6, 13.5);
  ctx.lineTo(2, 2.6);
  ctx.quadraticCurveTo(10, 2.6, 19, 0);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export function initMorphHero() {
  const track = document.getElementById("morph-track");
  const canvas = document.getElementById("morph-canvas");
  const coverText = document.getElementById("hero-cover-copy");
  const subMeta = document.getElementById("hero-sub-meta");
  const scrollHint = document.getElementById("hero-scroll-hint");
  const stageBadge = document.getElementById("morph-stage-badge");
  const stageTitle = document.getElementById("morph-stage-title");
  const stageDesc = document.getElementById("morph-stage-desc");
  const hudWrap = document.getElementById("morph-hud");
  const modeTags = document.getElementById("morph-modes");
  const navbar = document.getElementById("navbar");

  if (!track || !canvas) return;
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let W = window.innerWidth;
  let H = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let particles = [];
  let targetGlobePts = [];
  let globeRadius = 210;
  let globeCx = W / 2;
  let globeCy = H / 2;

  let rawProgress = 0;
  let smoothProgress = 0;
  let dragYaw = 0;
  let dragPitch = 0;
  let isDragging = false;
  let lastDragX = 0;
  let lastDragY = 0;
  let time = 0;
  let lastStageKey = "";

  // Build dotted globe target positions (spherical coordinates)
  function generateGlobePoints(count) {
    const pts = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    // First add crisp land-dense Fibonacci dots
    const landPool = [];
    const oceanPool = [];
    for (let i = 0; i < count * 2.2; i++) {
      const y = 1 - (i / (count * 2.2 - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const lat = Math.asin(y) * (180 / Math.PI);
      const lon = (((theta * 180) / Math.PI) % 360 + 540) % 360 - 180;
      const cls = classifyLand(lon, lat);
      const item = { lat, lon, cls, sx: r * Math.cos(theta), sy: -y, sz: r * Math.sin(theta) };
      if (cls > 0) landPool.push(item);
      else if (i % 4 === 0) oceanPool.push(item);
    }
    const merged = landPool.concat(oceanPool);
    for (let i = 0; i < count; i++) {
      pts.push(merged[i % merged.length]);
    }
    return pts;
  }

  // Sample pixel coordinates from giant "BHARATVANSH EXPORTS" typography
  function sampleTextPoints() {
    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const octx = off.getContext("2d");

    const titleSize = clamp(W * 0.088, 38, 128);
    const subSize = clamp(W * 0.026, 15, 34);

    octx.fillStyle = "#ffffff";
    octx.textAlign = "center";
    octx.textBaseline = "middle";

    const centerY = H * 0.44;
    octx.font = `700 ${titleSize}px "Cormorant Garamond", Georgia, serif`;
    octx.fillText("BHARATVANSH", W / 2, centerY - titleSize * 0.42);
    octx.font = `600 ${titleSize * 0.62}px "Cormorant Garamond", Georgia, serif`;
    octx.fillText("E X P O R T S", W / 2, centerY + titleSize * 0.34);

    // Subtle hairline dot source for brand line
    octx.font = `600 ${subSize}px "Plus Jakarta Sans", sans-serif`;
    octx.globalAlpha = 0.7;

    const img = octx.getImageData(0, 0, W, H).data;
    const step = W < 640 ? 5 : W < 1100 ? 6 : 7;
    const sampled = [];
    for (let y = 0; y < H; y += step) {
      for (let x = 0; x < W; x += step) {
        if (img[(y * W + x) * 4 + 3] > 120) {
          sampled.push({ x, y });
        }
      }
    }

    // Cap particle count for ultra-smooth 60fps
    const maxCount = W < 640 ? 950 : W < 1100 ? 1500 : 2100;
    const result = [];
    if (sampled.length > maxCount) {
      const stride = sampled.length / maxCount;
      for (let i = 0; i < maxCount; i++) {
        result.push(sampled[Math.floor(i * stride)]);
      }
    } else {
      for (let i = 0; i < sampled.length; i++) result.push(sampled[i]);
    }
    return result;
  }

  function rebuild() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    globeRadius = clamp(Math.min(W * 0.28, H * 0.33), 128, 250);
    globeCx = W >= 980 ? W * 0.56 : W * 0.5;
    globeCy = H * 0.52;

    const textPts = sampleTextPoints();
    targetGlobePts = generateGlobePoints(Math.max(textPts.length, 900));

    particles = textPts.map((tp, idx) => {
      const gp = targetGlobePts[idx % targetGlobePts.length];
      // Outward swirl vector during mid-dissolve
      const ang = (Math.random() * Math.PI * 2);
      const spread = 80 + Math.random() * Math.min(W, H) * 0.42;
      const swirlX = W / 2 + Math.cos(ang) * spread;
      const swirlY = H / 2 + Math.sin(ang) * spread * 0.72;
      const size = gp.cls === 3 ? 2.5 : gp.cls === 2 ? 2.2 : gp.cls >= 1 ? 1.75 : 1.05;
      return {
        tx: tp.x,
        ty: tp.y,
        swx: swirlX,
        swy: swirlY,
        gp,
        size,
        twinkle: Math.random() * Math.PI * 2
      };
    });
  }

  // Project lat/lon on rotated 3D sphere
  function projectLatLon(lat, lon, r, yaw, pitch) {
    const p = (lat * Math.PI) / 180;
    const l = (lon * Math.PI) / 180 + yaw;
    const x0 = r * Math.cos(p) * Math.sin(l);
    const y0 = -r * Math.sin(p);
    const z0 = r * Math.cos(p) * Math.cos(l);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const y = y0 * cp - z0 * sp;
    const z = y0 * sp + z0 * cp;
    return { x: globeCx + x0, y: globeCy + y, z };
  }

  function updateScrollProgress() {
    const rect = track.getBoundingClientRect();
    const totalScrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    rawProgress = clamp(-rect.top / totalScrollable, 0, 1);
  }

  // Interactive drag on globe once morphed
  canvas.addEventListener("pointerdown", (e) => {
    if (smoothProgress < 0.45) return;
    isDragging = true;
    lastDragX = e.clientX;
    lastDragY = e.clientY;
    canvas.style.cursor = "grabbing";
  });
  window.addEventListener("pointerup", () => {
    isDragging = false;
    canvas.style.cursor = smoothProgress > 0.45 ? "grab" : "default";
  });
  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    dragYaw += (e.clientX - lastDragX) * 0.008;
    dragPitch = clamp(dragPitch + (e.clientY - lastDragY) * 0.005, -0.55, 0.55);
    lastDragX = e.clientX;
    lastDragY = e.clientY;
  });

  function renderFrame() {
    time += 0.016;
    updateScrollProgress();

    // Smooth inertia interpolation
    smoothProgress = reducedMotion
      ? (rawProgress > 0.5 ? 1 : 0)
      : lerp(smoothProgress, rawProgress, 0.085);

    const p = smoothProgress;

    // 1. Solid luxury single background colour (#061812 deep royal emerald-obsidian)
    ctx.fillStyle = "#061812";
    ctx.fillRect(0, 0, W, H);

    // Subtle radial spotlight emerging ONLY as the globe forms
    const glowAlpha = clamp((p - 0.18) / 0.5, 0, 1);
    if (glowAlpha > 0.01) {
      const grad = ctx.createRadialGradient(
        globeCx, globeCy, globeRadius * 0.15,
        globeCx, globeCy, globeRadius * 1.9
      );
      grad.addColorStop(0, `rgba(16, 185, 129, ${0.18 * glowAlpha})`);
      grad.addColorStop(0.42, `rgba(212, 175, 55, ${0.10 * glowAlpha})`);
      grad.addColorStop(1, "rgba(6, 24, 18, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    // Navbar stays completely clean/hidden on Page 1 solid cover, fades in seamlessly later
    if (navbar) {
      const pastCover = p > 0.86 || track.getBoundingClientRect().bottom <= window.innerHeight * 0.25;
      navbar.classList.toggle("nav-visible", pastCover);
      navbar.classList.toggle("scrolled", pastCover);
    }

    // Crisp vector HTML title on Page 1 fades smoothly into dot morph
    if (coverText) {
      const textOpacity = 1 - clamp((p - 0.02) / 0.13, 0, 1);
      coverText.style.opacity = textOpacity.toFixed(3);
      coverText.style.transform = `translateY(${(-p * 60).toFixed(1)}px) scale(${(1 - p * 0.08).toFixed(3)})`;
      coverText.style.pointerEvents = textOpacity > 0.2 ? "auto" : "none";
    }
    if (subMeta) {
      const metaOp = 1 - clamp((p - 0.02) / 0.12, 0, 1);
      subMeta.style.opacity = metaOp.toFixed(3);
    }
    if (scrollHint) {
      const hintOp = 1 - clamp(p / 0.14, 0, 1);
      scrollHint.style.opacity = hintOp.toFixed(3);
    }

    // Morph timing curves
    const dissolveT = easeInOutCubic(clamp((p - 0.07) / 0.28, 0, 1)); // 0 -> 1 as text breaks into dots
    const assembleT = easeOutQuint(clamp((p - 0.26) / 0.36, 0, 1));   // 0 -> 1 as dots form 3D globe
    const routesT = easeOutQuint(clamp((p - 0.56) / 0.28, 0, 1));     // 0 -> 1 as arcs/ship/plane launch
    const globeActive = clamp((p - 0.06) / 0.08, 0, 1);

    // Orient globe so India + Europe face viewer prominently
    const baseYaw = -0.68 + Math.sin(time * 0.22) * 0.08 * (1 - routesT) + dragYaw;
    const basePitch = 0.36 + dragPitch;

    // Draw subtle globe backing sphere + outer orbital rings when globe forms
    if (assembleT > 0.05) {
      ctx.save();
      ctx.globalAlpha = assembleT;

      // Dark sphere core
      const sg = ctx.createRadialGradient(
        globeCx - globeRadius * 0.28, globeCy - globeRadius * 0.28, globeRadius * 0.08,
        globeCx, globeCy, globeRadius
      );
      sg.addColorStop(0, "rgba(18, 52, 39, 0.85)");
      sg.addColorStop(0.75, "rgba(6, 20, 15, 0.92)");
      sg.addColorStop(1, "rgba(4, 12, 9, 0.96)");
      ctx.beginPath();
      ctx.arc(globeCx, globeCy, globeRadius * 0.99, 0, Math.PI * 2);
      ctx.fillStyle = sg;
      ctx.fill();

      // Atmospheric golden rim halo
      ctx.strokeStyle = "rgba(212, 175, 55, 0.38)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Tilted golden orbit ring
      ctx.save();
      ctx.translate(globeCx, globeCy);
      ctx.rotate(-0.22 + Math.sin(time * 0.25) * 0.02);
      ctx.scale(1, 0.29);
      ctx.beginPath();
      ctx.arc(0, 0, globeRadius * 1.27, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(212, 175, 55, 0.26)";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([7, 9]);
      ctx.lineDashOffset = -time * 16;
      ctx.stroke();
      ctx.restore();

      // Subtle latitude grid arcs
      ctx.strokeStyle = "rgba(212, 175, 55, 0.09)";
      ctx.lineWidth = 0.9;
      ctx.setLineDash([]);
      for (let lat = -45; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 8) {
          const pt = projectLatLon(lat, lon, globeRadius * 0.995, baseYaw, basePitch);
          if (pt.z > 0) {
            if (!started) { ctx.moveTo(pt.x, pt.y); started = true; }
            else ctx.lineTo(pt.x, pt.y);
          } else started = false;
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Draw the morphing DOT CLOUD (text -> swirling gold dots -> 3D dotted Earth)
    if (globeActive > 0.01) {
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        // Text -> Swirl position
        const midX = lerp(pt.tx, pt.swx, dissolveT);
        const midY = lerp(pt.ty, pt.swy, dissolveT);

        // Target 3D sphere position
        const gp = projectLatLon(pt.gp.lat, pt.gp.lon, globeRadius, baseYaw, basePitch);

        const x = lerp(midX, gp.x, assembleT);
        const y = lerp(midY, gp.y, assembleT);

        const depthFactor = assembleT > 0.1
          ? lerp(1, gp.z > 0 ? 0.35 + 0.65 * (gp.z / globeRadius) : 0.08, assembleT)
          : 1;

        const alpha = globeActive * depthFactor;
        if (alpha < 0.04) continue;

        const pulse = 0.85 + 0.15 * Math.sin(time * 2.1 + pt.twinkle);
        const rad = pt.size * lerp(0.85, 1.08, assembleT) * pulse;

        if (pt.gp.cls === 3 && assembleT > 0.35) {
          ctx.fillStyle = `rgba(248, 224, 138, ${alpha})`; // India bright gold
        } else if (pt.gp.cls === 2 && assembleT > 0.35) {
          ctx.fillStyle = `rgba(52, 211, 153, ${alpha})`; // Europe vivid emerald
        } else if (pt.gp.cls >= 1 && assembleT > 0.35) {
          ctx.fillStyle = `rgba(212, 175, 55, ${alpha * 0.72})`;
        } else {
          ctx.fillStyle = `rgba(244, 218, 136, ${alpha * (assembleT > 0.4 ? 0.25 : 0.92)})`;
        }

        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw Export Trade Arcs, Moving CARGO SHIP, and AIR FREIGHTER JET
    if (routesT > 0.02) {
      const originSea = projectLatLon(INDIA_SEA.lat, INDIA_SEA.lon, globeRadius, baseYaw, basePitch);
      const originAir = projectLatLon(INDIA_AIR.lat, INDIA_AIR.lon, globeRadius, baseYaw, basePitch);

      // Pulsing India origin beacons
      if (originSea.z > -40) {
        const ringR = 5 + ((time * 1.4) % 1) * 18;
        ctx.beginPath();
        ctx.arc(originSea.x, originSea.y, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(244, 218, 136, ${(1 - ((time * 1.4) % 1)) * 0.85 * routesT})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(originSea.x, originSea.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 229, 160, ${routesT})`;
        ctx.fill();
      }

      // Draw each corridor arc & animated vessel
      TRADE_ROUTES.forEach((rt, idx) => {
        const start = rt.kind === "plane" ? originAir : originSea;
        const end = projectLatLon(rt.lat, rt.lon, globeRadius, baseYaw, basePitch);
        const arcLift = rt.kind === "plane" ? globeRadius * 0.56 : globeRadius * 0.28;
        const cpx = (start.x + end.x) / 2 - (rt.kind === "plane" ? 18 : 8);
        const cpy = Math.min(start.y, end.y) - arcLift;

        // Helper for point + tangent along quadratic Bezier
        const bez = (u) => {
          const iu = 1 - u;
          return {
            x: iu * iu * start.x + 2 * iu * u * cpx + u * u * end.x,
            y: iu * iu * start.y + 2 * iu * u * cpy + u * u * end.y
          };
        };

        // Progressive arc draw from 0 -> routesT
        ctx.save();
        ctx.beginPath();
        const segs = 36;
        for (let s = 0; s <= segs; s++) {
          const u = (s / segs) * routesT;
          const b = bez(u);
          if (s === 0) ctx.moveTo(b.x, b.y);
          else ctx.lineTo(b.x, b.y);
        }
        ctx.strokeStyle = rt.kind === "plane"
          ? `rgba(248, 229, 160, ${0.72 * routesT})`
          : `rgba(52, 211, 153, ${0.68 * routesT})`;
        ctx.lineWidth = rt.id === "rotterdam" || rt.id === "london" ? 2.2 : 1.4;
        if (rt.kind === "plane") ctx.setLineDash([5, 6]);
        ctx.stroke();
        ctx.restore();

        // Destination glowing port pin
        if (end.z > -30 && routesT > 0.72) {
          const pinOp = clamp((routesT - 0.72) / 0.28, 0, 1);
          ctx.beginPath();
          ctx.arc(end.x, end.y, rt.id === "rotterdam" ? 5 : 3.5, 0, Math.PI * 2);
          ctx.fillStyle = rt.kind === "plane" ? `rgba(248, 229, 160, ${pinOp})` : `rgba(52, 211, 153, ${pinOp})`;
          ctx.fill();

          if (W > 640 && (rt.id === "rotterdam" || rt.id === "hamburg" || rt.id === "london" || rt.id === "dubai")) {
            ctx.font = '600 10px "JetBrains Mono", monospace';
            ctx.fillStyle = `rgba(246, 242, 233, ${0.86 * pinOp})`;
            const lx = rt.id === "hamburg" ? end.x + 9 : rt.id === "london" ? end.x - 52 : end.x + 8;
            const ly = rt.id === "rotterdam" ? end.y + 12 : end.y - 6;
            ctx.fillText(rt.code, lx, ly);
          }
        }

        // Animated Cargo Ship on Rotterdam sea arc & Animated Jet Airplane on London air arc
        if (routesT > 0.48) {
          const speed = rt.kind === "plane" ? 0.26 : 0.14;
          const u = ((time * speed + idx * 0.23) % 0.92) + 0.04;
          const cur = bez(u);
          const nxt = bez(Math.min(0.99, u + 0.02));
          const ang = Math.atan2(nxt.y - cur.y, nxt.x - cur.x);
          const vScale = clamp(globeRadius / 215, 0.72, 1.05);

          if (rt.id === "rotterdam") {
            drawCargoShip(ctx, cur.x, cur.y, ang, vScale * 0.95);
          } else if (rt.id === "london") {
            drawAirplane(ctx, cur.x, cur.y, ang, vScale * 0.95);
          } else if (rt.id === "dubai") {
            drawCargoShip(ctx, cur.x, cur.y, ang, vScale * 0.72);
          } else {
            // Luminous cargo pulse dot
            ctx.beginPath();
            ctx.arc(cur.x, cur.y, 2.8, 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.fill();
          }
        }
      });

      // Origin label
      if (W > 640 && routesT > 0.65) {
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillStyle = `rgba(244, 218, 136, ${clamp((routesT - 0.65) / 0.35, 0, 1)})`;
        ctx.fillText("INDIA • JNPT", originSea.x + 10, originSea.y + 4);
      }
    }

    // Update synchronized storytelling HUD (fades in during morph & globe phases)
    if (hudWrap) {
      const hudOp = clamp((p - 0.36) / 0.16, 0, 1);
      hudWrap.style.opacity = hudOp.toFixed(3);
      hudWrap.style.transform = `translateY(${((1 - hudOp) * 26).toFixed(1)}px)`;
      hudWrap.style.pointerEvents = hudOp > 0.35 ? "auto" : "none";

      let stageKey = "globe";
      if (p >= 0.66) stageKey = "export";
      if (stageKey !== lastStageKey) {
        lastStageKey = stageKey;
        if (stageKey === "globe") {
          if (stageBadge) stageBadge.textContent = "Global Network Forming";
          if (stageTitle) stageTitle.textContent = "From India to Every Major European Port";
          if (stageDesc) stageDesc.textContent = "Our identity transforms into a connected cold-chain corridor bridging Nasik, Guntur & Erode with Rotterdam, Hamburg, Antwerp, London & Dubai.";
          if (modeTags) modeTags.style.opacity = "0";
        } else {
          if (stageBadge) stageBadge.textContent = "Live Sea & Air Export";
          if (stageTitle) stageTitle.textContent = "Exporting by Ship & Air Cargo";
          if (stageDesc) stageDesc.textContent = "20ft & 40ft ventilated/reefer sea containers for bulk onions, garlic & basmati rice—plus express air cargo for fresh green chillies & pomegranates.";
          if (modeTags) modeTags.style.opacity = "1";
        }
      }
    }

    canvas.style.cursor = p > 0.45 ? (isDragging ? "grabbing" : "grab") : "default";
    requestAnimationFrame(renderFrame);
  }

  window.addEventListener("resize", () => {
    clearTimeout(window.__bveResizeTimer);
    window.__bveResizeTimer = setTimeout(rebuild, 120);
  });

  // Re-sample typography after web fonts finish loading so particle shapes are razor sharp
  rebuild();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => rebuild());
  }
  requestAnimationFrame(renderFrame);
}
