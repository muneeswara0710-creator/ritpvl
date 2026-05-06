const Simulations = {
  // --- Simple Pendulum ---
  simplePendulum: {
    state: {
      length: 1.0,
      gravity: 9.8,
      mass: 0.5,
      amplitude: 15,
      time: 0,
      isPlaying: false,
      lastTimestamp: null
    },
    canvas: null,
    ctx: null,
    reqId: null,

    init(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.draw();
    },

    resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.canvas.width = rect.width * dpr;
      this.canvas.height = 400 * dpr; // fixed height
      this.ctx.scale(dpr, dpr);
    },

    togglePlay() {
      this.state.isPlaying = !this.state.isPlaying;
      if (this.state.isPlaying) {
        this.state.lastTimestamp = performance.now();
        this.loop(performance.now());
      } else {
        cancelAnimationFrame(this.reqId);
        this.draw();
      }
    },

    reset() {
      this.state.isPlaying = false;
      this.state.time = 0;
      cancelAnimationFrame(this.reqId);
      this.draw();
    },

    loop(timestamp) {
      if (!this.state.isPlaying) return;
      const dt = (timestamp - this.state.lastTimestamp) / 1000;
      this.state.lastTimestamp = timestamp;
      this.state.time += dt;
      this.draw();
      this.reqId = requestAnimationFrame((ts) => this.loop(ts));
    },

    draw() {
      if (!this.ctx) return;
      const w = this.canvas.width / (window.devicePixelRatio || 1);
      const h = this.canvas.height / (window.devicePixelRatio || 1);
      const ctx = this.ctx;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(3, 7, 18, 0.95)';
      ctx.fillRect(0, 0, w, h);

      const originX = w / 2;
      const originY = 50;
      const pixelsPerMeter = 200;

      const omega = Math.sqrt(this.state.gravity / this.state.length);
      const maxAngleRad = (this.state.amplitude * Math.PI) / 180;
      const currentAngle = maxAngleRad * Math.cos(omega * this.state.time);

      const bobX = originX + this.state.length * pixelsPerMeter * Math.sin(currentAngle);
      const bobY = originY + this.state.length * pixelsPerMeter * Math.cos(currentAngle);

      // Draw stand
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.5)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(originX - 50, originY);
      ctx.lineTo(originX + 50, originY);
      ctx.stroke();

      // Draw string
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(bobX, bobY);
      ctx.stroke();

      // Draw bob
      const bobRadius = 10 + this.state.mass * 10;
      const gradient = ctx.createRadialGradient(bobX - 5, bobY - 5, 2, bobX, bobY, bobRadius);
      gradient.addColorStop(0, '#e0f2fe');
      gradient.addColorStop(1, '#0284c7');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(bobX, bobY, bobRadius, 0, Math.PI * 2);
      ctx.fill();
      
      // Update UI
      const tEl = document.getElementById('pend-time');
      if (tEl) tEl.innerText = this.state.time.toFixed(2) + ' s';
      const aEl = document.getElementById('pend-angle');
      if (aEl) aEl.innerText = (currentAngle * 180 / Math.PI).toFixed(1) + '°';
    }
  },

  // --- Projectile Motion ---
  projectileMotion: {
    state: {
      velocity: 25,
      angle: 45,
      gravity: 9.8,
      time: 0,
      isPlaying: false,
      lastTimestamp: null,
      trail: []
    },
    canvas: null,
    ctx: null,
    reqId: null,

    init(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.draw();
    },

    resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.canvas.width = rect.width * dpr;
      this.canvas.height = 400 * dpr;
      this.ctx.scale(dpr, dpr);
    },

    launch() {
      this.state.isPlaying = true;
      this.state.time = 0;
      this.state.trail = [];
      this.state.lastTimestamp = performance.now();
      this.loop(performance.now());
    },

    loop(timestamp) {
      if (!this.state.isPlaying) return;
      const dt = (timestamp - this.state.lastTimestamp) / 1000;
      this.state.lastTimestamp = timestamp;
      
      const timeOfFlight = PhysicsEngine.projectileTimeOfFlight(this.state.velocity, this.state.angle, this.state.gravity);
      
      if (this.state.time < timeOfFlight) {
        this.state.time += dt * 2; // speed up simulation slightly
        if (this.state.time > timeOfFlight) this.state.time = timeOfFlight;
        this.reqId = requestAnimationFrame((ts) => this.loop(ts));
      } else {
        this.state.isPlaying = false;
      }
      this.draw();
    },

    draw() {
      if (!this.ctx) return;
      const w = this.canvas.width / (window.devicePixelRatio || 1);
      const h = this.canvas.height / (window.devicePixelRatio || 1);
      const ctx = this.ctx;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(3, 7, 18, 0.95)';
      ctx.fillRect(0, 0, w, h);

      const pixelsPerMeter = Math.min(w / 100, h / 50);
      const originX = 40;
      const originY = h - 40;

      // Draw ground
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, originY);
      ctx.lineTo(w, originY);
      ctx.stroke();

      const angleRad = (this.state.angle * Math.PI) / 180;
      const currentX = originX + (this.state.velocity * Math.cos(angleRad) * this.state.time) * pixelsPerMeter;
      const currentY = originY - ((this.state.velocity * Math.sin(angleRad) * this.state.time) - (0.5 * this.state.gravity * this.state.time * this.state.time)) * pixelsPerMeter;

      if (this.state.isPlaying && this.state.time > 0) {
        this.state.trail.push({ x: currentX, y: currentY });
      }

      // Draw trail
      if (this.state.trail.length > 0) {
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.5)';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        this.state.trail.forEach(pt => ctx.lineTo(pt.x, pt.y));
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw projectile
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(currentX, currentY, 6, 0, Math.PI * 2);
      ctx.fill();

      // UI updates
      const rEl = document.getElementById('proj-range');
      if (rEl) rEl.innerText = PhysicsEngine.projectileRange(this.state.velocity, this.state.angle, this.state.gravity).toFixed(2) + ' m';
    }
  },

  // --- Free Fall Analysis ---
  freeFall: {
    state: {
      height: 100, // meters
      gravity: 9.8,
      vacuum: true,
      time: 0,
      isPlaying: false,
      lastTimestamp: null
    },
    canvas: null,
    ctx: null,
    reqId: null,

    init(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.draw();
    },

    resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.canvas.width = rect.width * dpr;
      this.canvas.height = 400 * dpr;
      this.ctx.scale(dpr, dpr);
    },

    drop() {
      this.state.isPlaying = true;
      this.state.time = 0;
      this.state.lastTimestamp = performance.now();
      this.loop(performance.now());
    },

    loop(timestamp) {
      if (!this.state.isPlaying) return;
      const dt = (timestamp - this.state.lastTimestamp) / 1000;
      this.state.lastTimestamp = timestamp;
      
      const acceleration = this.state.vacuum ? this.state.gravity : (this.state.gravity - 2.0); // simple air resistance approx
      const totalTime = Math.sqrt((2 * this.state.height) / acceleration);
      
      if (this.state.time < totalTime) {
        this.state.time += dt * 3; // speed up for visual
        if (this.state.time > totalTime) this.state.time = totalTime;
        this.reqId = requestAnimationFrame((ts) => this.loop(ts));
      } else {
        this.state.isPlaying = false;
      }
      this.draw();
    },

    draw() {
      if (!this.ctx) return;
      const w = this.canvas.width / (window.devicePixelRatio || 1);
      const h = this.canvas.height / (window.devicePixelRatio || 1);
      const ctx = this.ctx;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(3, 7, 18, 0.95)';
      ctx.fillRect(0, 0, w, h);

      const pixelsPerMeter = h / 220;
      const originX = w / 2;
      const topY = 20;

      // Draw tower
      ctx.fillStyle = 'rgba(50, 60, 80, 0.5)';
      ctx.fillRect(originX - 40, topY, 80, h - topY - 20);

      // Height markers
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.3)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= this.state.height; i += 20) {
        const y = topY + i * pixelsPerMeter;
        ctx.beginPath();
        ctx.moveTo(originX - 50, y);
        ctx.lineTo(originX + 50, y);
        ctx.stroke();
        ctx.fillStyle = 'rgba(0, 212, 255, 0.6)';
        ctx.font = '10px monospace';
        ctx.fillText(i + 'm', originX + 55, y + 4);
      }

      const acceleration = this.state.vacuum ? this.state.gravity : (this.state.gravity - 2.0);
      const currentDrop = 0.5 * acceleration * this.state.time * this.state.time;
      const currentVel = acceleration * this.state.time;
      const currentY = topY + currentDrop * pixelsPerMeter;

      // Draw ball
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(originX, currentY, 8, 0, Math.PI * 2);
      ctx.fill();

      // UI updates
      const tEl = document.getElementById('ff-time');
      if (tEl) tEl.innerText = this.state.time.toFixed(2) + ' s';
      const vEl = document.getElementById('ff-vel');
      if (vEl) vEl.innerText = currentVel.toFixed(2) + ' m/s';
    }
  },

  // --- Vernier Caliper ---
  vernierCaliper: {
    state: {
      jawPosition: 25.0, // mm
      zeroError: 0,
      zoom: 1.0
    },
    canvas: null,
    ctx: null,

    init(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.draw();
    },

    resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.canvas.width = rect.width * dpr;
      this.canvas.height = 320 * dpr;
      this.ctx.scale(dpr, dpr);
    },

    draw() {
      if (!this.ctx) return;
      const w = this.canvas.width / (window.devicePixelRatio || 1);
      const h = this.canvas.height / (window.devicePixelRatio || 1);
      const ctx = this.ctx;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(3, 7, 18, 0.95)';
      ctx.fillRect(0, 0, w, h);

      const leastCount = 0.01; // cm
      const mainScaleReading = Math.floor(this.state.jawPosition / 10);
      const vernierDiv = Math.round(this.state.jawPosition % 10);
      const actualReading = mainScaleReading + vernierDiv * leastCount;

      const startX = 40;
      const mainY = h / 2 - 30;
      const pxPerMm = 3 * this.state.zoom;
      const pxPerCm = pxPerMm * 10;

      // Main scale
      ctx.fillStyle = 'rgba(30, 30, 45, 0.9)';
      ctx.fillRect(startX - 10, mainY, w - 60, 30);

      // Main scale markings
      for (let i = 0; i <= 15; i++) {
        const x = startX + i * pxPerCm;
        if (x > w - 30) break;
        ctx.strokeStyle = 'rgba(0, 212, 255, 0.7)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x, mainY); ctx.lineTo(x, mainY + 20); ctx.stroke();
        ctx.fillStyle = 'rgba(0, 212, 255, 0.8)';
        ctx.font = (10 * Math.min(this.state.zoom, 1.5)) + 'px monospace';
        ctx.fillText(i, x - 4, mainY + 28);
        for (let j = 1; j < 10; j++) {
          const mx = x + j * pxPerMm;
          if (mx > w - 30) break;
          ctx.strokeStyle = 'rgba(0, 212, 255, 0.3)';
          ctx.lineWidth = j === 5 ? 1.2 : 0.8;
          ctx.beginPath(); ctx.moveTo(mx, mainY); ctx.lineTo(mx, mainY + (j === 5 ? 15 : 10)); ctx.stroke();
        }
      }

      // Vernier scale
      const vernierX = startX + (this.state.jawPosition / 10) * pxPerCm;
      ctx.fillStyle = 'rgba(50, 40, 70, 0.9)';
      ctx.fillRect(vernierX - 5, mainY + 30, (50 * pxPerMm / 3) + 10, 30);
      ctx.fillRect(vernierX - 5, mainY + 30, 15, 60); // Lower jaw
      ctx.fillRect(startX - 10, mainY - 50, 15, 110); // Upper fixed jaw

      // Vernier markings
      const vernierDivWidth = (49 * pxPerMm) / 50;
      for (let i = 0; i <= 50; i++) {
        const vx = vernierX + i * vernierDivWidth;
        if (vx > w - 20) break;
        const isHighlighted = i === vernierDiv;
        ctx.strokeStyle = isHighlighted ? 'rgba(239, 68, 68, 0.9)' : 'rgba(168, 85, 247, 0.5)';
        ctx.lineWidth = isHighlighted ? 2 : (i % 5 === 0 ? 1.2 : 0.7);
        ctx.beginPath(); ctx.moveTo(vx, mainY + 30); ctx.lineTo(vx, mainY + 30 + (i % 5 === 0 ? 18 : 10)); ctx.stroke();
        
        if (i % 5 === 0) {
          ctx.fillStyle = isHighlighted ? 'rgba(239, 68, 68, 0.9)' : 'rgba(168, 85, 247, 0.6)';
          ctx.font = (8 * Math.min(this.state.zoom, 1.5)) + 'px monospace';
          ctx.fillText(i, vx - 3, mainY + 56);
        }
      }

      // UI updates
      const msrEl = document.getElementById('vc-msr');
      if (msrEl) msrEl.innerText = mainScaleReading + '.' + Math.floor((this.state.jawPosition % 10)) + ' cm';
      const vsdEl = document.getElementById('vc-vsd');
      if (vsdEl) vsdEl.innerText = vernierDiv;
      const totalEl = document.getElementById('vc-total');
      if (totalEl) totalEl.innerText = actualReading.toFixed(2) + ' cm';
    }
  },

  // --- Meter Bridge ---
  meterBridge: {
    state: {
      knownR: 10,
      unknownR: 22,
      jockeyPos: 50,
      showUnknown: false
    },
    canvas: null,
    ctx: null,

    init(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.draw();
    },

    resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.canvas.width = rect.width * dpr;
      this.canvas.height = 420 * dpr;
      this.ctx.scale(dpr, dpr);
    },

    draw() {
      if (!this.ctx) return;
      const w = this.canvas.width / (window.devicePixelRatio || 1);
      const h = this.canvas.height / (window.devicePixelRatio || 1);
      const ctx = this.ctx;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(3, 7, 18, 0.95)';
      ctx.fillRect(0, 0, w, h);

      const balancePoint = (this.state.unknownR * 100) / (this.state.knownR + this.state.unknownR);
      const galvDeflection = (this.state.jockeyPos - balancePoint) / 10;
      const calculatedX = PhysicsEngine.meterBridgeResistance(this.state.knownR, this.state.jockeyPos);

      const startX = 50, endX = w - 50, wireY = h / 2 + 40, wireLen = endX - startX;

      // Wire
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.6)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(startX, wireY); ctx.lineTo(endX, wireY); ctx.stroke();

      for (let i = 0; i <= 100; i += 5) {
        const x = startX + (i / 100) * wireLen;
        const isMajor = i % 10 === 0;
        ctx.strokeStyle = isMajor ? 'rgba(0, 212, 255, 0.5)' : 'rgba(0, 212, 255, 0.2)';
        ctx.beginPath(); ctx.moveTo(x, wireY + 5); ctx.lineTo(x, wireY + (isMajor ? 20 : 12)); ctx.stroke();
      }

      // Jockey
      const jockeyX = startX + (this.state.jockeyPos / 100) * wireLen;
      ctx.fillStyle = 'rgba(245, 158, 11, 0.8)';
      ctx.beginPath(); ctx.moveTo(jockeyX, wireY); ctx.lineTo(jockeyX - 6, wireY - 15); ctx.lineTo(jockeyX + 6, wireY - 15); ctx.fill();

      // UI updates
      const galvEl = document.getElementById('mb-galv');
      if (galvEl) {
        if (Math.abs(galvDeflection) < 0.3) {
          galvEl.innerText = '✓ Balanced';
          galvEl.className = 'font-mono font-bold text-green-400';
        } else {
          galvEl.innerText = 'Deflection: ' + galvDeflection.toFixed(2);
          galvEl.className = 'font-mono font-bold text-yellow-400';
        }
      }
      const calcEl = document.getElementById('mb-calc');
      if (calcEl) calcEl.innerText = calculatedX.toFixed(2) + ' Ω';
    }
  },

  // --- Torsional Pendulum ---
  torsionalPendulum: {
    state: {
      length: 0.5,
      radius: 0.1,
      amplitude: 45,
      time: 0,
      isPlaying: false,
      lastTimestamp: null
    },
    canvas: null,
    ctx: null,
    reqId: null,

    init(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.draw();
    },

    resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.canvas.width = rect.width * dpr;
      this.canvas.height = 400 * dpr;
      this.ctx.scale(dpr, dpr);
    },

    togglePlay() {
      this.state.isPlaying = !this.state.isPlaying;
      if (this.state.isPlaying) {
        this.state.lastTimestamp = performance.now();
        this.loop(performance.now());
      } else {
        cancelAnimationFrame(this.reqId);
        this.draw();
      }
    },

    loop(timestamp) {
      if (!this.state.isPlaying) return;
      const dt = (timestamp - this.state.lastTimestamp) / 1000;
      this.state.lastTimestamp = timestamp;
      this.state.time += dt;
      this.draw();
      this.reqId = requestAnimationFrame((ts) => this.loop(ts));
    },

    draw() {
      if (!this.ctx) return;
      const w = this.canvas.width / (window.devicePixelRatio || 1);
      const h = this.canvas.height / (window.devicePixelRatio || 1);
      const ctx = this.ctx;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(3, 7, 18, 0.95)';
      ctx.fillRect(0, 0, w, h);

      // --- Accurate Physics Calculations ---
      const mass = 1.5; // kg (constant for simulation)
      // Moment of inertia for a solid disc: 1/2 * M * R^2
      const momentOfInertia = 0.5 * mass * this.state.radius * this.state.radius; 
      
      const rigidityModulus = 8e10; // N/m^2 (approximate for steel wire)
      const wireRadius = 0.0005; // 0.5 mm
      // Torsional Constant C = (pi * eta * r^4) / (2 * L)
      const C = (Math.PI * rigidityModulus * Math.pow(wireRadius, 4)) / (2 * this.state.length); 
      
      // Period T = 2 * pi * sqrt(I / C)
      const period = 2 * Math.PI * Math.sqrt(momentOfInertia / C);
      
      const omega = (2 * Math.PI) / period;
      const maxAngleRad = (this.state.amplitude * Math.PI) / 180;
      const currentAngle = maxAngleRad * Math.cos(omega * this.state.time);

      // --- Drawing ---
      const originX = w / 2;
      const originY = 50;
      const wireLenPx = this.state.length * 200;
      const discY = originY + wireLenPx;

      // Draw stand
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.5)';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(originX - 50, originY); ctx.lineTo(originX + 50, originY); ctx.stroke();

      // Draw wire
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(originX, originY); ctx.lineTo(originX, discY); ctx.stroke();

      // Draw disc (perspective ellipse)
      const rPx = this.state.radius * 600;
      
      ctx.save();
      ctx.translate(originX, discY);
      
      // Draw a line on the disc to show rotation
      ctx.rotate(currentAngle);
      
      // Disc base
      ctx.fillStyle = 'rgba(168, 85, 247, 0.4)';
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.8)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, rPx, rPx * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rotation indicator line
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(rPx, 0);
      ctx.stroke();
      
      ctx.restore();

      // UI updates
      const tEl = document.getElementById('tp-time');
      if (tEl) tEl.innerText = this.state.time.toFixed(2) + ' s';
      const aEl = document.getElementById('tp-cur-ang');
      if (aEl) aEl.innerText = (currentAngle * 180 / Math.PI).toFixed(1) + '°';
      const pEl = document.getElementById('tp-period');
      if (pEl) pEl.innerText = period.toFixed(2) + ' s';
      
      const iEl = document.getElementById('tp-inertia');
      if (iEl) iEl.innerText = momentOfInertia.toExponential(3) + ' kg·m²';
      const cEl = document.getElementById('tp-const');
      if (cEl) cEl.innerText = C.toFixed(4) + ' N·m/rad';
      const nEl = document.getElementById('tp-rigidity');
      if (nEl) nEl.innerText = rigidityModulus.toExponential(2) + ' N/m²';
    }
  }
};
