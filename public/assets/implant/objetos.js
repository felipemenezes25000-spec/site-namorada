import * as T from './three.module.min.js';

const { sin, cos, abs, PI, min, max, exp } = Math;
const tau = 2 * PI;
const clamp = (x, a = 0, b = 1) => min(b, max(a, x));
const smooth = (x) => {
  x = clamp(x);
  return x * x * (3 - 2 * x);
};
const mix = (a, b, t) => a + (b - a) * t;
const steel = (color, roughness) =>
  new T.MeshStandardMaterial({ color, roughness, metalness: 0.96 });
function mesh(parent, g, m, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(g, m);
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}
function turned(parent, profile, mat, n = 64) {
  return mesh(
    parent,
    new T.LatheGeometry(
      profile.map((p) => new T.Vector2(...p)),
      n,
    ),
    mat,
  );
}

// Radiance of a small photographic studio. Half floats preserve bright strips
// in the metal after the renderer filters this panorama for rough surfaces.
function studio() {
  const w = 256,
    h = 128,
    data = new Uint16Array(w * h * 4);
  const boxes = [
    [-2.9, 0.12, 0.18, 0.65, 3.7],
    [-1.75, 0.36, 0.31, 0.61, 4.1],
    [-0.73, 0.02, 0.14, 0.72, 6.1],
    [0.42, 0.34, 0.19, 0.89, 5.3],
    [1.32, 0.21, 0.08, 0.74, 1.4],
    [2.51, 0.42, 0.42, 0.61, 4.4],
  ];
  for (let j = 0; j < h; j++) {
    const el = PI * ((j + 0.5) / h - 0.5);
    for (let i = 0; i < w; i++) {
      const a = tau * ((i + 0.5) / w - 0.5);
      let l =
        0.024 +
        0.16 * smooth(el + 0.12) +
        2.4 * smooth((el - 0.58) / 0.86) +
        0.73 * smooth((-el - 0.19) / 0.83);
      for (const [u, v, b, c, p] of boxes) {
        l += p * smooth((1 - abs(a - u) / b) * 6) * smooth((1 - abs(el - v) / c) * 6);
      }
      const k = (j * w + i) * 4;
      data[k] = T.DataUtils.toHalfFloat(l * (0.82 + 0.18 * smooth(el + 0.72)));
      data[k + 1] = T.DataUtils.toHalfFloat(l + 0.028);
      data[k + 2] = T.DataUtils.toHalfFloat(l * 0.96 + 0.018);
      data[k + 3] = T.DataUtils.toHalfFloat(1);
    }
  }
  const map = new T.DataTexture(data, w, h, T.RGBAFormat, T.HalfFloatType);
  map.mapping = T.EquirectangularReflectionMapping;
  map.needsUpdate = true;
  return map;
}

