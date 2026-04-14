/* ===== A-FRAME COMPONENTS ===== */

AFRAME.registerComponent('memory-trigger', {
  schema: { elementId: { type: 'string' } },
  init: function () {
    this.el.dataset.memoryId = this.data.elementId;
  }
});

AFRAME.registerComponent('emerge-effect', {
  schema: {
    finalScale: { type: 'string', default: '1 1 1' },
    delay: { type: 'number', default: 0 }
  },
  init: function () {
    this.el.setAttribute('scale', '0 0 0');

    this.el.addEventListener('emerge', () => {
      setTimeout(() => {
        this.el.setAttribute('animation__scale', {
          property: 'scale', from: '0 0 0', to: this.data.finalScale,
          dur: 800, easing: 'easeOutBack'
        });
      }, this.data.delay);
    });

    this.el.addEventListener('reset-emerge', () => {
      this.el.removeAttribute('animation__scale');
      this.el.setAttribute('scale', '0 0 0');
    });
  }
});

AFRAME.registerComponent('pulse-ring', {
  schema: {
    color: { type: 'color', default: '#ffffff' },
    radius: { type: 'number', default: 0.06 }
  },
  init: function () {
    const ring = document.createElement('a-ring');
    ring.setAttribute('radius-inner', this.data.radius * 0.85);
    ring.setAttribute('radius-outer', this.data.radius);
    ring.setAttribute('material', `color: ${this.data.color}; opacity: 0.6; transparent: true; side: double`);
    ring.setAttribute('rotation', '-90 0 0');
    ring.setAttribute('position', '0 -0.01 0');
    ring.setAttribute('animation', 'property: scale; from: 0.8 0.8 0.8; to: 1.4 1.4 1.4; dur: 1500; dir: alternate; loop: true; easing: easeInOutSine');
    ring.setAttribute('animation__fade', 'property: material.opacity; from: 0.6; to: 0.15; dur: 1500; dir: alternate; loop: true; easing: easeInOutSine');
    this.el.appendChild(ring);

    const ring2 = document.createElement('a-ring');
    ring2.setAttribute('radius-inner', this.data.radius * 0.6);
    ring2.setAttribute('radius-outer', this.data.radius * 0.7);
    ring2.setAttribute('material', `color: ${this.data.color}; opacity: 0.3; transparent: true; side: double`);
    ring2.setAttribute('rotation', '-90 0 0');
    ring2.setAttribute('position', '0 -0.01 0');
    ring2.setAttribute('animation', 'property: scale; from: 1.2 1.2 1.2; to: 1.8 1.8 1.8; dur: 2000; dir: alternate; loop: true; easing: easeInOutSine');
    ring2.setAttribute('animation__fade', 'property: material.opacity; from: 0.3; to: 0.05; dur: 2000; dir: alternate; loop: true; easing: easeInOutSine');
    this.el.appendChild(ring2);
  }
});

AFRAME.registerComponent('tap-hint', {
  schema: {
    yOffset: { type: 'number', default: 0.18 }
  },
  init: function () {
    this.group = document.createElement('a-entity');
    this.group.setAttribute('position', `0 ${this.data.yOffset} 0`);
    this.group.setAttribute('look-at-camera', '');

    const dot = document.createElement('a-circle');
    dot.setAttribute('radius', '0.012');
    dot.setAttribute('material', 'color: #ffffff; opacity: 0.9; transparent: true; side: double');
    dot.setAttribute('animation', 'property: scale; from: 0.8 0.8 0.8; to: 1.3 1.3 1.3; dur: 800; dir: alternate; loop: true; easing: easeInOutSine');
    this.group.appendChild(dot);

    const label = document.createElement('a-text');
    label.setAttribute('value', 'TAP');
    label.setAttribute('align', 'center');
    label.setAttribute('color', '#ffffff');
    label.setAttribute('scale', '0.04 0.04 0.04');
    label.setAttribute('position', '0 -0.025 0');
    label.setAttribute('font', 'mozillavr');
    this.group.appendChild(label);

    this.group.setAttribute('visible', false);
    this.el.appendChild(this.group);
  },
  hide: function () {
    if (this.group) {
      this.group.removeAttribute('animation__bounce');
      this.group.setAttribute('visible', false);
    }
  },
  show: function () {
    if (this.group) {
      this.group.setAttribute('visible', true);
      this.group.setAttribute('animation__bounce', {
        property: 'position',
        from: `0 ${this.data.yOffset - 0.01} 0`,
        to: `0 ${this.data.yOffset + 0.01} 0`,
        dur: 1200,
        dir: 'alternate',
        loop: true,
        easing: 'easeInOutSine'
      });
    }
  }
});

