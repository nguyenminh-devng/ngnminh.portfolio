// ==========================================================
// F1 TELEMETRY PORTFOLIO: MAIN SCRIPT ENGINE
// ==========================================================

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------
  // 1. BACKGROUND F1 THEME MUSIC PLAYER (DEFINED FIRST)
  // --------------------------------------------------
  const bgAudio = document.getElementById('f1-theme-audio');
  const btnMusicToggle = document.getElementById('btn-music-toggle');
  const musicVolumeSlider = document.getElementById('music-volume');
  let isMusicPlaying = false;

  function playThemeMusic() {
    if (bgAudio) {
      bgAudio.volume = musicVolumeSlider ? parseFloat(musicVolumeSlider.value) : 0.4;
      const playPromise = bgAudio.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          isMusicPlaying = true;
          updateMusicUI();
        }).catch(err => {
          console.log('Audio play pending user interaction:', err);
        });
      }
    }
  }

  function pauseThemeMusic() {
    if (bgAudio) {
      bgAudio.pause();
      isMusicPlaying = false;
      updateMusicUI();
    }
  }

  function toggleThemeMusic() {
    if (isMusicPlaying) {
      pauseThemeMusic();
    } else {
      playThemeMusic();
    }
  }

  function updateMusicUI() {
    if (btnMusicToggle) {
      if (isMusicPlaying) {
        btnMusicToggle.textContent = '🎵 MUSIC ON';
        btnMusicToggle.classList.add('playing');
      } else {
        btnMusicToggle.textContent = '🔇 MUSIC OFF';
        btnMusicToggle.classList.remove('playing');
      }
    }
  }

  if (btnMusicToggle) {
    btnMusicToggle.addEventListener('click', toggleThemeMusic);
  }

  if (musicVolumeSlider && bgAudio) {
    musicVolumeSlider.addEventListener('input', (e) => {
      bgAudio.volume = parseFloat(e.target.value);
    });
  }


  // --------------------------------------------------
  // 2. CINEMATIC VIDEO INTRO & 4K LIVE VIDEO WALLPAPER
  // --------------------------------------------------
  const bgWallpaperVideo = document.getElementById('f1-bg-wallpaper-video');
  if (bgWallpaperVideo) {
    bgWallpaperVideo.muted = true;
    const bgPlayPromise = bgWallpaperVideo.play();
    if (bgPlayPromise !== undefined) {
      bgPlayPromise.catch(err => {
        console.log('Background video autoplay handling:', err);
      });
    }
  }

  const fullVideoOverlay = document.getElementById('full-video-intro');
  const cinematicVideo = document.getElementById('cinematic-video-player');
  const btnSkipVideo = document.getElementById('btn-skip-video-intro');
  const btnToggleSound = document.getElementById('btn-toggle-video-sound');
  const btnReplayIntro = document.getElementById('btn-replay-intro');
  const fallbackTitle = document.getElementById('intro-video-fallback');

  function exitVideoIntro() {
    if (fullVideoOverlay) {
      fullVideoOverlay.classList.add('fade-out');
      setTimeout(() => {
        fullVideoOverlay.style.display = 'none';
      }, 500);
    }
    playThemeMusic();
  }

  function startIntroVideo() {
    if (fullVideoOverlay) {
      fullVideoOverlay.style.display = 'flex';
      fullVideoOverlay.classList.remove('fade-out');
    }
    
    // Start F1 Theme Music immediately with Intro Video
    playThemeMusic();

    if (cinematicVideo) {
      cinematicVideo.currentTime = 0;
      const playPromise = cinematicVideo.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          if (fallbackTitle) fallbackTitle.style.display = 'none';
        }).catch(err => {
          console.log('Autoplay video handled/missing:', err);
          if (fallbackTitle) fallbackTitle.style.display = 'block';
        });
      }
    }
  }

  // Automatically start intro video on load
  startIntroVideo();

  if (cinematicVideo) {
    cinematicVideo.addEventListener('ended', () => {
      exitVideoIntro();
    });

    cinematicVideo.addEventListener('error', () => {
      if (fallbackTitle) fallbackTitle.style.display = 'block';
    });
  }

  if (btnSkipVideo) {
    btnSkipVideo.addEventListener('click', (e) => {
      e.stopPropagation();
      if (cinematicVideo) cinematicVideo.pause();
      exitVideoIntro();
    });
  }

  if (btnToggleSound) {
    btnToggleSound.addEventListener('click', (e) => {
      e.stopPropagation();
      if (cinematicVideo) {
        cinematicVideo.muted = !cinematicVideo.muted;
        btnToggleSound.textContent = cinematicVideo.muted ? '🔊 UNMUTE SOUND' : '🔇 MUTE SOUND';
      }
      playThemeMusic();
    });
  }

  if (btnReplayIntro) {
    btnReplayIntro.addEventListener('click', () => {
      startIntroVideo();
    });
  }

  // Fail-safe escape key or click outside to enter portfolio
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key === ' ') {
      if (fullVideoOverlay && fullVideoOverlay.style.display !== 'none') {
        if (cinematicVideo) cinematicVideo.pause();
        exitVideoIntro();
      }
    }
  });


  // --------------------------------------------------
  // 3. STATIC F1 CAR CURSOR WITH SMOKE PARTICLES
  // --------------------------------------------------
  const cursor = document.getElementById('f1-cursor');
  let lastX = 0;
  let lastY = 0;

  window.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;

    if (cursor) {
      cursor.style.left = `${x}px`;
      cursor.style.top = `${y}px`;
    }

    const deltaX = x - lastX;
    const deltaY = y - lastY;
    if (Math.hypot(deltaX, deltaY) > 5) {
      createSmokeParticle(x, y);
    }

    lastX = x;
    lastY = y;
  });

  function createSmokeParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'smoke-particle';
    
    const size = Math.random() * 8 + 6;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    particle.style.left = `${x + (Math.random() - 0.5) * 8}px`;
    particle.style.top = `${y + 10}px`;
    
    document.body.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 600);
  }


  // --------------------------------------------------
  // 4. BROWSER TAB TITLE CAR ANIMATION
  // --------------------------------------------------
  const trackLength = 12;
  let carPosition = 0;
  const titleText = "NGUYEN NGOC MINH | PORTFOLIO";

  setInterval(() => {
    let track = Array(trackLength).fill("—");
    track[carPosition] = "🏎️💨";
    document.title = `${track.join("")} ${titleText}`;
    carPosition = (carPosition + 1) % trackLength;
  }, 350);


  // --------------------------------------------------
  // 5. CANVAS F1 CAR TRACK ANIMATION
  // --------------------------------------------------
  const canvas = document.getElementById('gameCanvas');
  let ctx = null;
  if (canvas) ctx = canvas.getContext('2d');

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = 60;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let carX = -120;
  const carSpeed = 7;

  function drawTrackKerb() {
    if (!ctx) return;
    const kerbY = canvas.height - 8;
    const kerbHeight = 8;
    const squareSize = 12;

    // Draw STATIC 2-row Chequered Flag pattern (Black & White squares)
    for (let x = 0; x < canvas.width + squareSize; x += squareSize) {
      for (let row = 0; row < 2; row++) {
        const colIdx = Math.floor(x / squareSize);
        const isBlack = (colIdx + row) % 2 === 0;
        ctx.fillStyle = isBlack ? '#000000' : '#ffffff';
        ctx.fillRect(x, kerbY + row * (kerbHeight / 2), squareSize, kerbHeight / 2);
      }
    }
  }

  // REALISTIC F1 CAR RENDERER WITH EXHAUST SMOKE & SPARKS
  const exhaustParticles = [];
  let wheelAngle = 0;

  function updateExhaustSmoke(x, y) {
    if (Math.random() < 0.85) {
      exhaustParticles.push({
        x: x - 18,
        y: y + 24 + (Math.random() - 0.5) * 3,
        size: Math.random() * 5 + 3,
        alpha: 0.65,
        vx: -Math.random() * 2.5 - 1.5,
        vy: (Math.random() - 0.5) * 0.6,
        isSpark: Math.random() < 0.35
      });
    }

    for (let i = exhaustParticles.length - 1; i >= 0; i--) {
      const p = exhaustParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.025;
      p.size += 0.25;

      if (p.alpha <= 0) {
        exhaustParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      if (p.isSpark) {
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, p.size * 0.35), 0, Math.PI * 2);
        ctx.fill();
      } else {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        grad.addColorStop(0, 'rgba(240, 240, 240, 0.6)');
        grad.addColorStop(0.5, 'rgba(255, 24, 1, 0.25)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawWheel(x, y, radius, angle) {
    ctx.save();
    ctx.translate(x, y);

    // Tire Rubber
    ctx.fillStyle = '#111318';
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    // Pirelli Soft Compound Red Ring
    ctx.strokeStyle = '#ff1801';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, radius - 1.5, 0, Math.PI * 2);
    ctx.stroke();

    // Metallic Wheel Rim & Spokes
    ctx.rotate(angle);
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.arc(0, 0, radius - 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(
        Math.cos((i * Math.PI * 2) / 5) * (radius - 3.5),
        Math.sin((i * Math.PI * 2) / 5) * (radius - 3.5)
      );
      ctx.stroke();
    }

    // Wheel Center Cap
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawF1Car() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawTrackKerb();

    const y = 14 + Math.sin(carX * 0.15) * 0.5; // Slight engine vibration

    // Render Exhaust Smoke & Sparks
    updateExhaustSmoke(carX, y);

    // 1. REAR WING
    ctx.fillStyle = '#ff1801';
    ctx.fillRect(carX - 22, y + 6, 4, 16); // Wing Main Pillar
    ctx.fillRect(carX - 26, y + 4, 18, 5); // DRS Main Blade
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(carX - 27, y + 2, 4, 9);  // Endplate Left

    // 2. MAIN AERODYNAMIC CHASSIS & SIDEPODS
    // Underbody shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.fillRect(carX - 20, y + 27, 85, 3);

    // Monocoque & Nose Cone Gradient Body
    const carGrad = ctx.createLinearGradient(carX - 20, y, carX + 65, y + 30);
    carGrad.addColorStop(0, '#0f172a');
    carGrad.addColorStop(0.3, '#ff1801');
    carGrad.addColorStop(0.7, '#cc1300');
    carGrad.addColorStop(1, '#ff1801');

    ctx.fillStyle = carGrad;
    ctx.beginPath();
    ctx.moveTo(carX - 20, y + 24);
    ctx.lineTo(carX - 18, y + 15);
    ctx.lineTo(carX + 5, y + 11);
    ctx.lineTo(carX + 35, y + 16);
    ctx.lineTo(carX + 68, y + 23); // Nose Cone Tip
    ctx.lineTo(carX + 68, y + 26);
    ctx.lineTo(carX - 20, y + 26);
    ctx.closePath();
    ctx.fill();

    // Gold / Petronas Cyan Livery Accent Lines
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(carX - 10, y + 18);
    ctx.lineTo(carX + 30, y + 18);
    ctx.lineTo(carX + 60, y + 24);
    ctx.stroke();

    // 3. COCKPIT & HALO SAFETY RING
    ctx.fillStyle = '#0b0f17';
    ctx.beginPath();
    ctx.ellipse(carX + 15, y + 15, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Driver Helmet (#63 Gold/Cyan)
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(carX + 13, y + 14, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Carbon Halo Hoop
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(carX + 16, y + 14, 6, Math.PI * 0.8, Math.PI * 2.1);
    ctx.stroke();

    // 4. FRONT WING & ENDPLATES
    ctx.fillStyle = '#ff1801';
    ctx.fillRect(carX + 58, y + 24, 16, 3); // Front Wing Main Flap
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(carX + 72, y + 21, 3, 7);  // Front Wing Endplate

    // 5. DETAILED DUAL WHEELS & SPINNING RIMS
    wheelAngle += 0.35;
    drawWheel(carX - 6, y + 23, 7.5, wheelAngle);  // Rear Wheel
    drawWheel(carX + 48, y + 24, 7.0, wheelAngle);  // Front Wheel

    // Exhaust Pipe Flame Pulse
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(carX - 21, y + 25, Math.random() * 2 + 1.5, 0, Math.PI * 2);
    ctx.fill();

    carX += carSpeed;
    if (carX > canvas.width + 120) carX = -140;

    requestAnimationFrame(drawF1Car);
  }

  if (canvas) drawF1Car();


  // --------------------------------------------------
  // 6. UPDATE HUD SECTOR ON SCROLL
  // --------------------------------------------------
  const sections = document.querySelectorAll('.world-section');
  const hudSector = document.getElementById('hud-sector');

  window.addEventListener('scroll', () => {
    let currentSector = 1;
    sections.forEach((sec, idx) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight / 2 && rect.bottom >= 100) {
        currentSector = idx + 1;
      }
    });

    if (hudSector) {
      hudSector.textContent = currentSector <= 5 ? `SECTOR ${currentSector}` : `FINISH LINE 🏁`;
    }
  });


  // --------------------------------------------------
  // 7. RANDOM ROLLING STAT COUNTER ENGINE
  // --------------------------------------------------
  function animateStatCounter(el) {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const targetValStr = el.getAttribute('data-target') || '0';
    const targetVal = parseFloat(targetValStr);
    const hasDecimal = el.getAttribute('data-decimal');
    const padLen = parseInt(el.getAttribute('data-pad') || '0');
    const suffix = el.getAttribute('data-suffix') || '';

    let duration = 1500;
    let startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      let progress = timestamp - startTime;

      if (progress < duration) {
        let randomVal;
        if (hasDecimal) {
          randomVal = (Math.random() * 4).toFixed(2);
        } else if (targetVal > 1000) {
          randomVal = Math.floor(Math.random() * 15000);
        } else {
          randomVal = Math.floor(Math.random() * 50);
        }

        if (padLen > 0) {
          el.textContent = String(randomVal).padStart(padLen, '0') + suffix;
        } else {
          el.textContent = randomVal + suffix;
        }

        requestAnimationFrame(step);
      } else {
        if (hasDecimal) {
          el.textContent = targetVal.toFixed(parseInt(hasDecimal)) + suffix;
        } else if (padLen > 0) {
          el.textContent = String(Math.round(targetVal)).padStart(padLen, '0') + suffix;
        } else if (targetVal >= 1000) {
          el.textContent = Math.round(targetVal).toLocaleString() + suffix;
        } else {
          el.textContent = Math.round(targetVal) + suffix;
        }
      }
    }

    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const stats = entry.target.querySelectorAll('.stat-num');
        stats.forEach(animateStatCounter);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.stat-counter-grid, #about, .card').forEach(container => {
    counterObserver.observe(container);
  });


  // --------------------------------------------------
  // 8. CONTACT FORM SUBMISSION HANDLER
  // --------------------------------------------------
  window.handleContactSubmit = function(e) {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;

    const btn = document.getElementById('btn-submit-form');
    if (btn) {
      btn.textContent = '✅ MESSAGE TRANSMITTED!';
      btn.style.background = '#10b981';
      btn.style.color = '#ffffff';
    }

    alert(`Thank you ${name}! Your radio message has been transmitted successfully. I will respond to your email (${email}) shortly.`);

    setTimeout(() => {
      const form = document.getElementById('portfolio-contact-form');
      if (form) form.reset();
      if (btn) {
        btn.textContent = 'TRANSMIT MESSAGE 📻';
        btn.style.background = 'var(--f1-red)';
        btn.style.color = '#ffffff';
      }
    }, 3000);
  };


  // --------------------------------------------------
  // 9. AUDIO FEEDBACK (HOVER & CLICK)
  // --------------------------------------------------
  function playHoverSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      const audio = new AudioCtx();
      const osc = audio.createOscillator();
      const gain = audio.createGain();

      osc.type = 'sine';
      const now = audio.currentTime;

      osc.frequency.setValueAtTime(1000, now);
      osc.frequency.exponentialRampToValueAtTime(1400, now + 0.03);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

      osc.connect(gain);
      gain.connect(audio.destination);

      osc.start(now);
      osc.stop(now + 0.03);
    } catch (err) {}
  }

  document.querySelectorAll('.card, .project-card-clean, .gallery-item, .btn').forEach(el => {
    el.addEventListener('mouseenter', playHoverSound);
  });

});