const cards = document.querySelectorAll('.card');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
let current = 0;

function showCard(index) {
  cards.forEach((c, i) => {
    c.classList.remove('active');
    if (i === index) c.classList.add('active');
  });
}

nextBtn.addEventListener('click', () => {
  current = (current + 1) % cards.length;
  showCard(current);
});

prevBtn.addEventListener('click', () => {
  current = (current - 1 + cards.length) % cards.length;
  showCard(current);
});

setInterval(() => {
  current = (current + 1) % cards.length;
  showCard(current);
}, 4000);

/* --- Hiệu ứng hạt sáng di chuyển --- */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let w, h, particles;

function init() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  particles = Array.from({ length: 50 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.6,
    dy: (Math.random() - 0.5) * 0.6
  }));
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > w) p.dx *= -1;
    if (p.y < 0 || p.y > h) p.dy *= -1;
  });
  requestAnimationFrame(draw);
}

window.addEventListener('resize', init);
init();
draw();