AFRAME.registerComponent('avatar-3d', {
  schema: {
    initial: { type: 'string', default: '' },
    color: { type: 'color', default: '#E74C3C' },
    name: { type: 'string', default: '' },
    yOffset: { type: 'number', default: 0.22 }
  },
  init: function () {
    this.bubble = document.createElement('a-entity');
    this.bubble.setAttribute('position', `0 ${this.data.yOffset} 0.05`);
    this.bubble.setAttribute('scale', '0 0 0');
    this.bubble.setAttribute('look-at-camera', '');

    const circle = document.createElement('a-circle');
    circle.setAttribute('radius', '0.035');
    circle.setAttribute('material', `color: ${this.data.color}; side: double`);
    this.bubble.appendChild(circle);

    const border = document.createElement('a-ring');
    border.setAttribute('radius-inner', '0.033');
    border.setAttribute('radius-outer', '0.038');
    border.setAttribute('material', 'color: #ffffff; opacity: 0.9; transparent: true; side: double');
    this.bubble.appendChild(border);

    const text = document.createElement('a-text');
    text.setAttribute('value', this.data.initial);
    text.setAttribute('align', 'center');
    text.setAttribute('color', '#ffffff');
    text.setAttribute('scale', '0.055 0.055 0.055');
    text.setAttribute('position', '0 -0.005 0.001');
    text.setAttribute('font', 'mozillavr');
    this.bubble.appendChild(text);

    const nameTag = document.createElement('a-text');
    nameTag.setAttribute('value', this.data.name);
    nameTag.setAttribute('align', 'center');
    nameTag.setAttribute('color', '#ffffff');
    nameTag.setAttribute('scale', '0.035 0.035 0.035');
    nameTag.setAttribute('position', '0 -0.055 0');
    nameTag.setAttribute('font', 'mozillavr');
    this.bubble.appendChild(nameTag);

    this.el.appendChild(this.bubble);
    this.visible = false;
  },
  show: function () {
    if (this.visible) return;
    this.visible = true;
    this.bubble.setAttribute('animation__show', {
      property: 'scale', from: '0 0 0', to: '1 1 1',
      dur: 350, easing: 'easeOutBack'
    });
  },
  hide: function () {
    if (!this.visible) return;
    this.visible = false;
    this.bubble.removeAttribute('animation__show');
    this.bubble.setAttribute('scale', '0 0 0');
  }
});

AFRAME.registerComponent('look-at-camera', {
  init: function () {
    this._camPos = new THREE.Vector3();
  },
  tick: function () {
    if (!this.el.object3D.visible) return;
    const parent = this.el.object3D.parent;
    if (parent && parent.scale.x === 0) return;
    const camera = this.el.sceneEl.camera;
    if (!camera) return;
    camera.getWorldPosition(this._camPos);
    this.el.object3D.lookAt(this._camPos);
  }
});

AFRAME.registerComponent('float-particles', {
  schema: {
    count: { type: 'number', default: 20 },
    spread: { type: 'number', default: 0.5 }
  },
  init: function () {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(this.data.count * 3);
    const velocities = [];
    const spread = this.data.spread;

    for (let i = 0; i < this.data.count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 1] = Math.random() * spread * 0.6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.3;
      velocities.push({
        x: (Math.random() - 0.5) * 0.0003,
        y: 0.0002 + Math.random() * 0.0004,
        z: (Math.random() - 0.5) * 0.0002
      });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.008,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true
    });

    this.points = new THREE.Points(geometry, material);
    this.el.object3D.add(this.points);
    this.velocities = velocities;
    this.spread = spread;
  },
  tick: function () {
    if (!this.points) return;
    const positions = this.points.geometry.attributes.position.array;
    for (let i = 0; i < this.velocities.length; i++) {
      positions[i * 3] += this.velocities[i].x;
      positions[i * 3 + 1] += this.velocities[i].y;
      positions[i * 3 + 2] += this.velocities[i].z;
      if (positions[i * 3 + 1] > this.spread * 0.8) {
        positions[i * 3] = (Math.random() - 0.5) * this.spread;
        positions[i * 3 + 1] = -0.05;
        positions[i * 3 + 2] = (Math.random() - 0.5) * this.spread * 0.3;
      }
    }
    this.points.geometry.attributes.position.needsUpdate = true;
  }
});

