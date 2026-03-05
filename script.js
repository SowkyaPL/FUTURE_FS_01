/* =============================================
   SOWKYA P L — PORTFOLIO JAVASCRIPT
   script.js  — FINAL VERSION
   ============================================= */


/* ========== 0. BACKGROUND: MATH FORMULAS + DOTS ========== */
(function () {
  const canvas = document.getElementById('bgCanvas');
  const ctx    = canvas.getContext('2d');
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const FORMULAS = [
    'f(x) = σ(Wx + b)',    '∇L(θ) = ∂L/∂θ',
    'ŷ = softmax(Wx)',     'E = mc²',
    'P(A|B) = P(B|A)P(A)/P(B)',  'O(n log n)',
    '∑ wᵢxᵢ + b',         'H(X) = -∑ p log p',
    'CNN → ReLU → Pool',  'argmin J(θ)',
    'sigmoid = 1/(1+e⁻ˣ)', 'θ := θ - α∇J(θ)',
    'F1 = 2PR/(P+R)',      '∫ e⁻ˣ² dx = √π',
    'det(A) ≠ 0',          'XᵀXβ = Xᵀy',
    'KL(P‖Q) = ΣP log P/Q', 'ReLU(x)=max(0,x)',
    'μ = (1/n)∑xᵢ',       'σ² = E[(X−μ)²]',
    'SVD: A = UΣVᵀ',       'loss = -Σyᵢlog(ŷᵢ)',
    'if x > 0: return x',  'SELECT * FROM data',
    'dropout(p=0.5)',       'batch_size = 32',
    'attention(Q,K,V)',     'y = mx + c',
    'Ax = λx',             'import numpy as np',
    'model.fit(X, y)',      'precision = TP/(TP+FP)',
  ];

  const COLORS = ['79,142,247', '6,182,212', '139,92,246', '56,189,248'];

  const items = FORMULAS.map((text, i) => ({
    text,
    x:     Math.random() * window.innerWidth,
    y:     Math.random() * window.innerHeight,
    vx:    (Math.random() - 0.5) * 0.25,
    vy:    -(0.15 + Math.random() * 0.3),
    alpha: 0.05 + Math.random() * 0.09,
    size:  10 + Math.random() * 6,
    flicker:      Math.random() * Math.PI * 2,
    flickerSpeed: 0.007 + Math.random() * 0.01,
    color: COLORS[i % COLORS.length],
  }));

  const dots = Array.from({ length: 55 }, () => ({
    x:  Math.random() * window.innerWidth,
    y:  Math.random() * window.innerHeight,
    r:  0.6 + Math.random() * 1.4,
    vx: (Math.random() - 0.5) * 0.2,
    vy: (Math.random() - 0.5) * 0.2,
    alpha: 0.15 + Math.random() * 0.25,
    pulse: Math.random() * Math.PI * 2,
  }));

  function drawConnections() {
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx   = dots[i].x - dots[j].x;
        const dy   = dots[i].y - dots[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const a = (1 - dist / 120) * 0.12;
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.strokeStyle = 'rgba(79,142,247,' + a + ')';
          ctx.lineWidth   = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);

    items.forEach(item => {
      item.x += item.vx;
      item.y += item.vy;
      item.flicker += item.flickerSpeed;
      if (item.y < -30)     item.y = H + 20;
      if (item.x < -250)    item.x = W + 120;
      if (item.x > W + 250) item.x = -120;

      const pulse = Math.sin(item.flicker) * 0.035;
      const a     = Math.max(0.02, item.alpha + pulse);

      ctx.save();
      ctx.font        = item.size + 'px "JetBrains Mono", monospace';
      ctx.fillStyle   = 'rgba(' + item.color + ',' + a + ')';
      ctx.shadowColor = 'rgba(' + item.color + ',' + (a * 2) + ')';
      ctx.shadowBlur  = 10;
      ctx.fillText(item.text, item.x, item.y);
      ctx.restore();
    });

    drawConnections();

    dots.forEach(d => {
      d.x += d.vx; d.y += d.vy;
      d.pulse += 0.025;
      if (d.x < 0 || d.x > W) d.vx *= -1;
      if (d.y < 0 || d.y > H) d.vy *= -1;
      const glow = Math.sin(d.pulse) * 0.5 + 0.5;
      const gr   = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 3.5);
      gr.addColorStop(0, 'rgba(79,200,255,' + (d.alpha + glow * 0.15) + ')');
      gr.addColorStop(1, 'rgba(79,142,247,0)');
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * (1 + glow * 0.3), 0, Math.PI * 2);
      ctx.fillStyle = gr;
      ctx.fill();
    });

    requestAnimationFrame(loop);
  }

  loop();
})();


/* ========== 1. CUSTOM CURSOR ========== */
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', function(e) {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animateRing() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
})();

document.querySelectorAll('a, button, .chip, .project-card').forEach(function(el) {
  el.addEventListener('mouseenter', function() {
    cursor.style.width = cursor.style.height = '18px';
    cursorRing.style.width = cursorRing.style.height = '52px';
    cursorRing.style.borderColor = 'rgba(6,182,212,0.7)';
  });
  el.addEventListener('mouseleave', function() {
    cursor.style.width = cursor.style.height = '10px';
    cursorRing.style.width = cursorRing.style.height = '36px';
    cursorRing.style.borderColor = 'rgba(79,142,247,0.5)';
  });
});


/* ========== 2. HERO NAME — LETTER BY LETTER ========== */
var NAME     = 'SOWKYA PL';
var heroName = document.getElementById('heroName');
heroName.innerHTML = '';
var delay = 0.5;
for (var i = 0; i < NAME.length; i++) {
  if (NAME[i] === ' ') {
    heroName.innerHTML += '<span class="space"> </span>';
  } else {
    heroName.innerHTML += '<span class="char" style="animation-delay:' + delay + 's">' + NAME[i] + '</span>';
    delay += 0.07;
  }
}


