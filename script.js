/* ============================================================
   FOR MY BEAUTIFUL GIRL — interactions & animation choreography
   ============================================================ */

(() => {
  'use strict';

  /* ---------- element refs ---------- */
  const sceneIntro   = document.getElementById('scene-intro');
  const sceneBloom   = document.getElementById('scene-bloom');
  const openHeartBtn = document.getElementById('openHeartBtn');
  const messageBtn   = document.getElementById('messageBtn');
  const closeMsgBtn  = document.getElementById('closeMessageBtn');
  const messageCard  = document.getElementById('messageCard');
  const messageBody  = document.getElementById('messageBody');
  const bloomText    = document.getElementById('bloomText');
  const flowerWrap   = document.getElementById('flowerWrap');
  const outerLayer   = document.getElementById('outerLayer');
  const innerLayer   = document.getElementById('innerLayer');
  const centerDots   = document.getElementById('centerDots');
  const ambience     = document.getElementById('ambience');
  const starsHost    = document.getElementById('stars');

  /* ---------- your personal message ----------
     Edit the text below any time to make it your own. */
  const romanticMessage =
`You are the softest place my mind goes to rest.
Every little thing about you — your laugh, your quiet, the way you notice things —
has slowly, gently made a home inside me.

This flower took a moment to bloom.
My love for you has been blooming since the day I met you,
and it hasn't stopped since.

Thank you for being mine. I love you.`;

  /* ------------------------------------------------------------
     STAR FIELD (ambient background)
  ------------------------------------------------------------ */
  function buildStars(count = 60){
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++){
      const s = document.createElement('div');
      s.className = 'star';
      s.style.left = Math.random() * 100 + '%';
      s.style.top  = Math.random() * 70 + '%';
      const size = (Math.random() * 1.6 + 1).toFixed(2);
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.animationDelay = (Math.random() * 3.5).toFixed(2) + 's';
      s.style.animationDuration = (2.5 + Math.random() * 3).toFixed(2) + 's';
      frag.appendChild(s);
    }
    starsHost.appendChild(frag);
  }

  /* ------------------------------------------------------------
     PETAL GENERATION (SVG)
     Builds two radial layers of petals around the flower center
     (200,260) using simple almond-shaped paths, rotated per index.
  ------------------------------------------------------------ */
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function makePetal({ length, width, gradient, rotation, delay, scaleTip = 1 }){
    // IMPORTANT: an SVG element's CSS `transform` property completely
    // replaces its `transform` XML attribute (they are the same CSS
    // property under the hood) — they do NOT combine. So the per-petal
    // rotation must live on a wrapper <g> that CSS never touches, while
    // the animated scale/translate lives on the inner <path> via CSS.
    const group = document.createElementNS(SVG_NS, 'g');
    group.setAttribute('transform', `rotate(${rotation})`);

    const path = document.createElementNS(SVG_NS, 'path');
    const halfW = width / 2;
    const d = `M0,0 C ${-halfW},${-length * 0.32} ${-halfW * 0.55 * scaleTip},${-length * 0.85} 0,${-length}
               C ${halfW * 0.55 * scaleTip},${-length * 0.85} ${halfW},${-length * 0.32} 0,0 Z`;
    path.setAttribute('d', d);
    path.setAttribute('fill', `url(#${gradient})`);
    path.setAttribute('class', 'petal');
    path.style.transitionDelay = `${delay}ms`;

    group.appendChild(path);
    return group;
  }

  function buildPetals(){
    const outerCount = 8;
    const innerCount = 6;

    for (let i = 0; i < outerCount; i++){
      const rotation = (360 / outerCount) * i;
      const petal = makePetal({
        length: 168,
        width: 92,
        gradient: i % 2 === 0 ? 'petalGradA' : 'petalGradB',
        rotation,
        delay: 120 * i,          // one-by-one stagger
      });
      outerLayer.appendChild(petal);
    }

    for (let i = 0; i < innerCount; i++){
      const rotation = (360 / innerCount) * i + 18;
      const petal = makePetal({
        length: 112,
        width: 58,
        gradient: i % 2 === 0 ? 'petalGradB' : 'petalGradA',
        rotation,
        delay: 900 + 90 * i,     // inner petals unfold just after outer layer
        scaleTip: 1.1,
      });
      innerLayer.appendChild(petal);
    }

    // small textured dots at the flower's heart
    const dotPositions = [
      [0,0], [8,-3], [-8,-3], [4,7], [-4,7], [0,-9], [10,4], [-10,4]
    ];
    dotPositions.forEach(([dx, dy], i) => {
      const c = document.createElementNS(SVG_NS, 'circle');
      c.setAttribute('cx', dx);
      c.setAttribute('cy', dy);
      c.setAttribute('r', 2.1);
      c.setAttribute('class', 'center-dot');
      c.style.transitionDelay = `${1500 + i * 40}ms`;
      centerDots.appendChild(c);
    });
  }

  /* ------------------------------------------------------------
     AMBIENT FLOATING PARTICLES (hearts / sparkles / leaves)
  ------------------------------------------------------------ */
  const HEART_GLYPHS = ['❤','💕','💗'];

  function spawnParticle(kind){
    const el = document.createElement('div');
    const startX = 10 + Math.random() * 80; // vw
    const drift = (Math.random() * 80 - 40).toFixed(0) + 'px';

    if (kind === 'heart'){
      el.className = 'floaty floaty--heart';
      el.textContent = HEART_GLYPHS[Math.floor(Math.random() * HEART_GLYPHS.length)];
      el.style.left = startX + 'vw';
      el.style.bottom = '10%';
      el.style.setProperty('--drift', drift);
      el.style.animationDuration = (4 + Math.random() * 3).toFixed(2) + 's';
    } else if (kind === 'sparkle'){
      el.className = 'floaty floaty--sparkle';
      el.style.left = startX + 'vw';
      el.style.top = (25 + Math.random() * 40) + 'vh';
      el.style.animationDuration = (1.4 + Math.random() * 1.2).toFixed(2) + 's';
    } else {
      el.className = 'floaty floaty--leaf';
      el.textContent = '🍃';
      el.style.left = startX + 'vw';
      el.style.top = '-4%';
      el.style.setProperty('--drift', drift);
      el.style.animationDuration = (6 + Math.random() * 4).toFixed(2) + 's';
    }

    ambience.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }

  let ambientTimer = null;
  function startAmbientLoop(){
    if (ambientTimer) return;
    ambientTimer = setInterval(() => {
      spawnParticle('leaf');
      if (Math.random() > 0.5) spawnParticle('sparkle');
    }, 1400);
  }

  function burst({ hearts = 10, sparkles = 16 } = {}){
    for (let i = 0; i < hearts; i++){
      setTimeout(() => spawnParticle('heart'), i * 90);
    }
    for (let i = 0; i < sparkles; i++){
      setTimeout(() => spawnParticle('sparkle'), i * 60);
    }
  }

  /* ------------------------------------------------------------
     SCENE / BLOOM CHOREOGRAPHY
  ------------------------------------------------------------ */
  function goToBloomScene(){
    sceneIntro.classList.remove('is-active');
    sceneBloom.classList.add('is-active');

    // let layout settle, then start the bloom
    requestAnimationFrame(() => {
      setTimeout(runBloomSequence, 250);
    });
  }

  function runBloomSequence(){
    // 1) petals begin unfolding
    flowerWrap.classList.add('is-blooming');

    // small sparkle bursts synced loosely to the unfolding petals
    burst({ hearts: 4, sparkles: 10 });
    setTimeout(() => burst({ hearts: 3, sparkles: 8 }), 700);
    setTimeout(() => burst({ hearts: 6, sparkles: 14 }), 1500);

    // 2) once petals + center have finished, mark fully bloomed (glow + shimmer)
    setTimeout(() => {
      flowerWrap.classList.add('is-bloomed');
      startAmbientLoop();
    }, 1950);

    // 3) reveal the romantic headline + poem
    setTimeout(() => {
      bloomText.classList.add('is-visible');
    }, 2300);
  }

  /* ------------------------------------------------------------
     MESSAGE CARD
  ------------------------------------------------------------ */
  function openMessage(){
    messageBody.textContent = romanticMessage;
    messageCard.classList.add('is-visible');
    burst({ hearts: 5, sparkles: 6 });
    messageCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function closeMessage(){
    messageCard.classList.remove('is-visible');
  }

  /* ------------------------------------------------------------
     INIT
  ------------------------------------------------------------ */
  function init(){
    buildStars();
    buildPetals();

    openHeartBtn.addEventListener('click', () => {
      openHeartBtn.disabled = true;
      goToBloomScene();
    });

    messageBtn.addEventListener('click', openMessage);
    closeMsgBtn.addEventListener('click', closeMessage);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