/* ===== APP STATE ===== */

let postcardData = null;
let allPostcards = [];
let arSystem = null;
let arStarted = false;
let activeContributor = null;
let guidanceShown = false;
let photoWallVisible = false;
let tappedElements = new Set();

/* ===== DOM REFERENCES ===== */

const screens = {
  welcome: document.getElementById('welcome-screen'),
  tripSelect: document.getElementById('trip-select-screen'),
  loading: document.getElementById('loading-screen'),
  scan: document.getElementById('scan-screen'),
  hud: document.getElementById('ar-hud'),
  share: document.getElementById('share-modal')
};

const contributorCard = document.getElementById('contributor-card');
const guidanceToast = document.getElementById('ar-guidance');
const photoWall = document.getElementById('photo-wall');
let sceneEl = document.getElementById('ar-scene-sf');
let targetEl = document.getElementById('ar-target-sf');

/* ===== SCREEN MANAGEMENT ===== */

function showScreen(id) {
  const screen = screens[id];
  if (screen) screen.classList.add('visible');
}

function hideScreen(id) {
  const screen = screens[id];
  if (screen) screen.classList.remove('visible');
}

function hideAllScreens() {
  Object.values(screens).forEach(s => s.classList.remove('visible'));
}

/* ===== DATA LOADING ===== */

async function loadPostcardsCatalog() {
  const res = await fetch('data/postcards.json?v=' + Date.now());
  const data = await res.json();
  return data;
}

function clearARTargetChildren() {
  while (targetEl.firstChild) {
    targetEl.removeChild(targetEl.firstChild);
  }
}

function resetSessionUIState() {
  contributorCard.classList.remove('visible');
  activeContributor = null;
  photoWallVisible = false;
  photoWall.classList.remove('visible');
  stopWaveSound();
  photoWall.querySelectorAll('.spatial-video').forEach(v => {
    v.pause();
    v.currentTime = 0;
  });
  updateViewAllMemoriesVisibility();
  guidanceToast.classList.remove('visible');
  guidanceShown = false;
  tappedElements.clear();
}

function applyPostcard(pc) {
  postcardData = pc;
  document.getElementById('hud-city').textContent = pc.city;
  const hint = document.getElementById('scan-hint');
  if (hint) {
    hint.textContent = `Point your camera at the ${pc.city} postcard`;
  }
  const isNyc = pc.id === 'nyc-skyline';
  const nextScene = document.getElementById(isNyc ? 'ar-scene-nyc' : 'ar-scene-sf');
  const nextTarget = document.getElementById(isNyc ? 'ar-target-nyc' : 'ar-target-sf');
  document.querySelectorAll('.ar-trip-scene').forEach(s => s.classList.remove('is-active'));
  nextScene.classList.add('is-active');
  sceneEl = nextScene;
  targetEl = nextTarget;
  clearARTargetChildren();
  createARElements(pc);
  populatePhotoWall(pc);
  populateShareModal(pc);
  resetSessionUIState();
}

function populateTripCards(postcards) {
  const root = document.getElementById('trip-cards');
  if (!root) return;
  root.innerHTML = '';
  postcards.forEach(pc => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'trip-card';
    const cover = pc.selectorCover || pc.targetImage;
    btn.innerHTML = `
      <div class="trip-card-image-wrap">
        <img src="${cover}" alt="">
      </div>
      <div class="trip-card-body">
        <span class="trip-card-city">${pc.city}</span>
        <span class="trip-card-date">${pc.tripDate}</span>
      </div>
    `;
    btn.addEventListener('click', () => { void selectTripAndStartAR(pc); });
    root.appendChild(btn);
  });
}

async function selectTripAndStartAR(pc) {
  initAmbientAudio();
  applyPostcard(pc);
  hideScreen('welcome');
  hideScreen('tripSelect');
  await startAR();
}

/* ===== AR SCENE SETUP ===== */