// Two intersecting helical grooves around the cylindrical grip. Bake into
// tangent space so minification filters remove aliasing on small screens.
function knurl() {
  const size = 128,
    pixels = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const a = cos((tau * (x + y)) / size),
        b = cos((tau * (x - y)) / size);
      const u = 0.62 * (a + b),
        v = 0.62 * (a - b),
        s = 127 / Math.hypot(u, v, 1);
      const k = (y * size + x) * 4;
      pixels[k] = 128 + s * u;
      pixels[k + 1] = 128 + s * v;
      pixels[k + 2] = 128 + s;
      pixels[k + 3] = 255;
    }
  const texture = new T.DataTexture(pixels, size, size);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.repeat.set(14, 40);
  texture.magFilter = T.LinearFilter;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function lookingGlass() {
  // The mirror sees long rectangular lights in front of it. Intersection
  // with the light plane varies across the disk, even in orthographic view.
  return new T.ShaderMaterial({
    vertexShader: `
      varying vec3 n,p;
      varying vec2 loc;
      void main() {
        vec4 pos=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;
        p=pos.xyz;
        loc=position.xy;
        gl_Position=projectionMatrix*pos;
      }`,
    fragmentShader: `
      varying vec3 n,p;
      varying vec2 loc;
      void main(){
        vec3 ray=reflect(vec3(0.,0.,-1.),normalize(n));
        vec2 v=p.xy+1.68*ray.xy/max(.72,ray.z);
        float u=dot(v,vec2(.83,-.56));
        float k=dot(v,vec2(.56,.83));
        float wide=smoothstep(-.70,-.19,u)*(1.-smoothstep(.45,.61,u));
        float strip=1.-smoothstep(.04,.12,abs(u-.88));
        float fill=1.-smoothstep(.36,1.33,abs(u+1.72));
        float glow=.33+.31*cos(k*.96)+.26*sin(1.76*u)+.16*ray.z;
        vec3 col=mix(vec3(.081,.179,.165),vec3(.83,.99,1.),glow);
        col+=vec3(1.0,.974,.89)*(wide*1.54+strip*.73+fill*.69);
        col*=1.-.32*smoothstep(.984,1.054,length(loc));
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

function makeMirror() {
  const object = new T.Group(),
    head = new T.Group();
  const chrome = steel(0xe1e6e6, 0.155),
    satin = steel(0xd7dede, 0.29);
  const dark = steel(0x344643, 0.33),
    brass = steel(0xd2b480, 0.205);
  const grip = steel(0xd4dbd9, 0.36);
  grip.normalMap = knurl();
  // Fluted butt, milled grip, taper and removable threaded collar.
  turned(
    object,
    [
      [0, -4.06],
      [0.12, -4.06],
      [0.174, -4.04],
      [0.197, -3.99],
      [0.197, -3.89],
      [0.185, -3.87],
      [0.185, -3.82],
      [0.192, -3.81],
      [0.192, -3.71],
      [0.18, -3.68],
      [0, -3.68],
    ],
    chrome,
  );
  mesh(object, new T.CylinderGeometry(0.181, 0.181, 3.05, 64), grip, 0, -2.16);
  turned(
    object,
    [
      [0, -0.65],
      [0.18, -0.65],
      [0.199, -0.632],
      [0.199, -0.535],
      [0.178, -0.519],
      [0.178, -0.465],
      [0.196, -0.446],
      [0.196, -0.38],
      [0.177, -0.36],
      [0.167, -0.31],
      [0.167, 0.22],
      [0.151, 0.284],
      [0.143, 0.29],
      [0.143, 0.46],
      [0.129, 0.48],
      [0.103, 0.48],
      [0.103, 0.64],
      [0.088, 0.662],
      [0.066, 0.665],
      [0, 0.665],
    ],
    chrome,
  );
  for (const y of [-3.845, -0.49, 0.336]) {
    const r = y < -1 ? 0.187 : y < 0 ? 0.18 : 0.146;
    mesh(object, new T.CylinderGeometry(r, r, 0.046, 64), brass, 0, y);
  }
  for (const y of [-0.24, -0.175, -0.11, 0.575]) {
    mesh(object, new T.TorusGeometry(y > 0 ? 0.103 : 0.167, 0.009, 8, 48), dark, 0, y).rotation.x =
      PI / 2;
  }
  const neck = new T.CatmullRomCurve3(
    [
      [0, 0.64, 0],
      [0, 1.26, 0],
      [0, 1.52, -0.07],
      [0, 1.77, -0.14],
      [0, 2.07, -0.16],
    ].map((v) => new T.Vector3(...v)),
  );
  mesh(object, new T.TubeGeometry(neck, 32, 0.062, 20, false), chrome);
  head.position.set(0, 2.88, -0.16);
  object.add(head);
  // Lathed shell with rolled rim and recessed front-surface mirror.
  turned(
    head,
    [
      [0, -0.152],
      [0.46, -0.148],
      [0.93, -0.105],
      [1.078, -0.086],
      [1.127, -0.073],
      [1.158, -0.042],
      [1.166, 0.008],
      [1.166, 0.091],
      [1.158, 0.122],
      [1.137, 0.148],
      [1.115, 0.157],
      [1.084, 0.157],
      [1.068, 0.148],
      [1.056, 0.125],
      [1.056, 0.08],
      [0, 0.08],
    ],
    chrome,
    112,
  ).rotation.x = PI / 2;
  mesh(head, new T.TorusGeometry(1.049, 0.016, 12, 112), dark, 0, 0, 0.106);
  mesh(head, new T.CircleGeometry(1.045, 112), lookingGlass(), 0, 0, 0.11);
  mesh(head, new T.CylinderGeometry(0.432, 0.432, 0.026, 80), satin, 0, 0, -0.151).rotation.x =
    PI / 2;
  mesh(head, new T.TorusGeometry(0.413, 0.012, 10, 80), brass, 0, 0, -0.167);
  object.rotation.z = -0.79;
  return {
    object,
    pose(t) {
      head.rotation.y = -0.21 + 1.32 * t;
      object.rotation.z = -0.79 + 0.21 * t;
    },
  };
}

// Cross sections of an incisor shade tab from cervical contour to incisal
// edge. Facial lobes soften towards the translucent-looking edge.
function tab() {
  const profile = new T.CatmullRomCurve3(
    [
      [0.001, 0, 0.001],
      [0.181, 0.036, 0.11],
      [0.273, 0.127, 0.163],
      [0.315, 0.265, 0.183],
      [0.354, 0.56, 0.156],
      [0.356, 0.803, 0.112],
      [0.34, 0.91, 0.074],
      [0.275, 0.967, 0.049],
      [0.133, 0.986, 0.027],
      [0.001, 0.99, 0.001],
    ].map((v) => new T.Vector3(...v)),
  ).getPoints(36);
  const pos = [],
    tints = [],
    idx = [],
    n = 52;
  profile.forEach(({ x: w, y, z: d }, j) => {
    for (let k = 0; k < n; k++) {
      const a = (k * tau) / n,
        u = cos(a),
        v = sin(a);
      const r = (abs(u) ** 2.61 + abs(v) ** 2.61) ** (-1 / 2.61);
      const x = u * w * r + 0.012 * y * y;
      const lobe = 0.009 * cos(x * 21) * smooth(y * 3) * smooth((1 - y) * 6);
      const z = (v * d * r + lobe * v * v) * (0.98 + 0.14 * v) + 0.046 * y * y;
      pos.push(x, y - 0.018 * u * u * smooth(y) * w, z);
      const tint = new T.Color(0xdbc3a0)
        .lerp(new T.Color(0xfffefa), smooth(y * 1.93))
        .lerp(new T.Color(0xedefed), smooth((y - 0.78) * 4.9));
      tints.push(tint.r, tint.g, tint.b);
      if (j) {
        const a = (j - 1) * n + k,
          b = (j - 1) * n + ((k + 1) % n);
        idx.push(a, a + n, b, b, a + n, b + n);
      }
    }
  });
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(tints, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function makeFan() {
  const object = new T.Group(),
    crown = tab(),
    arms = [];
  const chrome = steel(0xe9ebed, 0.25),
    gold = steel(0xdab684, 0.26);
  const pivot = steel(0x4c5858, 0.32);
  const shape = new T.Shape();
  shape.moveTo(-0.129, 0);
  shape.absarc(0, 0, 0.129, PI, tau);
  shape.lineTo(0.121, 1.94);
  shape.lineTo(0.065, 2.12);
  shape.lineTo(0.065, 2.84);
  shape.lineTo(-0.065, 2.84);
  shape.lineTo(-0.065, 2.12);
  shape.lineTo(-0.121, 1.94);
  shape.closePath();
  const bar = new T.ExtrudeGeometry(shape, {
    depth: 0.039,
    bevelThickness: 0.013,
    bevelSize: 0.013,
    bevelSegments: 3,
  });
  const sleeve = new T.CylinderGeometry(0.087, 0.087, 0.213, 32);
  const shades = [0xfffef8, 0xfff6e3, 0xfaeacf, 0xf3dcb8, 0xe8cc9e, 0xdcb689, 0xcc9f71];
  shades.forEach((color, i) => {
    const arm = new T.Group();
    object.add(arm);
    arms.push(arm);
    arm.position.z = (i - 3) * 0.073;
    mesh(arm, bar, chrome, 0, 0, -0.0195);
    mesh(arm, sleeve, gold, 0, 2.574);
    mesh(
      arm,
      crown,
      new T.MeshPhysicalMaterial({
        color,
        vertexColors: true,
        roughness: 0.29,
        clearcoat: 0.26,
        clearcoatRoughness: 0.18,
        ior: 1.54,
      }),
      0,
      2.65,
    );
  });
  mesh(object, new T.CylinderGeometry(0.206, 0.206, 0.56, 64), pivot).rotation.x = PI / 2;
  for (const s of [-1, 1]) {
    mesh(
      object,
      new T.CylinderGeometry(0.249, 0.249, 0.043, 64),
      chrome,
      0,
      0,
      0.279 * s,
    ).rotation.x = PI / 2;
    mesh(object, new T.TorusGeometry(0.195, 0.019, 12, 64), gold, 0, 0, 0.309 * s);
    mesh(
      object,
      new T.CylinderGeometry(0.147, 0.147, 0.032, 48),
      pivot,
      0,
      0,
      0.308 * s,
    ).rotation.x = PI / 2;
    mesh(
      object,
      new T.CylinderGeometry(0.078, 0.078, 0.036, 6),
      chrome,
      0,
      0,
      0.324 * s,
    ).rotation.x = PI / 2;
  }
  object.position.y = -1.69;
  return {
    object,
    pose(t) {
      arms.forEach((a, i) => {
        a.rotation.z = (3 - i) * mix(0.268, 0.405, t);
      });
    },
  };
}

export function mount(container, key) {
  if (key !== 'cor' && key !== 'espelho') throw new Error('Objeto desconhecido');
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  if (!context) throw new Error('WebGL 2 indisponível');
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor(0, 0);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.1, 40);
  camera.position.z = 14;
  scene.environment = studio();
  scene.environmentIntensity = 0.77;
  const fan = key === 'cor';
  const { object, pose } = fan ? makeFan() : makeMirror();
  const axis = new T.Group();
  axis.add(object);
  scene.add(axis);
  for (const [color, power, x, y, z] of [
    [0xfff9ef, 1.63, -4, 5, 5],
    [0xeaffff, 0.64, 4, 1, 2],
    [0xffeccc, 2.4, 2, 3, -4],
  ]) {
    const lamp = new T.DirectionalLight(color, power);
    lamp.position.set(x, y, z);
    scene.add(lamp);
  }
  canvas.style.cssText =
    'display:block;width:100%;height:100%;cursor:grab;touch-action:pinch-zoom;outline-offset:-4px';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute(
    'aria-label',
    (fan ? 'Escala de cor dental' : 'Espelho odontológico') +
      ' em 3D. Arraste ou use as setas para girar. Tecla Home para reiniciar.',
  );
  canvas.tabIndex = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const on = (el, type, fn) => el.addEventListener(type, fn, { signal: events.signal });
  const start = fan ? -0.13 : -0.08;
  let yaw = start,
    pitch = 0.14,
    step = 0;
  let y = reduce.matches ? yaw : yaw - 0.37,
    x = reduce.matches ? pitch : 0.31,
    t = 0;
  let dead = false,
    drag = null,
    visible = true,
    frame = 0,
    last = 0,
    w = 1,
    h = 1;
  function schedule() {
    if (!dead && visible && !document.hidden && !frame) frame = requestAnimationFrame(draw);
  }
  function draw(time) {
    frame = 0;
    if (dead || !visible || document.hidden) return;
    const dt = last ? clamp((time - last) / 1000, 0.001, 0.056) : 0.016;
    last = time;
    function ease(a, b, rate) {
      if (reduce.matches || abs(a - b) < 0.0006) return b;
      return mix(a, b, 1 - exp(-rate * dt));
    }
    y = drag ? yaw : ease(y, yaw, 9);
    x = drag ? pitch : ease(x, pitch, 9);
    t = ease(t, step, 6);
    pose(t);
    axis.rotation.set(x, y, 0, 'YXZ');
    const aspect = w / h;
    const fit = fan
      ? max(5.13, mix(6.85, 8.34, t) / aspect)
      : max(mix(8.07, 9.14, t), 7.26 / aspect);
    camera.top = fit / 2;
    camera.bottom = -camera.top;
    camera.right = (aspect * fit) / 2;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    if (x !== pitch || y !== yaw || t !== step) schedule();
    else last = 0;
  }
  function resize() {
    w = max(container.clientWidth, 1);
    h = max(container.clientHeight, 1);
    renderer.setPixelRatio(min(2, devicePixelRatio || 1, 1400 / max(w, h)));
    renderer.setSize(w, h, false);
    schedule();
  }
  function rotate(dir) {
    yaw += (Math.sign(dir) * PI) / 7;
    schedule();
  }
  function setStep(n) {
    if (n !== 0 && n !== 1) return;
    step = n;
    yaw = start;
    pitch = 0.14;
    schedule();
  }
  const ro = new ResizeObserver(resize);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  on(document, 'visibilitychange', schedule);
  on(reduce, 'change', schedule);
  on(canvas, 'webglcontextrestored', schedule);
  on(canvas, 'pointerdown', (e) => {
    if (drag || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    yaw = y;
    pitch = x;
  });
  on(canvas, 'pointermove', (e) => {
    if (e.pointerId !== drag?.id) return;
    yaw += (tau * (e.clientX - drag.x)) / w;
    pitch = clamp(pitch + (PI * (e.clientY - drag.y)) / h, -1.33, 1.33);
    drag.x = e.clientX;
    drag.y = e.clientY;
    schedule();
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    on(canvas, type, (e) => {
      if (e.pointerId === drag?.id) {
        drag = null;
        canvas.style.cursor = 'grab';
        schedule();
      }
    });
  on(canvas, 'keydown', (e) => {
    if (e.key === 'Home') setStep(0);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
      rotate(e.key === 'ArrowLeft' ? -1 : 1);
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      pitch = clamp(pitch + (e.key === 'ArrowUp' ? -0.2 : 0.2), -1.33, 1.33);
      schedule();
    } else return;
    e.preventDefault();
    e.stopPropagation();
  });
  function destroy() {
    if (dead) return;
    dead = true;
    events.abort();
    ro.disconnect();
    io.disconnect();
    cancelAnimationFrame(frame);
    const geometries = new Set(),
      materials = new Set();
    scene.traverse((o) => {
      if (o.isMesh) {
        geometries.add(o.geometry);
        materials.add(o.material);
      }
    });
    for (const g of geometries) g.dispose();
    for (const m of materials) {
      m.normalMap?.dispose();
      m.dispose();
    }
    scene.environment.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  }
  try {
    resize();
    cancelAnimationFrame(frame);
    draw(performance.now());
    container.appendChild(canvas);
    ro.observe(container);
    io.observe(container);
  } catch (e) {
    destroy();
    throw e;
  }
  return { destroy, rotate, setStep };
}
