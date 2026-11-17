const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const bubbleLayer = document.getElementById('bubbleLayer');
const musicToggle = document.getElementById('musicToggle');
const audio = document.getElementById('bgAudio');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

const wishes = [
  'Tri ân thầy cô - những người lái đò thầm lặng đã dẫn dắt chúng em qua những ngày tháng học tập.',
  'Chúc các thầy cô luôn dồi dào sức khỏe, hạnh phúc và bình an trong từng ngày.',
  'Cảm ơn thầy cô đã luôn kiên nhẫn, yêu thương và tin tưởng để chúng em trưởng thành.',
  'Mong mỗi ngày của thầy cô đều tràn đầy niềm vui và những khoảnh khắc đẹp.',
  'Thầy cô là nấc thang dẫn chúng em đến tương lai tươi sáng. Kính chúc thầy cô luôn mạnh khỏe.',
  '20/11, gửi lời biết ơn sâu sắc đến những người thầy, người cô đã gieo mầm yêu thương cho mỗi ngày của chúng em.',
  'Cảm ơn thầy cô đã trao cho chúng em kiến thức, niềm tin và sự khích lệ để vững bước phía trước.',
  'Chúc thầy cô luôn tươi cười, ngập tràn niềm vui và được đền đáp bằng những điều tốt đẹp nhất.'
];

const types = ['circle', 'heart', 'star', 'flower', 'sparkle', 'rain'];

function createBubble() {
  if (!bubbleLayer) return;

  const el = document.createElement('div');
  const type = types[Math.floor(Math.random() * types.length)];
  const size = 18 + Math.random() * 34;

  el.className = `shape ${type}`;
  el.style.setProperty('--size', `${size}px`);
  el.style.left = `${Math.random() * (window.innerWidth - 80)}px`;
  el.style.top = `${-60 - Math.random() * 120}px`;

  if (type === 'circle') {
    const palettes = ['rgba(255,255,255,0.85)', 'rgba(247,199,202,0.75)', 'rgba(181,216,222,0.75)', 'rgba(215,185,152,0.8)'];
    el.style.background = palettes[Math.floor(Math.random() * palettes.length)];
    el.style.border = '1px solid rgba(255,255,255,0.7)';
  }

  if (type === 'flower') {
    el.innerHTML = `
      <span class="petal p1"></span>
      <span class="petal p2"></span>
      <span class="petal p3"></span>
      <span class="petal p4"></span>
      <span class="center"></span>
    `;
  }

  el.addEventListener('click', popBubble);
  bubbleLayer.appendChild(el);

  const drift = (Math.random() - 0.5) * 80;
  let x = parseFloat(el.style.left) || 0;
  let y = -60;

  function move() {
    y += 1.5 + Math.random() * 1.1;
    x += Math.sin((y + drift) / 24) * 1.2 + (Math.random() - 0.5) * 0.4;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.transform = `rotate(${Math.sin((y + x) / 18) * 18}deg)`;

    if (y > window.innerHeight + 80) {
      el.remove();
      return;
    }

    requestAnimationFrame(move);
  }

  requestAnimationFrame(move);
}

function playPopSound() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(620, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(270, ctx.currentTime + 0.12);

  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.07, ctx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.2);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.2);
}

function burst(x, y) {
  const colors = ['#f7c7ca', '#e8c67d', '#cfeae1', '#ebd7d1', '#f9f4ee'];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.className = 'pop-particle ' + (i % 3 === 0 ? 'ring' : i % 2 === 0 ? 'pink' : i % 3 === 1 ? 'gold' : 'green');
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.setProperty('--dx', `${(Math.random() - 0.5) * 90}px`);
    p.style.setProperty('--dy', `${(Math.random() - 0.5) * 90 - 14}px`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 700);
  }
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

function popBubble(event) {
  const bubble = event.currentTarget;
  const rect = bubble.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  bubble.style.opacity = '0';
  bubble.style.pointerEvents = 'none';
  bubble.style.transform = 'scale(1.4)';

  burst(x, y);
  playPopSound();
  showToast(wishes[Math.floor(Math.random() * wishes.length)]);

  setTimeout(() => bubble.remove(), 260);
}

function spawnLoop() {
  const count = Math.min(14, Math.max(8, Math.floor(window.innerWidth / 90)));
  for (let i = 0; i < count; i++) {
    createBubble();
  }
}

setInterval(spawnLoop, 950);

if (musicToggle && audio) {
  musicToggle.addEventListener('click', async () => {
    if (audio.paused) {
      try {
        await audio.play();
        musicToggle.classList.remove('muted');
      } catch (e) {
        console.log('Autoplay blocked, user interaction required.', e);
      }
    } else {
      audio.pause();
      musicToggle.classList.add('muted');
    }
  });

  audio.volume = 0.18;
}

setTimeout(() => {
  if (musicToggle && audio && audio.paused) {
    musicToggle.classList.add('muted');
  }
}, 600);

spawnLoop();