function createARElements(postcard) {
  const particles = document.createElement('a-entity');
  particles.setAttribute('float-particles', 'count: 25; spread: 0.7');
  particles.setAttribute('position', '0 0 0.05');
  targetEl.appendChild(particles);

  postcard.elements.forEach((elem, index) => {
    const wrapper = document.createElement('a-entity');
    wrapper.setAttribute('position', elem.position);
    wrapper.setAttribute('memory-trigger', `elementId: ${elem.id}`);
    wrapper.setAttribute('emerge-effect', `finalScale: 1 1 1; delay: ${index * 300}`);
    wrapper.classList.add('ar-element');
    wrapper.id = `ar-elem-${elem.id}`;

    if (elem.type === 'gltf') {
      const model = document.createElement('a-gltf-model');
      model.setAttribute('src', `url(${elem.modelSrc})`);
      model.setAttribute('scale', elem.scale);
      model.setAttribute('rotation', elem.rotation || '0 0 0');
      wrapper.appendChild(model);
    } else if (elem.type === 'box') {
      if (elem.rotation) {
        wrapper.setAttribute('rotation', elem.rotation);
      }
      const box = document.createElement('a-box');
      const geo = elem.geometry || {};
      box.setAttribute('width', String(geo.width ?? 0.08));
      box.setAttribute('height', String(geo.height ?? 0.1));
      box.setAttribute('depth', String(geo.depth ?? 0.08));
      box.setAttribute('color', (elem.material && elem.material.color) || '#BDC3C7');
      box.setAttribute('shader', 'flat');
      wrapper.appendChild(box);
    }

    const ringColor = elem.pulseColor || (index === 0 ? '#E74C3C' : '#F39C12');
    wrapper.setAttribute('pulse-ring', `color: ${ringColor}; radius: 0.07`);

    targetEl.appendChild(wrapper);

    const tapY = elem.tapHintY != null ? elem.tapHintY : (index === 0 ? 0.15 : 0.12);
    try {
      wrapper.setAttribute('tap-hint', `yOffset: ${tapY}`);
      const c = elem.contributor;
      if (c) {
        wrapper.setAttribute('avatar-3d',
          `initial: ${c.initial}; color: ${c.avatarColor}; name: ${c.name}; yOffset: ${tapY + 0.06}`
        );
      }
    } catch (e) {
      console.warn('Could not setup contributor components for', elem.id, e);
    }
  });

}

function triggerEmerge() {
  targetEl.querySelectorAll('.ar-element').forEach(el => {
    el.emit('emerge');
  });
  setTimeout(() => {
    showAllTapHints();
  }, 1200);
}

function resetEmerge() {
  contributorCard.classList.remove('visible');
  activeContributor = null;
  hideAllAvatars();
  showAllTapHints();
  hidePhotoWall();
  guidanceToast.classList.remove('visible');
  guidanceShown = false;
  tappedElements.clear();
  targetEl.querySelectorAll('.ar-element').forEach(el => {
    el.emit('reset-emerge');
  });
  updateViewAllMemoriesVisibility();
}

/* ===== SCREEN-SPACE TAP DETECTION ===== */

function getElementScreenPosition(wrapperId) {
  const wrapper = document.getElementById(wrapperId);
  if (!wrapper || !wrapper.object3D) return null;

  const obj = wrapper.object3D;
  const worldPos = new THREE.Vector3();
  obj.getWorldPosition(worldPos);

  const camera = sceneEl.camera;
  if (!camera) return null;

  const projected = worldPos.clone().project(camera);

  const canvas = sceneEl.canvas;
  if (!canvas) return null;

  const x = (projected.x * 0.5 + 0.5) * canvas.clientWidth;
  const y = (-projected.y * 0.5 + 0.5) * canvas.clientHeight;

  const isBehindCamera = projected.z > 1;

  return isBehindCamera ? null : { x, y };
}

function handleARTap(touchX, touchY) {
  if (!postcardData || !postcardData.elements) return;

  const TAP_RADIUS = 90;
  let closest = null;
  let closestDist = TAP_RADIUS;

  postcardData.elements.forEach(elem => {
    const pos = getElementScreenPosition(`ar-elem-${elem.id}`);
    if (!pos) return;
    const dx = touchX - pos.x;
    const dy = touchY - pos.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < closestDist) {
      closestDist = dist;
      closest = elem.id;
    }
  });

  if (closest) {
    showContributorMemory(closest);
  }
}

const SHARE_MEMORY_CAPTION = 'do you remember this?';

