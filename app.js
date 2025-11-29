// Create Solar System + Stars
const universe = document.getElementById('universe');

// Sun
const sun = document.createElement('div');
sun.className = 'sun';
universe.appendChild(sun);

// Stars
for (let i = 0; i < 120; i++) {
  const star = document.createElement('div');
  star.className = 'star';
  star.style.width = star.style.height = Math.random() * 3 + 1 + 'px';
  star.style.top = Math.random() * 100 + '%';
  star.style.left = Math.random() * 100 + '%';
  star.style.animationDelay = Math.random() * 5 + 's';
  universe.appendChild(star);
}

// Planets
const planets = ['p1','p2','p3','p4','p5','p6','p7','p8'];
planets.forEach((p, i) => {
  const planet = document.createElement('div');
  planet.className = `planet ${p}`;
  const radius = 12 + i * 6;
  const speed = 30 + i * 8;
  planet.style.setProperty('--radius', radius + 'vw');
  planet.style.animation = `orbit ${speed}s linear infinite`;
  universe.appendChild(planet);
});

// Dynamic orbit keyframes
const style = document.createElement('style');
style.innerHTML = `
  @keyframes orbit {
    from { transform: rotate(0deg) translateX(var(--radius)) rotate(0deg); }
    to   { transform: rotate(360deg) translateX(var(--radius)) rotate(-360deg); }
  }
`;
document.head.appendChild(style);

// GSAP Animations
gsap.from(".section-title", { opacity: 0, y: 50, duration: 1, scrollTrigger: { trigger: ".section-title", start: "top 80%" }});
gsap.from(".skill", { opacity: 0, y: 30, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: ".skills-grid", start: "top 75%" }});