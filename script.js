// Floating particle field for the sci-fi background.
const canvas = document.querySelector("#particleCanvas");
const ctx = canvas.getContext("2d");
let particles = [];
let width = 0;
let height = 0;

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * pixelRatio);
  canvas.height = Math.floor(height * pixelRatio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const targetCount = Math.min(110, Math.max(45, Math.floor(width / 14)));
  particles = Array.from({ length: targetCount }, () => createParticle());
}

function createParticle() {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.8 + 0.6,
    speedX: (Math.random() - 0.5) * 0.25,
    speedY: Math.random() * 0.22 + 0.05,
    hue: Math.random() > 0.55 ? "70, 231, 255" : "255, 79, 216",
    alpha: Math.random() * 0.5 + 0.2,
  };
}

function drawParticles() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach((particle, index) => {
    particle.x += particle.speedX;
    particle.y += particle.speedY;

    if (particle.y > height + 10 || particle.x < -10 || particle.x > width + 10) {
      particles[index] = createParticle();
      particles[index].y = -10;
    }

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${particle.hue}, ${particle.alpha})`;
    ctx.shadowColor = `rgba(${particle.hue}, 0.8)`;
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
  });

  for (let i = 0; i < particles.length; i += 1) {
    for (let j = i + 1; j < particles.length; j += 1) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.hypot(dx, dy);

      if (distance < 118) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(70, 231, 255, ${0.11 * (1 - distance / 118)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(drawParticles);
}

// Scroll reveal keeps sections feeling alive without requiring a framework.
function initReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

// Lightweight 3D tilt for glass cards and the energy core panel.
function initTilt() {
  const tiltItems = document.querySelectorAll("[data-tilt]");

  tiltItems.forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      if (window.matchMedia("(max-width: 720px)").matches) return;

      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = (x / rect.width - 0.5) * 10;
      const rotateX = (0.5 - y / rect.height) * 10;

      item.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });

    item.addEventListener("pointerleave", () => {
      item.style.transform = "";
    });
  });
}

// Scan action changes copy, animates the scan line, and raises the core readout.
function initScanner() {
  const scanButton = document.querySelector("#scanButton");
  const scanOverlay = document.querySelector("#scanOverlay");
  const heroStatus = document.querySelector("#heroStatus");
  const coreValue = document.querySelector("#coreValue");

  scanButton.addEventListener("click", () => {
    scanOverlay.classList.remove("active");
    void scanOverlay.offsetWidth;
    scanOverlay.classList.add("active");

    heroStatus.classList.add("is-scanning");
    heroStatus.textContent = "扫描中：嘴硬波峰、搞笑能量与神秘沉默正在同步计算……";
    coreValue.textContent = "99%";

    window.setTimeout(() => {
      heroStatus.textContent = "扫描完成：目标嘴硬值持续拉满，系统建议继续观测。";
    }, 1450);

    window.setTimeout(() => {
      heroStatus.classList.remove("is-scanning");
    }, 3200);
  });
}

function initModal() {
  const unlockButton = document.querySelector("#unlockButton");
  const modalBackdrop = document.querySelector("#modalBackdrop");
  const modalClose = document.querySelector("#modalClose");
  const modalConfirm = document.querySelector("#modalConfirm");

  const openModal = () => {
    modalBackdrop.classList.add("active");
    modalBackdrop.setAttribute("aria-hidden", "false");
    modalConfirm.focus();
  };

  const closeModal = () => {
    modalBackdrop.classList.remove("active");
    modalBackdrop.setAttribute("aria-hidden", "true");
    unlockButton.focus();
  };

  unlockButton.addEventListener("click", openModal);
  modalClose.addEventListener("click", closeModal);
  modalConfirm.addEventListener("click", closeModal);

  modalBackdrop.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) closeModal();
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modalBackdrop.classList.contains("active")) {
      closeModal();
    }
  });
}

function initMobileNav() {
  const navToggle = document.querySelector("#navToggle");
  const navLinks = document.querySelector("#navLinks");

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawParticles();
initReveal();
initTilt();
initScanner();
initModal();
initMobileNav();