function getShareableHeroSrc(postcard) {
  if (!postcard) return '';
  if (postcard.targetImage) return postcard.targetImage;
  const photos = postcard.tripPhotos || [];
  const first = photos.find(p => p.src && !/\.heic$/i.test(p.src));
  return first ? first.src : '';
}

function populateShareModal(postcard) {
  const img = document.getElementById('share-hero-img');
  const captionEl = document.getElementById('share-memory-caption');
  const src = getShareableHeroSrc(postcard);
  if (src) {
    img.src = src;
    img.alt = postcard.city ? `${postcard.city} memory` : 'Trip memory';
  } else {
    img.removeAttribute('src');
    img.alt = '';
  }
  if (captionEl) captionEl.textContent = SHARE_MEMORY_CAPTION;
}

function loadImageForShareCanvas(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    try {
      const abs = new URL(src, window.location.href);
      if (abs.origin !== window.location.origin) img.crossOrigin = 'anonymous';
    } catch (e) { /* relative path */ }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not load image'));
    img.src = src;
  });
}

function drawImageCover(ctx, img, x, y, w, h) {
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  if (!nw || !nh) return;
  const ir = nw / nh;
  const r = w / h;
  let sx, sy, sw, sh;
  if (ir > r) {
    sh = nh;
    sw = sh * r;
    sx = (nw - sw) / 2;
    sy = 0;
  } else {
    sw = nw;
    sh = sw / r;
    sx = 0;
    sy = (nh - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function canvasRoundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

async function buildShareMemoryCompositeBlob(imageSrc) {
  const img = await loadImageForShareCanvas(imageSrc);
  const W = 1080;
  const sidePad = 72;
  const topPad = 64;
  const captionBlock = 96;
  const innerW = W - sidePad * 2;
  const imgBlockH = Math.round(innerW * (209.373 / 300));
  const radius = 24;
  const H = topPad + imgBlockH + captionBlock + 48;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const grd = ctx.createLinearGradient(0, 0, 0, H);
  grd.addColorStop(0, '#0a66a5');
  grd.addColorStop(0.7663, '#7791b9');
  grd.addColorStop(1, '#7791b9');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, W, H);

  const x0 = sidePad;
  const y0 = topPad;

  ctx.save();
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x0, y0, innerW, imgBlockH, radius);
  } else {
    canvasRoundRectPath(ctx, x0, y0, innerW, imgBlockH, radius);
  }
  ctx.clip();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x0, y0, innerW, imgBlockH);
  drawImageCover(ctx, img, x0, y0, innerW, imgBlockH);
  ctx.restore();

  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x0 + 0.5, y0 + 0.5, innerW - 1, imgBlockH - 1, radius);
  } else {
    canvasRoundRectPath(ctx, x0 + 0.5, y0 + 0.5, innerW - 1, imgBlockH - 1, radius);
  }
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '500 40px Inter, system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(SHARE_MEMORY_CAPTION, W / 2, y0 + imgBlockH + captionBlock / 2);

  return new Promise(resolve => {
    canvas.toBlob(blob => resolve(blob), 'image/png', 0.92);
  });
}

/* ===== AR LIFECYCLE ===== */

async function startAR() {
  showScreen('loading');
  try {
    arSystem = sceneEl.systems['mindar-image-system'];
    await arSystem.start();
    arStarted = true;
    hideScreen('loading');
    showScreen('scan');
    updateViewAllMemoriesVisibility();
  } catch (err) {
    hideScreen('loading');
    showScreen('tripSelect');
    console.error('AR start failed:', err);
    alert('Could not start camera. Please allow camera access and try again.');
  }
}

async function stopAR() {
  if (arSystem && arStarted) {
    try { await arSystem.stop(); } catch (e) { console.warn('AR stop:', e); }
    arStarted = false;
  }
}

/* ===== CONTRIBUTOR MEMORY ===== */

