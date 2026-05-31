// ── Stars
const starsEl = document.getElementById('stars');
for (let i = 0; i < 100; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  const sz = Math.random() * 2.5 + 0.5;
  s.style.cssText = `
    width:${sz}px; height:${sz}px;
    left:${Math.random()*100}%;
    top:${Math.random()*100}%;
    --d:${(Math.random()*3+1.5).toFixed(1)}s;
    animation-delay:${(Math.random()*4).toFixed(1)}s;
  `;
  starsEl.appendChild(s);
}

// ── Fireflies
const ffEl = document.getElementById('fireflies');
for (let i = 0; i < 18; i++) {
  const f = document.createElement('div');
  f.className = 'fly';
  f.style.cssText = `
    left:${Math.random()*100}%;
    top:${Math.random()*100}%;
    --d:${(Math.random()*5+4).toFixed(1)}s;
    --tx:${(Math.random()*80-40).toFixed(0)}px;
    --ty:${(Math.random()*80-40).toFixed(0)}px;
    animation-delay:${(Math.random()*6).toFixed(1)}s;
  `;
  ffEl.appendChild(f);
}

// ── Flowers header
const flowers = ['🌸','🌺','🌷','🌼','💐','🌹','🌻'];
const flowerRow = document.getElementById('flowerRow');
flowers.forEach((f, i) => {
  const sp = document.createElement('span');
  sp.textContent = f;
  sp.style.setProperty('--d', `${(Math.random()*1.5+1.5).toFixed(1)}s`);
  sp.style.animationDelay = `${(i * 0.1).toFixed(1)}s`;
  flowerRow.appendChild(sp);
});

// ── Petals footer
const petals = ['🌸','✨','💫','🌷','⭐','🌺','💕'];
const petalRow = document.getElementById('petalRow');
petals.forEach((p, i) => {
  const sp = document.createElement('span');
  sp.textContent = p;
  sp.style.setProperty('--d', `${(Math.random()*3+2).toFixed(1)}s`);
  sp.style.animationDelay = `${(i * 0.15).toFixed(1)}s`;
  petalRow.appendChild(sp);
});

// ── Candle flames
const flamesEl = document.getElementById('flames');
for (let i = 0; i < 3; i++) {
  const fl = document.createElement('div');
  fl.className = 'flame';
  flamesEl.appendChild(fl);
}

// ── Typewriter message
const messages = [
  "Hai, Jonn,\n\nSelamat berkurang jatah umur di dunia jonn, hahaha.Tapi serius, di hari spesial Jon ini Raja iblis cuma mau doain yang terbaik buat Jon aja si. 💫",
  "\n\nSemoga Jon selalu dikasih kesehatan yang prima, dijauhkan dari hal-hal yang bikin stres, dan didekatkan dengan hal-hal yang bikin bahagia.",
  "\n\nSemoga tahun ini membawa kebahagiaan yang tak habis-habisnya buat Jon. Semoga setiap impian Jon perlahan menemukan jalannya. 🌟",
  "\n\nSelamat ulang tahun jon! Semoga selalu sehat, bahagia, dan terus bersinar. ✨"
];

const fullText = messages.join('');
const msgEl = document.getElementById('message');
let charIdx = 0;

function typeMessage() {
  if (charIdx < fullText.length) {
    const ch = fullText[charIdx];
    if (ch === '\n') {
      msgEl.innerHTML += '<br/>';
    } else {
      msgEl.innerHTML += ch;
    }
    charIdx++;
    setTimeout(typeMessage, charIdx < 30 ? 60 : 25);
  }
}

setTimeout(typeMessage, 1200);

// ── Blow candle
const blowBtn = document.getElementById('blowBtn');
const wishEl = document.getElementById('wish');
const flameEls = document.querySelectorAll('.flame');

blowBtn.addEventListener('click', () => {
  // blow out flames
  flameEls.forEach(f => {
    f.style.transition = 'all 0.4s';
    f.style.opacity = '0';
    f.style.transform = 'scaleY(0)';
  });

  blowBtn.classList.add('hidden');

  // show wish
  setTimeout(() => {
    wishEl.textContent = '🎂 Semoga semua harapan Jon terkabul Jon! 🎂';
    wishEl.classList.add('show');
  }, 600);

  // confetti!
  setTimeout(launchConfetti, 400);
});

// ── Confetti
function launchConfetti() {
  const container = document.getElementById('confetti');
  const colors = ['#f7a8b8','#f4c85a','#8acf90','#a8c8f4','#d4a0f0','#f4a060','#ff6b9d'];
  const shapes = ['◆','●','■','★','♥'];

  for (let i = 0; i < 80; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';
    const color = colors[Math.floor(Math.random() * colors.length)];
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const size = Math.random() * 10 + 6;
    c.style.cssText = `
      left:${Math.random()*100}%;
      color:${color};
      font-size:${size}px;
      --d:${(Math.random()*2+1.5).toFixed(1)}s;
      --delay:${(Math.random()*0.8).toFixed(2)}s;
      --dx:${(Math.random()*200-100).toFixed(0)}px;
      --r:${Math.random()*720 - 360}deg;
    `;
    c.textContent = shape;
    container.appendChild(c);
  }

  // clean up after
  setTimeout(() => {
    container.innerHTML = '';
  }, 5000);
}