/* ========== 3. TYPED SUBTITLE ANIMATION ========== */
(function () {
  var el    = document.querySelector('.hero-sub');
  if (!el) return;
  var lines = [
    'Full Stack Developer · AI/ML Enthusiast · Data Analyst',
    'Building impactful solutions with code & data',
    'CSE Final Year · CMR University · Bengaluru',
  ];
  var lineIdx = 0, charIdx = 0, deleting = false, pause = 0;

  function type() {
    var current = lines[lineIdx];
    if (pause > 0) { pause--; setTimeout(type, 60); return; }
    if (!deleting) {
      var sub = current.slice(0, charIdx + 1);
      el.innerHTML = sub.replace('AI/ML Enthusiast', '<span>AI/ML Enthusiast</span>');
      charIdx++;
      if (charIdx === current.length) { deleting = true; pause = 55; }
      setTimeout(type, 55);
    } else {
      var sub = current.slice(0, charIdx - 1);
      el.innerHTML = sub.replace('AI/ML Enthusiast', '<span>AI/ML Enthusiast</span>');
      charIdx--;
      if (charIdx === 0) { deleting = false; lineIdx = (lineIdx + 1) % lines.length; pause = 18; }
      setTimeout(type, 28);
    }
  }
  setTimeout(type, 1800);
})();


/* ========== 4. FLOATING PARTICLES ========== */
var particleContainer = document.getElementById('particles');
for (var pi = 0; pi < 30; pi++) {
  var p      = document.createElement('div');
  p.className  = 'particle';
  var left   = Math.random() * 100;
  var dur    = 10 + Math.random() * 20;
  var drift  = (Math.random() - 0.5) * 200;
  p.style.cssText = 'left:' + left + '%;--drift:' + drift + 'px;animation-duration:' + dur + 's;animation-delay:-' + (Math.random()*dur) + 's;';
  particleContainer.appendChild(p);
}


/* ========== 5. HAMBURGER MENU ========== */
var hamburger = document.getElementById('hamburger');
var navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', function() { navLinks.classList.toggle('open'); });
navLinks.querySelectorAll('a').forEach(function(a) {
  a.addEventListener('click', function() { navLinks.classList.remove('open'); });
});


/* ========== 6. SCROLL REVEAL ========== */
var revealObs = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(function(el) { revealObs.observe(el); });


/* ========== 7. ACTIVE NAV LINK ========== */
var allSections = document.querySelectorAll('section[id]');
var navAnchors  = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', function() {
  var cur = '';
  allSections.forEach(function(s) { if (window.scrollY >= s.offsetTop - 130) cur = s.id; });
  navAnchors.forEach(function(a) {
    a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--blue)' : '';
  });
});


/* ========== 8. NAVBAR SHRINK ON SCROLL ========== */
var navbar = document.getElementById('navbar');
window.addEventListener('scroll', function() {
  navbar.style.padding = window.scrollY > 50 ? '12px 60px' : '20px 60px';
});


/* ========== 9. CHIP RIPPLE ON CLICK ========== */
document.querySelectorAll('.chip').forEach(function(chip) {
  chip.addEventListener('click', function(e) {
    var ripple = document.createElement('span');
    ripple.style.cssText = 'position:absolute;border-radius:50%;width:60px;height:60px;background:rgba(79,142,247,0.25);transform:translate(-50%,-50%) scale(0);animation:rippleAnim 0.5s ease-out forwards;left:' + e.offsetX + 'px;top:' + e.offsetY + 'px;pointer-events:none;';
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(function() { ripple.remove(); }, 500);
  });
});
if (!document.getElementById('rippleStyle')) {
  var rs = document.createElement('style');
  rs.id = 'rippleStyle';
  rs.textContent = '@keyframes rippleAnim{to{transform:translate(-50%,-50%) scale(3);opacity:0;}}';
  document.head.appendChild(rs);
}


/* ========== 10. PROJECT CARD 3D TILT ========== */
document.querySelectorAll('.project-card').forEach(function(card) {
  card.addEventListener('mousemove', function(e) {
    var rect = this.getBoundingClientRect();
    var x    = (e.clientX - rect.left) / rect.width  - 0.5;
    var y    = (e.clientY - rect.top)  / rect.height - 0.5;
    this.style.transform  = 'translateY(-6px) rotateX(' + (-y * 8) + 'deg) rotateY(' + (x * 8) + 'deg)';
    this.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', function() {
    this.style.transform  = '';
    this.style.transition = 'transform 0.4s ease';
  });
});


/* ========== 11. CONTACT FORM ========== */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  var name    = document.getElementById('formName').value.trim();
  var email   = document.getElementById('formEmail').value.trim();
  var subject = document.getElementById('formSubject').value.trim() || 'Portfolio Inquiry';
  var message = document.getElementById('formMessage').value.trim();

  if (!name || !email || !message) {
    showFormStatus('error', '⚠ Please fill in all required fields.');
    return;
  }

  var link = 'mailto:sowkyar7@gmail.com'
    + '?subject=' + encodeURIComponent(subject + ' from ' + name)
    + '&body='    + encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);

  window.location.href = link;
  showFormStatus('success', '✓ Opening mail app — message is ready!');
  this.reset();
});

function showFormStatus(type, text) {
  var s = document.getElementById('formStatus');
  s.className   = 'form-status ' + type;
  s.textContent = text;
  setTimeout(function() { s.className = 'form-status'; }, 5000);
}