function showContributorMemory(elementId) {
  const elem = postcardData.elements.find(e => e.id === elementId);
  if (!elem) return;

  if (activeContributor === elementId) {
    hideContributorCard();
    return;
  }

  tappedElements.add(elementId);
  guidanceToast.classList.remove('visible');

  hideAllAvatars();
  hideAllTapHints();

  const wrapper = document.getElementById(`ar-elem-${elementId}`);
  if (wrapper) {
    const avatarComp = wrapper.components['avatar-3d'];
    if (avatarComp) avatarComp.show();
    const tapComp = wrapper.components['tap-hint'];
    if (tapComp) tapComp.hide();
  }

  const c = elem.contributor;

  const avatarEl = document.getElementById('contributor-avatar');
  if (c.avatarSrc) {
    avatarEl.src = c.avatarSrc;
  }

  document.getElementById('contributor-name').textContent = c.caption;
  document.getElementById('contributor-text').textContent = c.text;

  const photosContainer = document.getElementById('contributor-photos');
  photosContainer.innerHTML = '';
  const photos = c.photos || (c.photo ? [c.photo] : []);
  photos.forEach(item => {
    const src = typeof item === 'string' ? item : item.src;
    const typeVideo = (typeof item === 'object' && item.type === 'video') ||
      /\.(mov|mp4|webm)$/i.test(src);
    if (typeVideo) {
      const v = document.createElement('video');
      v.className = 'contributor-photo contributor-video';
      v.src = src;
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', '');
      v.preload = 'metadata';
      photosContainer.appendChild(v);
      v.play().catch(() => {});
    } else {
      const img = document.createElement('img');
      img.className = 'contributor-photo';
      img.src = src;
      img.alt = 'Trip memory';
      photosContainer.appendChild(img);
    }
  });

  contributorCard.classList.add('visible');
  activeContributor = elementId;
}

function hideContributorCard() {
  contributorCard.querySelectorAll('.contributor-video').forEach(v => {
    v.pause();
    v.currentTime = 0;
  });
  contributorCard.classList.remove('visible');
  hideAllAvatars();
  showAllTapHints();
  activeContributor = null;

  if (!postcardData) return;
  if (tappedElements.size >= postcardData.elements.length) {
    guidanceToast.classList.remove('visible');
  } else {
    guidanceToast.classList.add('visible');
  }
  updateViewAllMemoriesVisibility();
}

function hideAllAvatars() {
  targetEl.querySelectorAll('.ar-element').forEach(el => {
    const comp = el.components['avatar-3d'];
    if (comp) comp.hide();
  });
}

function hideAllTapHints() {
  targetEl.querySelectorAll('.ar-element').forEach(el => {
    const comp = el.components['tap-hint'];
    if (comp) comp.hide();
  });
}

function showAllTapHints() {
  targetEl.querySelectorAll('.ar-element').forEach(el => {
    const comp = el.components['tap-hint'];
    if (comp) comp.show();
  });
}

/* ===== GUIDANCE ===== */

function showGuidance() {
  if (guidanceShown) return;
  guidanceShown = true;

  const icon = guidanceToast.querySelector('.guidance-icon');
  const text = guidanceToast.querySelector('.guidance-text');
  icon.src = 'assets/onboarding/tap-icon.svg';
  text.innerHTML = 'Tap the objects to view<br>memories shared by friends';
  text.style.width = '';

  guidanceToast.classList.add('visible');
}

/* ===== SHARE ===== */

function showShareModal() {
  showScreen('share');
}

function hideShareModal() {
  hideScreen('share');
}

async function sharePostcard() {
  const caption = SHARE_MEMORY_CAPTION;
  const src = getShareableHeroSrc(postcardData);
  if (!src) {
    alert('No image available to share for this trip.');
    return;
  }

  const btn = document.getElementById('btn-share');
  const label = btn && btn.querySelector('.btn-share-label');
  const originalLabel = label ? label.textContent : '';
  const setBusy = (on) => {
    if (btn) btn.disabled = on;
    if (label) label.textContent = on ? 'Preparing…' : originalLabel;
  };

  try {
    setBusy(true);
    const blob = await buildShareMemoryCompositeBlob(src);
    if (!blob) throw new Error('Could not create share image');

    const file = new File([blob], 'relive-memory.png', { type: 'image/png' });
    const sharePayload = { files: [file], text: caption, title: 'Relive' };

    if (navigator.share) {
      const canFiles = !navigator.canShare || navigator.canShare({ files: [file] });
      if (canFiles) {
        try {
          await navigator.share(sharePayload);
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
          try {
            await navigator.share({ files: [file], title: 'Relive' });
            return;
          } catch (err2) {
            if (err2 && err2.name === 'AbortError') return;
          }
        }
      }
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'relive-memory.png';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);

    window.open(`https://wa.me/?text=${encodeURIComponent(caption)}`, '_blank', 'noopener,noreferrer');
    alert('Your memory image was saved. In WhatsApp, attach relive-memory.png from your downloads or photos.');
  } catch (e) {
    console.warn('Share failed:', e);
    window.open(`https://wa.me/?text=${encodeURIComponent(`${caption}\n\n${window.location.href}`)}`, '_blank', 'noopener,noreferrer');
  } finally {
    setBusy(false);
  }
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('btn-share');
    if (!btn) return;
    const label = btn.querySelector('.btn-share-label');
    const original = label ? label.textContent : '';
    if (label) label.textContent = 'Copied!';
    setTimeout(() => { if (label) label.textContent = original; }, 2000);
  }).catch(() => {
    alert(text);
  });
}

