(function () {
  const canvas = document.getElementById("particleCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const particles = [];
  const pointer = { x: 0, y: 0, active: false };
  let width = 0;
  let height = 0;
  let animationId = 0;
  let resizeTimer = 0;

  function particleCount() {
    if (window.innerWidth < 480) return 26;
    if (window.innerWidth < 768) return 36;
    if (window.innerWidth < 1200) return 58;
    return 78;
  }

  function createParticle() {
    const speed = reducedMotion.matches ? 0 : 0.18 + Math.random() * 0.34;
    const angle = Math.random() * Math.PI * 2;

    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 1 + Math.random() * 2.2,
      alpha: 0.28 + Math.random() * 0.48,
      hue: Math.random() > 0.5 ? "cyan" : "blue"
    };
  }

  function resetParticles() {
    particles.length = 0;
    const count = particleCount();
    for (let index = 0; index < count; index += 1) {
      particles.push(createParticle());
    }
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    resetParticles();
  }

  function drawParticle(particle) {
    const color = particle.hue === "cyan" ? "0, 217, 255" : "22, 139, 255";
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(" + color + ", " + particle.alpha + ")";
    ctx.shadowBlur = 14;
    ctx.shadowColor = "rgba(" + color + ", 0.42)";
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  function drawConnections() {
    for (let a = 0; a < particles.length; a += 1) {
      for (let b = a + 1; b < particles.length; b += 1) {
        const first = particles[a];
        const second = particles[b];
        const dx = first.x - second.x;
        const dy = first.y - second.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 118) {
          ctx.beginPath();
          ctx.moveTo(first.x, first.y);
          ctx.lineTo(second.x, second.y);
          ctx.strokeStyle = "rgba(0, 217, 255, " + (0.08 * (1 - distance / 118)) + ")";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  }

  function updateParticle(particle) {
    if (reducedMotion.matches) return;

    if (pointer.active) {
      const dx = particle.x - pointer.x;
      const dy = particle.y - pointer.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 120 && distance > 0) {
        particle.vx += (dx / distance) * 0.006;
        particle.vy += (dy / distance) * 0.006;
      }
    }

    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vx *= 0.995;
    particle.vy *= 0.995;

    if (particle.x < -10) particle.x = width + 10;
    if (particle.x > width + 10) particle.x = -10;
    if (particle.y < -10) particle.y = height + 10;
    if (particle.y > height + 10) particle.y = -10;
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    drawConnections();

    for (const particle of particles) {
      updateParticle(particle);
      drawParticle(particle);
    }

    if (!reducedMotion.matches) {
      animationId = requestAnimationFrame(render);
    }
  }

  function restart() {
    cancelAnimationFrame(animationId);
    resizeCanvas();
    render();
  }

  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(restart, 140);
  });

  window.addEventListener("pointermove", function (event) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  });

  window.addEventListener("pointerleave", function () {
    pointer.active = false;
  });

  reducedMotion.addEventListener("change", restart);
  restart();
})();
