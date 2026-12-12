// ==========================================================================
// Fogo nas construções atacadas (WebGL 2) e ruína quando a vida chega a zero.
// Só lê o estado do jogo (state.buildings, damage, ruined); não altera nenhuma regra.
// Quanto menor a vida, mais focos de fogo, mais fumaça e mais brasas.
// Com vida zero, a construção mostra uma versão desmoronada e carbonizada da própria foto.
// ==========================================================================
const BuildingFire = (() => {
  const FLOATS = 10; // x, y, u, v, kind, seed, intensity, extra, aspect, alpha
  const MAX_QUADS = 6000;
  const CORNERS = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
  const KIND = { glow: 0, smoke: 1, flame: 2, ember: 3 };
  const MAX_FLAMES = 9;
  const SMOLDER_SECONDS = 20;

  const VERT = `#version 300 es
    in vec2 aPos; in vec2 aUv; in vec4 aP; in vec2 aQ;
    uniform vec2 uRes;
    out vec2 vUv; out vec4 vP; out vec2 vQ;
    void main() {
      vUv = aUv; vP = aP; vQ = aQ;
      vec2 clip = aPos / uRes * 2.0 - 1.0;
      gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    }`;
  // Saída pré-multiplicada: alfa baixo com cor alta soma luz (chama), alfa alto cobre (fumaça).
  const FRAG = `#version 300 es
    precision highp float;
    in vec2 vUv; in vec4 vP; in vec2 vQ;
    uniform float uTime;
    out vec4 outColor;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 5; i++) { v += noise(p) * a; p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
      return v;
    }
    vec3 fireRamp(float h) {
      vec3 c = mix(vec3(0.32, 0.03, 0.01), vec3(0.86, 0.22, 0.03), smoothstep(0.0, 0.35, h));
      c = mix(c, vec3(1.0, 0.56, 0.14), smoothstep(0.3, 0.65, h));
      c = mix(c, vec3(1.0, 0.86, 0.55), smoothstep(0.62, 0.95, h));
      return c;
    }
    void main() {
      float kind = vP.x, seed = vP.y, k = vP.z, extra = vP.w;
      float alpha = vQ.y;
      vec2 uv = vUv;
      float t = uTime;
      if (kind < 0.5) {
        // Clarão quente que ilumina a construção, tremendo como fogo.
        float d = length(uv);
        float flicker = 0.78 + 0.22 * noise(vec2(t * 7.0, seed * 13.0));
        float a = exp(-d * d * 3.2) * smoothstep(1.0, 0.6, d) * flicker * alpha;
        outColor = vec4(vec3(1.0, 0.42, 0.1) * a * 0.55, 0.0);
      } else if (kind < 1.5) {
        // Coluna de fumaça: sobe, alarga e é levada pelo vento.
        float q = (1.0 - uv.y) * 0.5;                 // 0 na base, 1 no topo
        float drift = q * q * 0.55 * extra;
        float x = uv.x - drift;
        float width = mix(0.2, 0.95, sqrt(q));
        vec2 np = vec2(x * 1.6 + seed * 7.0, q * 2.6 - t * 0.42);
        float n = fbm(np + vec2(fbm(np * 0.8 + t * 0.07), 0.0) * 1.4);
        float body = smoothstep(width, width * 0.15, abs(x + (n - 0.5) * 0.5 * q));
        float fade = smoothstep(0.0, 0.12, q) * smoothstep(1.0, 0.55, q);
        float a = clamp(body * fade * smoothstep(0.28, 0.7, n) * 1.5, 0.0, 0.85) * alpha;
        vec3 col = mix(vec3(0.13, 0.12, 0.11), vec3(0.42, 0.4, 0.38), smoothstep(0.05, 0.9, q) * 0.75 + (n - 0.5) * 0.5);
        col += vec3(0.4, 0.15, 0.03) * smoothstep(0.3, 0.0, q) * k;   // base iluminada pelo fogo
        outColor = vec4(col * a, a);
      } else if (kind < 2.5) {
        // Chama: ruído rolando para cima, deformado, com núcleo amarelo e bordas vermelhas.
        float q = (1.0 - uv.y) * 0.5;
        vec2 np = vec2(uv.x * 2.6 + seed * 3.1, q * 3.4 - t * 2.7 + seed);
        float n1 = fbm(np);
        float n2 = fbm(np * 2.2 + vec2(n1 * 1.6, -t * 1.3));
        float sway = (noise(vec2(t * 1.1 + seed * 5.0, 0.0)) - 0.5) * 0.4 * q * q;
        float x = uv.x - sway - (n1 - 0.5) * 0.8 * q;
        float width = mix(0.95, 0.3, q);
        float body = 1.0 - smoothstep(0.0, width, abs(x));
        // O ruído rasga o alto da chama em línguas soltas que somem subindo.
        float heat = body * (1.3 - q * 1.45) + (n2 - 0.5) * (0.5 + q * 0.9);
        heat *= smoothstep(0.0, 0.12, q);
        float a = smoothstep(0.04, 0.3, heat);
        vec3 col = fireRamp(clamp(heat * 1.05, 0.0, 1.0));
        float lum = a * alpha;
        outColor = vec4(col * lum, lum * smoothstep(0.1, 0.6, heat) * 0.5);
      } else {
        // Brasa: ponto quente com rastro curto.
        vec2 p = uv * vec2(1.0, 0.55);
        float d = length(p);
        float a = exp(-d * d * 9.0) * alpha;
        vec3 col = mix(vec3(1.0, 0.36, 0.06), vec3(1.0, 0.85, 0.5), exp(-d * d * 30.0));
        outColor = vec4(col * a, 0.0);
      }
    }`;

  let canvas = null, gl = null, prog = null, buffer = null, loc = null, data = null, count = 0;
  let ok = false, failed = false, drewLast = false, last = performance.now(), time = 0, raf = 0;
  const shown = new Map();    // site -> intensidade suavizada mostrada (0..1)
  const ruinedAt = new Map(); // site -> segundos de quando virou ruína (para a fumaça final)
  const embers = [];
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');

  function init() {
    if (ok || failed) return ok;
    const world = document.getElementById('map-world');
    const siteLayer = document.getElementById('site-layer');
    if (!world || !siteLayer) return false;
    try {
      canvas = document.createElement('canvas');
      canvas.className = 'building-fire';
      canvas.setAttribute('aria-hidden', 'true');
      siteLayer.after(canvas);
      gl = canvas.getContext('webgl2', { premultipliedAlpha: true, alpha: true, antialias: false });
      if (!gl) throw new Error('WebGL 2 indisponível');
      const compile = (type, src) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
        return shader;
      };
      prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
      buffer = gl.createBuffer();
      loc = {
        pos: gl.getAttribLocation(prog, 'aPos'), uv: gl.getAttribLocation(prog, 'aUv'), p: gl.getAttribLocation(prog, 'aP'), q: gl.getAttribLocation(prog, 'aQ'),
        res: gl.getUniformLocation(prog, 'uRes'), time: gl.getUniformLocation(prog, 'uTime'),
      };
      data = new Float32Array(MAX_QUADS * 6 * FLOATS);
      canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); ok = false; failed = true; canvas.remove(); });
      ok = true;
    } catch (error) {
      console.warn('Fogo das construções desligado:', error);
      canvas?.remove();
      failed = true;
    }
    return ok;
  }

  // A tela cobre só a parte visível do mundo e acompanha a câmera (mesma conta dos efeitos das magias).
  function computeView() {
    const world = document.getElementById('map-world');
    const scene = document.getElementById('map-scene');
    if (!world || !scene) return null;
    const wr = world.getBoundingClientRect(), sr = scene.getBoundingClientRect();
    const worldW = world.offsetWidth;
    if (!worldW || !wr.width || !sr.width) return null;
    const zoom = wr.width / worldW;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    return { sr, dpr, left: (sr.left - wr.left) / zoom, top: (sr.top - wr.top) / zoom, cssW: sr.width / zoom, cssH: sr.height / zoom, backW: Math.max(1, Math.round(sr.width * dpr)), backH: Math.max(1, Math.round(sr.height * dpr)) };
  }

  // Um quad centrado em (cx, cy) em pixels da tela de efeitos; hw/hh são meias medidas.
  function quad(kind, cx, cy, hw, hh, seed, intensity, extra, alpha, view) {
    if (count >= MAX_QUADS || alpha <= 0.002) return;
    if (cx + hw < 0 || cy + hh < 0 || cx - hw > view.backW || cy - hh > view.backH) return;
    let o = count * 6 * FLOATS;
    for (const [u, v] of CORNERS) {
      data[o++] = cx + u * hw; data[o++] = cy + v * hh;
      data[o++] = u; data[o++] = v;
      data[o++] = kind; data[o++] = seed; data[o++] = intensity; data[o++] = extra;
      data[o++] = hh / Math.max(1, hw); data[o++] = alpha;
    }
    count++;
  }

  // Números fixos por construção: o fogo de cada casa nasce sempre nos mesmos pontos.
  const rand = (site, i, salt) => {
    const s = Math.sin((Number(site) + 1) * 12.9898 + i * 78.233 + salt * 37.719) * 43758.5453;
    return s - Math.floor(s);
  };

  function visibleBuildings() {
    if (typeof state === 'undefined' || !state?.buildings) return [];
    const single = typeof isSingleMap === 'function' && isSingleMap();
    const map = typeof currentMap !== 'undefined' ? currentMap : 'city';
    const set = typeof currentMapSet !== 'undefined' ? currentMapSet : 1;
    return state.buildings.filter(b => single || ((b.mapId || 'city') === map && (b.mapSet || 1) === set));
  }

  function intensityOf(building) {
    if (building.ruined || !(building.damage > 0) || typeof buildingMaxHp !== 'function') return 0;
    const max = buildingMaxHp(building);
    return max > 0 ? Math.max(0, Math.min(1, building.damage / max)) : 0;
  }

  function setChar(site, k) {
    const value = k > 0.01 ? k.toFixed(2) : '';
    if ((site.dataset.burning || '') === value) return;
    if (value) { site.dataset.burning = value; site.style.setProperty('--burn', value); }
    else { delete site.dataset.burning; site.style.removeProperty('--burn'); }
  }

  function drawBuilding(building, site, k, smolder, dt, view) {
    const art = site.querySelector('.building-art') || site;
    const r = art.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const d = view.dpr;
    const x0 = (r.left - view.sr.left) * d, y0 = (r.top - view.sr.top) * d;
    const w = r.width * d, h = r.height * d;
    if (x0 + w < -w || y0 + h < -h * 2 || x0 > view.backW + w || y0 > view.backH + h) return;
    const id = building.site;
    const wind = 0.6 + 0.5 * Math.sin(time * 0.11 + Number(id));
    // Depois de desabar, só sobe fumaça dos escombros, sem chamas.
    const fire = k;
    const smoke = Math.max(k, smolder * 0.6);

    // Clarão sobre a construção.
    if (fire > 0) quad(KIND.glow, x0 + w * 0.5, y0 + h * 0.62, w * (0.55 + fire * 0.35), h * (0.45 + fire * 0.3), id, fire, 0, Math.min(1, fire * 1.6), view);

    // Fumaça atrás das chamas: mais colunas e mais escuras com menos vida.
    const plumes = smoke > 0 ? 1 + Math.floor(smoke * 2.99) : 0;
    for (let i = 0; i < plumes; i++) {
      const px = x0 + w * (0.3 + rand(id, i, 1) * 0.4);
      const ph = h * (0.9 + smoke * 1.3) * (0.8 + rand(id, i, 2) * 0.4);
      const pw = w * (0.22 + smoke * 0.3);
      const baseY = y0 + h * (0.4 + rand(id, i, 3) * 0.2);
      const a = Math.min(1, (smoke * 3 - i) * 0.9 + 0.25) * (0.55 + smoke * 0.4);
      quad(KIND.smoke, px + pw * wind * 0.25, baseY - ph, pw, ph, id * 3.1 + i, k, wind, a, view);
    }

    // Focos de fogo: cada novo foco acende aos poucos conforme a vida cai.
    const lit = fire * MAX_FLAMES;
    for (let i = 0; i < MAX_FLAMES && i < lit + 1; i++) {
      const a = Math.max(0, Math.min(1, lit - i + 0.35));
      if (a <= 0) continue;
      // Os primeiros focos ficam no telhado; os seguintes se espalham pelas paredes.
      const spread = Math.min(1, 0.35 + i / MAX_FLAMES);
      const fx = x0 + w * (0.5 + (rand(id, i, 4) - 0.5) * 0.62 * spread);
      const fy = y0 + h * (0.42 + rand(id, i, 5) * 0.38 * spread);
      const size = (0.11 + 0.08 * rand(id, i, 6)) * (0.7 + fire * 0.6);
      const fw = w * size, fh = fw * (1.5 + rand(id, i, 7) * 0.6 + fire * 0.4);
      quad(KIND.flame, fx, fy - fh * 0.8, fw, fh, id * 1.7 + i * 2.3, fire, 0, a, view);
    }

    // Brasas soltas, mais numerosas com o fogo mais forte.
    if (!reduced?.matches) {
      const rate = fire * 22;
      let n = rate * dt;
      while (n > 0 && embers.length < 700) {
        if (n < 1 && Math.random() > n) break;
        n -= 1;
        const s = w / 120;
        embers.push({ x: x0 + w * (0.25 + Math.random() * 0.5), y: y0 + h * (0.35 + Math.random() * 0.35), vx: (Math.random() - 0.3) * 14 * s, vy: -(30 + Math.random() * 45) * s, life: 0.9 + Math.random() * 1.4, age: 0, size: (1.2 + Math.random() * 1.6) * s * d / d, seed: Math.random() * 10 });
      }
    }
  }

  function stepEmbers(dt, view) {
    for (let i = embers.length - 1; i >= 0; i--) {
      const e = embers[i];
      e.age += dt;
      if (e.age >= e.life) { embers.splice(i, 1); continue; }
      e.vx += Math.sin(time * 3 + e.seed) * 10 * dt;
      e.vy *= Math.exp(-0.6 * dt);
      e.x += e.vx * dt; e.y += e.vy * dt;
      const fade = Math.min(1, e.age * 6) * (1 - e.age / e.life);
      const flick = 0.7 + 0.3 * Math.sin(time * 25 + e.seed * 7);
      quad(KIND.ember, e.x, e.y, e.size * 1.6, e.size * 2.6, e.seed, 1, 0, fade * flick, view);
    }
  }

  function flush(view) {
    if (canvas.width !== view.backW || canvas.height !== view.backH) { canvas.width = view.backW; canvas.height = view.backH; }
    canvas.style.left = `${view.left}px`;
    canvas.style.top = `${view.top}px`;
    canvas.style.width = `${view.cssW}px`;
    canvas.style.height = `${view.cssH}px`;
    if (!count && !drewLast) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    drewLast = count > 0;
    if (!count) return;
    gl.useProgram(prog);
    gl.uniform2f(loc.res, canvas.width, canvas.height);
    gl.uniform1f(loc.time, time);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, count * 6 * FLOATS), gl.DYNAMIC_DRAW);
    const stride = FLOATS * 4;
    gl.enableVertexAttribArray(loc.pos); gl.vertexAttribPointer(loc.pos, 2, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(loc.uv); gl.vertexAttribPointer(loc.uv, 2, gl.FLOAT, false, stride, 8);
    gl.enableVertexAttribArray(loc.p); gl.vertexAttribPointer(loc.p, 4, gl.FLOAT, false, stride, 16);
    gl.enableVertexAttribArray(loc.q); gl.vertexAttribPointer(loc.q, 2, gl.FLOAT, false, stride, 32);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArrays(gl.TRIANGLES, 0, count * 6);
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    if (document.hidden) return;
    const buildings = visibleBuildings();
    const active = buildings.filter(b => b.damage > 0 || b.ruined);
    if (!active.length && !embers.length && !drewLast && !shown.size) return;
    if (!init()) return;
    time += dt;
    const view = computeView();
    if (!view) return;
    count = 0;
    const layer = document.getElementById('site-layer');
    const seen = new Set();
    for (const building of active) {
      const id = String(building.site);
      seen.add(id);
      const site = layer?.querySelector(`.site[data-site="${id}"]`);
      const target = intensityOf(building);
      const prev = shown.get(id) ?? 0;
      const k = prev + (target - prev) * Math.min(1, dt * 2.5);
      shown.set(id, k);
      if (building.ruined) { if (!ruinedAt.has(id)) ruinedAt.set(id, time); }
      else ruinedAt.delete(id);
      const smolder = ruinedAt.has(id) ? Math.max(0, 1 - (time - ruinedAt.get(id)) / SMOLDER_SECONDS) : 0;
      if (!site) continue;
      setChar(site, building.ruined ? 0 : k);
      if (k > 0.004 || smolder > 0) drawBuilding(building, site, building.ruined ? 0 : k, smolder, dt, view);
    }
    for (const id of [...shown.keys()]) if (!seen.has(id)) {
      shown.delete(id); ruinedAt.delete(id);
      const site = layer?.querySelector(`.site[data-site="${id}"]`);
      if (site) setChar(site, 0);
    }
    stepEmbers(dt, view);
    flush(view);
  }

  // ----- Ruína: a própria foto da construção, desmoronada e carbonizada -----
  const ruinCache = new Map(); // chave -> { url } | { pending: true } | { failed: true }

  function parseStyle(style) {
    const url = /url\((['"]?)([^'")]+)\1\)/.exec(style)?.[2];
    if (!url) return null;
    const size = /background-size:\s*([\d.]+)%\s+([\d.]+)%/.exec(style);
    const pos = /background-position:\s*([\d.]+)%\s+([\d.]+)%/.exec(style);
    const cols = size ? Math.max(1, Math.round(parseFloat(size[1]) / 100)) : 1;
    const rows = size ? Math.max(1, Math.round(parseFloat(size[2]) / 100)) : 1;
    const col = pos && cols > 1 ? Math.round(parseFloat(pos[1]) / 100 * (cols - 1)) : 0;
    const row = pos && rows > 1 ? Math.round(parseFloat(pos[2]) / 100 * (rows - 1)) : 0;
    return { url, cols, rows, col, row, key: `${url}|${cols}x${rows}|${col},${row}` };
  }

  function seeded(seed) {
    let s = seed >>> 0 || 1;
    return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; };
  }
  function valueNoise(seed) {
    const h = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453; return s - Math.floor(s); };
    return (x, y) => {
      const ix = Math.floor(x), iy = Math.floor(y); let fx = x - ix, fy = y - iy;
      fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
      const a = h(ix, iy), b = h(ix + 1, iy), c = h(ix, iy + 1), e = h(ix + 1, iy + 1);
      return a + (b - a) * fx + (c - a) * fy + (a - b - c + e) * fx * fy;
    };
  }

  function bakeRuin(image, info) {
    const cw = image.naturalWidth / info.cols, ch = image.naturalHeight / info.rows;
    const scale = Math.min(1, 640 / Math.max(cw, ch));
    const W = Math.max(8, Math.round(cw * scale)), H = Math.max(8, Math.round(ch * scale));
    const make = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
    const src = make(), sctx = src.getContext('2d', { willReadFrequently: true });
    sctx.drawImage(image, info.col * cw, info.row * ch, cw, ch, 0, 0, W, H);
    const pixels = sctx.getImageData(0, 0, W, H), px = pixels.data;

    // Contorno do que é construção (pixels opacos).
    let top = H, bottom = 0, left = W, right = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3] > 24) {
      if (y < top) top = y; if (y > bottom) bottom = y; if (x < left) left = x; if (x > right) right = x;
    }
    if (bottom <= top || right <= left) return null;
    const bh = bottom - top, bw = right - left;
    let hash = 2166136261;
    for (const ch_ of info.key) hash = Math.imul(hash ^ ch_.charCodeAt(0), 16777619);
    const rnd = seeded(hash);
    const noise = valueNoise(hash % 997);

    // Linha de quebra: o telhado e o alto das paredes caem; sobram cantos de parede em pé.
    const peaks = Array.from({ length: 2 + Math.floor(rnd() * 2) }, () => ({ x: left + bw * (0.12 + rnd() * 0.76), w: bw * (0.05 + rnd() * 0.09), h: bh * (0.14 + rnd() * 0.2) }));
    const cutBase = top + bh * (0.5 + rnd() * 0.08);
    const cut = new Float32Array(W);
    for (let x = 0; x < W; x++) {
      let y = cutBase + (noise(x / 9, 3.1) - 0.5) * bh * 0.1 + (noise(x / 2.5, 8.7) - 0.5) * bh * 0.035;
      for (const p of peaks) { const dx = Math.abs(x - p.x) / p.w; if (dx < 1.6) y -= p.h * Math.max(0, 1 - dx * dx * 0.42) * (0.85 + noise(x / 2, 1.3) * 0.3); }
      cut[x] = y;
    }

    // Separa o que caiu e escurece o que ficou (fuligem, madeira queimada, bordas pretas).
    const fallen = make(), fctx = fallen.getContext('2d');
    const fallenData = fctx.createImageData(W, H), fd = fallenData.data;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      if (px[i + 3] === 0) continue;
      let r = px[i], g = px[i + 1], b = px[i + 2];
      const lum = r * 0.3 + g * 0.59 + b * 0.11;
      const soot = noise(x / 14, y / 40) * 0.6 + noise(x / 4, y / 9) * 0.4;
      if (y < cut[x]) {
        const dark = 0.32 + soot * 0.22;
        fd[i] = (r * 0.5 + lum * 0.5) * dark; fd[i + 1] = (g * 0.5 + lum * 0.5) * dark * 0.96; fd[i + 2] = (b * 0.5 + lum * 0.5) * dark * 0.92; fd[i + 3] = px[i + 3];
        px[i + 3] = 0;
        continue;
      }
      const edge = Math.max(0, 1 - (y - cut[x]) / (bh * 0.16));        // perto da quebra: carvão
      const streak = Math.max(0, noise(x / 6, y / 70) - 0.45) * 1.6;     // escorridos de fuligem
      let dark = (0.5 + soot * 0.3) * (1 - edge * edge * 0.82) * (1 - streak * 0.35);
      const sat = 0.55;
      r = (r * sat + lum * (1 - sat)) * dark; g = (g * sat + lum * (1 - sat)) * dark * 0.97; b = (b * sat + lum * (1 - sat)) * dark * 0.93;
      px[i] = r; px[i + 1] = g; px[i + 2] = b;
      if (edge > 0.75 && noise(x / 3, y / 3) < 0.35) px[i + 3] = 0;     // borda quebrada irregular
    }
    sctx.putImageData(pixels, 0, 0);
    fctx.putImageData(fallenData, 0, 0);

    const out = make(), ctx = out.getContext('2d');
    // Mancha de cinzas no chão.
    const ash = ctx.createRadialGradient(W / 2, bottom - bh * 0.02, 0, W / 2, bottom - bh * 0.02, bw * 0.62);
    ash.addColorStop(0, 'rgba(18,15,12,0.55)'); ash.addColorStop(0.6, 'rgba(22,18,14,0.28)'); ash.addColorStop(1, 'rgba(22,18,14,0)');
    ctx.save(); ctx.translate(0, (bottom - bh * 0.02) * (1 - 0.26)); ctx.scale(1, 0.26); ctx.fillStyle = ash; ctx.fillRect(0, 0, W, H / 0.26); ctx.restore();
    ctx.drawImage(src, 0, 0);

    // Entulho: pedaços da parte que caiu, girados e empilhados na base.
    const fallenTop = top, fallenBottom = Math.max(...cut);
    const shards = 16 + Math.floor(rnd() * 8);
    const pieces = [];
    for (let s = 0; s < shards; s++) {
      const sx = left + rnd() * bw, sy = fallenTop + rnd() * Math.max(4, fallenBottom - fallenTop);
      const size = bw * (0.06 + rnd() * 0.1);
      const corners = 5 + Math.floor(rnd() * 3);
      const pts = Array.from({ length: corners }, (_, i) => {
        const a = i / corners * Math.PI * 2 + rnd() * 0.6; const rr = size * (0.55 + rnd() * 0.45);
        return [Math.cos(a) * rr, Math.sin(a) * rr * 0.75];
      });
      const spreadX = (rnd() - 0.5) * (rnd() - 0.5) * 2;
      pieces.push({ sx, sy, pts, rot: (rnd() - 0.5) * 2.2, k: 0.6 + rnd() * 0.3, tx: W / 2 + spreadX * bw * 0.95, ty: bottom - size * (0.15 + rnd() * 0.5) - Math.max(0, 1 - Math.abs(spreadX) * 2.2) * bh * 0.08 * rnd() });
    }
    pieces.sort((a, b) => a.ty - b.ty);
    for (const p of pieces) {
      ctx.save();
      ctx.translate(p.tx, p.ty); ctx.rotate(p.rot); ctx.scale(p.k, p.k);
      ctx.beginPath(); p.pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
      ctx.shadowColor = 'rgba(8,6,4,0.65)'; ctx.shadowBlur = 3; ctx.shadowOffsetY = 2;
      ctx.clip();
      ctx.drawImage(fallen, -p.sx, -p.sy);
      ctx.restore();
    }
    return new Promise(resolve => out.toBlob(blob => resolve(blob ? URL.createObjectURL(blob) : null), 'image/png'));
  }

  function requestRuin(info) {
    ruinCache.set(info.key, { pending: true });
    const image = new Image();
    image.decoding = 'async';
    image.onload = async () => {
      try {
        const url = await bakeRuin(image, info);
        ruinCache.set(info.key, url ? { url } : { failed: true });
        if (url && typeof renderSites === 'function') renderSites();
      } catch (error) {
        console.warn('Ruína não gerada:', info.url, error);
        ruinCache.set(info.key, { failed: true });
      }
    };
    image.onerror = () => ruinCache.set(info.key, { failed: true });
    image.src = info.url;
  }

  // Estilo da imagem de uma construção em ruínas. Enquanto a ruína não fica pronta, mantém a original.
  function ruinStyle(building, style) {
    if (!building?.ruined || !style || (typeof SIEGE_DEPLOYMENTS !== 'undefined' && SIEGE_DEPLOYMENTS[building.type])) return style;
    const info = parseStyle(style);
    if (!info) return style;
    const entry = ruinCache.get(info.key);
    if (entry?.url) return `background-image:url('${entry.url}');background-size:contain;background-position:center bottom;background-repeat:no-repeat;`;
    if (!entry) requestRuin(info);
    return style;
  }

  raf = requestAnimationFrame(frame);
  return { ruinStyle, get active() { return ok; } };
})();