/* ===== AMBIENT AUDIO ===== */

let audioCtx = null;
let waveGain = null;

function initAmbientAudio() {
  if (audioCtx) return;
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const bufferSize = 2 * audioCtx.sampleRate;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = data[i];
      data[i] *= 3.5;
    }

    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400;

    waveGain = audioCtx.createGain();
    waveGain.gain.value = 0;

    const lfo = audioCtx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.12;

    const lfoAmp = audioCtx.createGain();
    lfoAmp.gain.value = 0.03;

    lfo.connect(lfoAmp);
    lfoAmp.connect(waveGain.gain);

    source.connect(filter);
    filter.connect(waveGain);
    waveGain.connect(audioCtx.destination);
    source.start();
    lfo.start();
  } catch (e) {
    console.warn('Ambient audio not available:', e);
  }
}

function startWaveSound() {
  if (!audioCtx || !waveGain) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  waveGain.gain.cancelScheduledValues(audioCtx.currentTime);
  waveGain.gain.setValueAtTime(waveGain.gain.value, audioCtx.currentTime);
  waveGain.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 2);
}

function stopWaveSound() {
  if (!audioCtx || !waveGain) return;
  waveGain.gain.cancelScheduledValues(audioCtx.currentTime);
  waveGain.gain.setValueAtTime(waveGain.gain.value, audioCtx.currentTime);
  waveGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.5);
}

/* ===== PHOTO WALL ===== */

function populatePhotoWall(postcard) {
  const container = document.getElementById('photo-wall-grid');
  container.innerHTML = '';

  const media = postcard.tripPhotos || [];
  const configs = [
    { ry: -3, rx: 2, tz: 12, floatY: 4, dur: 5, delay: 0.15 },
    { ry: 2.5, rx: -1.5, tz: 8, floatY: 3, dur: 6.5, delay: 0.3 },
    { ry: 1, rx: 2.5, tz: 15, floatY: 5, dur: 5.5, delay: 0.45 },
    { ry: -2, rx: -1, tz: 6, floatY: 3.5, dur: 7, delay: 0.6 },
    { ry: 2, rx: 1.5, tz: 10, floatY: 4.5, dur: 6, delay: 0.75 },
    { ry: -1.5, rx: 2, tz: 14, floatY: 3, dur: 5.8, delay: 0.9 },
    { ry: 1.5, rx: -2, tz: 11, floatY: 4, dur: 6.2, delay: 1.05 },
    { ry: -2.5, rx: 1, tz: 9, floatY: 3.5, dur: 5.4, delay: 1.2 },
  ];

  media.forEach((item, i) => {
    const cfg = configs[i % configs.length];
    const wrapper = document.createElement('div');
    wrapper.className = 'spatial-photo';
    wrapper.style.transform = `rotateY(${cfg.ry}deg) rotateX(${cfg.rx}deg) translateZ(${cfg.tz}px)`;
    wrapper.style.setProperty('--delay', `${cfg.delay}s`);

    let el;
    if (item.type === 'video') {
      el = document.createElement('video');
      el.className = 'spatial-img spatial-video';
      el.src = item.src;
      el.muted = true;
      el.loop = true;
      el.playsInline = true;
      el.setAttribute('playsinline', '');
      el.setAttribute('webkit-playsinline', '');
      el.preload = 'metadata';
    } else {
      el = document.createElement('img');
      el.className = 'spatial-img';
      el.src = item.src;
      el.alt = item.caption || '';
    }

    el.style.setProperty('--dur', `${cfg.dur}s`);
    el.style.setProperty('--float-y', `${cfg.floatY}px`);

    wrapper.appendChild(el);
    container.appendChild(wrapper);
  });
}

