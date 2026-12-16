// Grows a tree out of one photograph.
//
// wood.webp is the photo of the stump. rings.png is a map of the same frame that says, for every
// pixel, which ring it belongs to (12 bits split across red and green, 0–128) and how far it is from
// the edge of the wood (blue). Show only the pixels older than ring t and the tree is t years old.

const PHOTO = [1932, 2576];
const PITH = [864, 1182];
const MIDDLE = [967, 1404];      // center of the finished stump
const HALF = [824, 972];         // half its width and height
const RINGS = 105;
const FIRST = 1922;

const canvas = document.getElementById('tree');
const yearEl = document.getElementById('year');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const VERT = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D wood, rings;
uniform vec2 res, photo, center, at;   // canvas px; photo px; photo px shown at canvas point "at"
uniform float scale, t, light, find, dim, dpr, portrait;
uniform vec3 seed;                     // canvas px, brightness
out vec4 o;

vec2 cell(ivec2 q) {                    // ring number; map pixels outside the wood, negative inside
  ivec2 s = textureSize(rings, 0);
  vec3 c = texelFetch(rings, clamp(q, ivec2(0), s - 1), 0).rgb * 255.;
  return vec2((c.r * 16. + floor(c.g / 16. + .5)) / 4095. * 128., c.b < 120. ? (c.b - 60.) / 6. : c.b - 110.);
}
vec2 at_(vec2 px) {
  vec2 q = px / photo * vec2(textureSize(rings, 0)) - .5;
  ivec2 i = ivec2(floor(q)); vec2 f = q - floor(q);
  return mix(mix(cell(i), cell(i + ivec2(1, 0)), f.x), mix(cell(i + ivec2(0, 1)), cell(i + ivec2(1, 1)), f.x), f.y);
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 frag = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  vec2 px = center + (frag - at) / scale;
  vec2 uv = px / photo;
  vec3 col = vec3(.043, .027, .02);
  vec3 ember = vec3(1., .62, .27);

  vec2 inside = smoothstep(vec2(0.), vec2(.085, .1), uv) * smoothstep(vec2(0.), vec2(.085, .1), 1. - uv);
  if (inside.x * inside.y > 0.) {
    vec2 here = at_(px);
    float r = here.x, out_ = here.y * photo.x / float(textureSize(rings, 0).x);   // out_: photo px
    float wooden = 1. - smoothstep(-.8, .8, out_ * scale / dpr);
    float e = 2.5;
    vec2 g = vec2(at_(px + vec2(e, 0.)).x - at_(px - vec2(e, 0.)).x, at_(px + vec2(0., e)).x - at_(px - vec2(0., e)).x) / (2. * e);
    float slope = max(length(g), .012) / scale;          // rings per canvas px
    float d = (r - t) / slope / dpr;                     // css px past the growing edge
    vec3 w = texture(wood, uv).rgb;

    float grown = (1. - smoothstep(-.8, .8, d)) * step(.01, t) * wooden;
    float fresh = exp(min(d, 0.) / 46.);
    float growing = 1. - smoothstep(104.2, 105., t);
    vec3 body = w * mix(vec3(.9, .85, .79), vec3(1.), light) * (1. + .28 * fresh * growing) + w * ember * .22 * fresh * growing;

    float wave = smoothstep(0., 1., light * 2.2 - max(out_, 0.) / 430. * 1.2);
    float pool = 1. - smoothstep(140., 560., out_);      // lamplight, strongest at the bark
    vec3 ground = w * wave * inside.x * inside.y * pool * 1.3;
    col = mix(max(col, ground * (1. - wooden)), body, grown);

    // The cambium: the one thin living layer
    float alive = step(.01, t) * growing;
    float lit = 1. - smoothstep(0., 14., out_ * scale / dpr);
    col += ember * alive * lit * (.95 * exp(-d * d / 2.6) * wooden + .2 * exp(-max(d, 0.) / 16.) * max(step(0., d), 1. - wooden) * (1. - smoothstep(3., 9., r - t)));

    // One ring, found
    if (find > 0.) {
      float h = abs(r - find) / slope / dpr;
      float on = clamp(find, 0., 1.) * wooden;
      col = mix(col, col * .42, on) + ember * on * (1.25 * exp(-h * h / 3.2) + .28 * exp(-h / 13.));
    }
  }
  col = mix(vec3(.043, .027, .02), col, dim);
  // Keep the words readable where they sit
  float shade = portrait > .5 ? smoothstep(.42, .78, frag.y / res.y) * .9 : (1. - smoothstep(.2, .5, frag.x / res.x)) * .82;
  col = mix(col, vec3(.043, .027, .02), shade);

  float s = length(frag - seed.xy) / dpr;
  col += ember * seed.z * (exp(-s * s / 7.) * 1.2 + .3 * exp(-s / 14.));
  col += (hash(gl_FragCoord.xy) - .5) / 160.;
  o = vec4(col, 1.);
}`;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, k) => a + (b - a) * k;
const ease = (k) => k * k * (3 - 2 * k);

function image(src) {
  return new Promise((done, fail) => {
    const i = new Image();
    i.crossOrigin = 'anonymous';
    i.onload = () => done(i);
    i.onerror = () => fail(new Error(`couldn't load ${src}`));
    i.src = src;
  });
}