function showPhotoWall() {
  if (photoWallVisible) return;
  photoWallVisible = true;
  photoWall.classList.add('visible');
  updateViewAllMemoriesVisibility();
  hideAllTapHints();
  startWaveSound();
  photoWall.querySelectorAll('.spatial-video').forEach(v => {
    v.play().catch(() => {});
  });
}

function hidePhotoWall() {
  if (!photoWallVisible) return;
  photoWallVisible = false;
  photoWall.classList.remove('visible');
  if (!activeContributor) showAllTapHints();
  stopWaveSound();
  photoWall.querySelectorAll('.spatial-video').forEach(v => {
    v.pause();
    v.currentTime = 0;
  });
  updateViewAllMemoriesVisibility();
}

/* ===== VIEW ALL MEMORIES BUTTON ===== */

const viewAllBtn = document.getElementById('btn-view-all');

function updateViewAllMemoriesVisibility() {
  if (!viewAllBtn) return;
  const show =
    arStarted &&
    postcardData &&
    screens.hud.classList.contains('visible') &&
    !photoWallVisible;
  viewAllBtn.classList.toggle('visible', show);
}

/* ===== EVENT WIRING ===== */

function bindEvents() {
  document.getElementById('btn-choose-trip').addEventListener('click', () => {
    hideScreen('welcome');
    showScreen('tripSelect');
  });

  document.getElementById('btn-back-trip-select').addEventListener('click', () => {
    hideScreen('tripSelect');
    showScreen('welcome');
  });

  document.getElementById('btn-back-scan').addEventListener('click', async () => {
    hideScreen('scan');
    await stopAR();
    clearARTargetChildren();
    resetSessionUIState();
    showScreen('tripSelect');
  });

  document.getElementById('btn-back-ar').addEventListener('click', async () => {
    hideScreen('hud');
    hideContributorCard();
    hidePhotoWall();
    await stopAR();
    hideScreen('scan');
    clearARTargetChildren();
    resetSessionUIState();
    showScreen('tripSelect');
  });

  document.getElementById('btn-close-share').addEventListener('click', () => hideShareModal());
  document.querySelector('.share-backdrop').addEventListener('click', () => hideShareModal());
  document.getElementById('btn-share').addEventListener('click', () => sharePostcard());

  document.getElementById('btn-close-contributor').addEventListener('click', () => hideContributorCard());

  document.getElementById('btn-view-all').addEventListener('click', () => {
    showPhotoWall();
  });

  document.getElementById('btn-close-wall').addEventListener('click', () => {
    hidePhotoWall();
  });

  document.getElementById('btn-share-wall').addEventListener('click', () => {
    hidePhotoWall();
    showShareModal();
  });

  document.addEventListener('touchstart', (e) => {
    if (!arStarted || activeContributor || photoWallVisible) return;
    if (!screens.hud.classList.contains('visible')) return;
    if (e.target.closest('button, a, .btn-secondary')) return;
    const touch = e.touches[0];
    handleARTap(touch.clientX, touch.clientY);
  }, { passive: true });

  function isActiveSceneTarget(entityEl) {
    const s = entityEl.closest('.ar-trip-scene');
    return !!(s && s.classList.contains('is-active'));
  }

  function handleTargetFound(e) {
    if (!isActiveSceneTarget(e.target)) return;
    hideScreen('scan');
    showScreen('hud');
    triggerEmerge();
    showGuidance();
    updateViewAllMemoriesVisibility();
  }

  function handleTargetLost(e) {
    if (!isActiveSceneTarget(e.target)) return;
    hideScreen('hud');
    hideContributorCard();
    hidePhotoWall();
    showScreen('scan');
    resetEmerge();
  }

  document.getElementById('ar-target-sf').addEventListener('targetFound', handleTargetFound);
  document.getElementById('ar-target-nyc').addEventListener('targetFound', handleTargetFound);
  document.getElementById('ar-target-sf').addEventListener('targetLost', handleTargetLost);
  document.getElementById('ar-target-nyc').addEventListener('targetLost', handleTargetLost);
}

/* ===== INIT ===== */

async function init() {
  try {
    const data = await loadPostcardsCatalog();
    allPostcards = data.postcards || [];
    populateTripCards(allPostcards);
  } catch (err) {
    console.error('Failed to load postcard data:', err);
  }
  bindEvents();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