function program(gl) {
  const p = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  return p;
}

function texture(gl, unit, img, smooth) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, smooth ? gl.LINEAR : gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, smooth ? gl.LINEAR_MIPMAP_LINEAR : gl.NEAREST);
  if (smooth) gl.generateMipmap(gl.TEXTURE_2D);
}

// How close the camera sits, as a multiple of the final framing. It backs away until ring 60 and
// then holds still, so the last rings have to do the moving themselves.
const ZOOM = [[0, 9], [2, 9], [15, 4.6], [36, 1.75], [60, 1], [RINGS, 1]];
function zoom(t) {
  for (let i = 1; i < ZOOM.length; i++) {
    const [a, za] = ZOOM[i - 1], [b, zb] = ZOOM[i];
    if (t <= b) return Math.exp(mix(Math.log(za), Math.log(zb), clamp((t - a) / (b - a))));
  }
  return 1;
}

async function start() {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return;
  const small = Math.max(innerWidth, innerHeight) * devicePixelRatio < 1500;
  const prog = program(gl);
  const [wood, rings] = await Promise.all([image(small ? '/juniper/wood-small.webp' : '/juniper/wood.webp'), image('/juniper/rings.png')]);

  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(gl.getAttribLocation(prog, 'p'));
  gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
  texture(gl, 0, wood, true);
  texture(gl, 1, rings, false);
  const u = Object.fromEntries(['wood', 'rings', 'res', 'photo', 'center', 'at', 'scale', 't', 'light', 'find', 'dim', 'dpr', 'portrait', 'seed']
    .map((n) => [n, gl.getUniformLocation(prog, n)]));
  gl.uniform1i(u.wood, 0);
  gl.uniform1i(u.rings, 1);
  gl.uniform2f(u.photo, ...PHOTO);

  document.body.classList.remove('plain');

  const beats = [...document.querySelectorAll('.beat')].map((el) => ({
    el, words: el.firstElementChild,
    t: +el.dataset.t, light: +(el.dataset.light || 0), find: +(el.dataset.find || 0),
    dim: +(el.dataset.dim ?? 1), seed: +(el.dataset.seed ?? -1),
  }));
  const born = document.getElementById('born');
  let W, H, dpr, portrait, now = null, frame = 0, ringFound = +born.value - FIRST + 1;

  const measure = () => {
    W = canvas.clientWidth; H = canvas.clientHeight;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    portrait = matchMedia('(max-width: 52rem), (max-aspect-ratio: 1/1)').matches;
    for (const b of beats) { b.mid = b.el.offsetTop + b.el.offsetHeight / 2; b.tall = b.el.offsetHeight; }
    wake();
  };

  const target = () => {
    const y = scrollY + innerHeight / 2;
    let i = beats.findIndex((b) => b.mid > y);
    if (i < 0) i = beats.length;
    const a = beats[Math.max(i - 1, 0)], b = beats[Math.min(i, beats.length - 1)];
    const k = a === b ? 0 : clamp((y - a.mid) / (b.mid - a.mid));
    const s = {};
    for (const key of ['t', 'light', 'find', 'dim', 'seed']) s[key] = mix(a[key], b[key], key === 't' || key === 'seed' ? k : ease(k));
    return s;
  };

  const draw = () => {
    frame = 0;
    const to = target();
    to.ring = ringFound;
    if (!now || reduced.matches) now = { ...to };
    let moving = false;
    for (const key in to) {
      const gap = to[key] - now[key];
      if (Math.abs(gap) > .002) { now[key] += gap * .14; moving = true; } else now[key] = to[key];
    }

    const t = now.t;
    const fit = portrait ? Math.min(W * .45 / HALF[0], H * .3 / HALF[1]) : Math.min(W * .29 / HALF[0], H * .44 / HALF[1]);
    const scale = fit * Math.min(zoom(clamp(t, 0, RINGS)), 5.5 / fit) * mix(1, portrait ? 1.02 : .9, ease(now.light));
    const k = ease(clamp(t / 60));
    const at = portrait ? [W * .5, H * .36] : [W * .67, H * .5];

    // The seed drifts down to where the center will be, once at each end of the story
    let seed = [at[0], at[1], 0];
    const fall = (f, glow) => [at[0] + Math.sin(f * 5) * 26 * (1 - f), mix(H * .1, at[1], ease(clamp(f))), glow];
    if (t < 1.2) seed = fall(clamp(t + 2, 0, 2) / 2, (.35 + .65 * clamp((t + 2) * 2)) * clamp((1.2 - t) * 2));
    const home = now.seed + 1;
    if (now.dim < .02 && home > 0) {
      const f = clamp(now.seed);
      const x = W * .5 + Math.sin(f * 5) * 40 * (1 - f);
      seed = [x, mix(-20, H * .74, ease(f)), clamp(f * 6)];
    }

    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform2f(u.center, mix(PITH[0], MIDDLE[0], k), mix(PITH[1], MIDDLE[1], k));
    gl.uniform2f(u.at, at[0] * dpr, at[1] * dpr);
    gl.uniform1f(u.scale, scale * dpr);
    gl.uniform1f(u.t, clamp(t, 0, RINGS) + (t >= RINGS - .01 ? .04 : 0));
    gl.uniform1f(u.light, now.light);
    gl.uniform1f(u.find, now.find > .01 ? now.ring : 0);
    gl.uniform1f(u.dim, now.dim);
    gl.uniform1f(u.dpr, dpr);
    gl.uniform1f(u.portrait, portrait ? 1 : 0);
    gl.uniform3f(u.seed, seed[0] * dpr, seed[1] * dpr, seed[2]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // Words come up as they reach the middle and go as they leave it
    const y = scrollY + innerHeight / 2;
    for (const b of beats) {
      if (!b.words) continue;
      const off = Math.abs(y - b.mid) / innerHeight;
      b.words.style.opacity = b.find ? clamp(2.6 - off * 4) : clamp(2.3 - off * 4.6);
    }
    yearEl.textContent = FIRST - 1 + clamp(Math.floor(t + .001), 1, RINGS);
    yearEl.style.opacity = clamp((t - .6) * 3) * (1 - clamp(now.light * 4)) * (1 - clamp(now.find * 4)) * (now.t >= RINGS - .01 && y > beats.find((b) => b.light).mid ? 0 : 1);
    if (moving) wake();
  };
  const wake = () => { frame ||= requestAnimationFrame(draw); };

  const bornYear = document.getElementById('born-year'), said = document.getElementById('born-said');
  const say = () => {
    const y = +born.value, age = y - 1917;
    ringFound = y - FIRST + 1;
    bornYear.textContent = y;
    said.textContent = y === 2026 ? 'You got here for the last one.' : `The tree was about ${age}. It made this ring.`;
    wake();
  };
  born.addEventListener('input', say);
  say();

  addEventListener('scroll', wake, { passive: true });
  new ResizeObserver(measure).observe(document.body);
  addEventListener('resize', measure);
  document.fonts?.ready.then(measure);
  canvas.addEventListener('webglcontextlost', () => document.body.classList.add('plain'));
  measure();
}

start().catch((e) => { document.body.classList.add('plain'); console.error(e); });
