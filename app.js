// --- Main App Logic ---

function navigate(page, experimentId = null) {
  const container = document.getElementById("app-container");
  window.scrollTo(0, 0);

  if (page === "home") {
    container.innerHTML = renderHome();
    setupHomeEvents();
  } else if (page === "experiment") {
    const exp = experiments.find((e) => e.id === experimentId);
    if (!exp) {
      navigate("home");
      return;
    }
    container.innerHTML = renderExperiment(exp);
    setupExperimentEvents(exp);
  }
}

// --- Home Page Rendering ---
function renderHome() {
  let html = `
    <section class="relative pt-24 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6 overflow-hidden">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-10 pointer-events-none">
        <div class="absolute inset-0 rounded-full border border-cyan-500/30 animate-[spin_30s_linear_infinite]"></div>
        <div class="absolute inset-8 rounded-full border border-purple-500/20 animate-[spin_20s_linear_infinite_reverse]"></div>
      </div>
      <div class="max-w-5xl mx-auto text-center relative z-10">
        <h1 class="text-4xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6">
          <span class="holo-text">RLAB</span><br/><span class="text-white/90">Rit Physics Lab</span>
        </h1>
        <p class="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
          Step into a floating anti-gravity science dome in space. Perform real-world physics experiments with interactive tools.
        </p>
      </div>
    </section>

    <section id="experiments" class="py-16 px-4 sm:px-6">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-10">
          <h2 class="text-3xl sm:text-4xl font-bold mb-3"><span class="holo-text">Experiment</span> Stations</h2>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" id="experiment-grid">
  `;

  experiments.forEach((exp) => {
    html += `
      <div onclick="navigate('experiment', '${exp.id}')" class="station-card p-5 h-full flex flex-col cursor-pointer">
        <div class="flex items-start justify-between mb-4">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center text-2xl shadow-lg">${exp.icon}</div>
          <span class="text-[10px] px-2 py-1 rounded-full font-medium bg-cyan-500/15 text-cyan-400">${exp.difficulty}</span>
        </div>
        <h3 class="text-base font-bold text-white mb-1">${exp.name}</h3>
        <p class="text-[10px] text-cyan-500/60 uppercase tracking-wider mb-2">${exp.category}</p>
        <p class="text-xs text-gray-400 leading-relaxed mb-4 flex-1">${exp.description}</p>
      </div>
    `;
  });

  html += `
        </div>
      </div>
    </section>
  `;
  return html;
}

function setupHomeEvents() {
  // Navigation active state updates etc could go here
}

// --- Experiment Page Rendering ---
function renderExperiment(exp) {
  let simHtml = "";

  if (exp.id === "simple-pendulum") {
    simHtml = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="glass-card rounded-2xl overflow-hidden p-1">
            <div class="px-4 py-3 border-b border-cyan-500/10 flex items-center justify-between">
              <span class="text-xs font-semibold text-cyan-400 uppercase">Simple Pendulum Simulation</span>
              <button id="pend-toggle" class="px-4 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 text-xs font-semibold">Play / Pause</button>
            </div>
            <canvas id="sim-canvas" class="w-full"></canvas>
          </div>
        </div>
        <div class="space-y-4">
          <div class="glass-card rounded-2xl p-5">
            <h3 class="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-4">Controls</h3>
            <label class="text-xs text-gray-400">Length (m): <span id="val-len">1.0</span></label>
            <input type="range" id="inp-len" min="0.1" max="2.0" step="0.1" value="1.0" class="w-full mb-4">
            
            <label class="text-xs text-gray-400">Gravity (m/s²): <span id="val-grav">9.8</span></label>
            <input type="range" id="inp-grav" min="1.6" max="20" step="0.1" value="9.8" class="w-full mb-4">
          </div>
          <div class="glass-card rounded-2xl p-5">
            <h3 class="text-sm font-bold text-purple-400 uppercase tracking-wider mb-3">Live Data</h3>
            <p class="text-xs text-gray-400">Time: <span id="pend-time" class="font-mono text-cyan-400">0.00 s</span></p>
            <p class="text-xs text-gray-400">Angle: <span id="pend-angle" class="font-mono text-cyan-400">0.0°</span></p>
          </div>
        </div>
      </div>
    `;
  } else if (exp.id === "projectile-motion") {
    simHtml = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="glass-card rounded-2xl overflow-hidden p-1">
            <div class="px-4 py-3 border-b border-cyan-500/10 flex items-center justify-between">
              <span class="text-xs font-semibold text-orange-400 uppercase">Projectile Motion</span>
              <button id="proj-launch" class="px-4 py-1.5 rounded-lg bg-orange-500/20 text-orange-400 text-xs font-semibold">🚀 Launch</button>
            </div>
            <canvas id="sim-canvas" class="w-full"></canvas>
          </div>
        </div>
        <div class="space-y-4">
          <div class="glass-card rounded-2xl p-5">
            <h3 class="text-sm font-bold text-orange-400 uppercase tracking-wider mb-4">Controls</h3>
            <label class="text-xs text-gray-400">Velocity (m/s): <span id="val-vel">25</span></label>
            <input type="range" id="inp-vel" min="5" max="50" step="1" value="25" class="w-full mb-4">
            
            <label class="text-xs text-gray-400">Angle (°): <span id="val-ang">45</span></label>
            <input type="range" id="inp-ang" min="0" max="90" step="1" value="45" class="w-full mb-4">
          </div>
          <div class="glass-card rounded-2xl p-5">
            <h3 class="text-sm font-bold text-purple-400 uppercase tracking-wider mb-3">Theoretical Data</h3>
            <p class="text-xs text-gray-400">Range: <span id="proj-range" class="font-mono text-orange-400">63.78 m</span></p>
          </div>
        </div>
      </div>
    `;
  } else if (exp.id === "free-fall") {
    simHtml = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="glass-card rounded-2xl overflow-hidden p-1">
            <div class="px-4 py-3 border-b border-cyan-500/10 flex items-center justify-between">
              <span class="text-xs font-semibold text-gray-400 uppercase">Free Fall Analysis</span>
              <button id="ff-drop" class="px-4 py-1.5 rounded-lg bg-gray-500/20 text-gray-400 text-xs font-semibold hover:bg-gray-500/30">Drop</button>
            </div>
            <canvas id="sim-canvas" class="w-full"></canvas>
          </div>
        </div>
        <div class="space-y-4">
          <div class="glass-card rounded-2xl p-5">
            <h3 class="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Controls</h3>
            <label class="text-xs text-gray-400">Drop Height (m): <span id="val-height">100</span></label>
            <input type="range" id="inp-height" min="10" max="200" step="5" value="100" class="w-full mb-4">
            
            <label class="flex items-center gap-2 cursor-pointer mt-4">
              <input type="checkbox" id="inp-vacuum" checked class="accent-gray-500">
              <span class="text-xs text-gray-400">Vacuum Mode (No Air Resistance)</span>
            </label>
          </div>
          <div class="glass-card rounded-2xl p-5">
            <h3 class="text-sm font-bold text-purple-400 uppercase tracking-wider mb-3">Live Data</h3>
            <p class="text-xs text-gray-400">Time: <span id="ff-time" class="font-mono text-cyan-400">0.00 s</span></p>
            <p class="text-xs text-gray-400">Velocity: <span id="ff-vel" class="font-mono text-cyan-400">0.00 m/s</span></p>
          </div>
        </div>
      </div>
    `;
  } else if (exp.id === "vernier-caliper") {
    simHtml = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="glass-card rounded-2xl overflow-hidden p-1">
            <div class="px-4 py-3 border-b border-cyan-500/10 flex items-center justify-between">
              <span class="text-xs font-semibold text-emerald-400 uppercase">Vernier Caliper</span>
            </div>
            <canvas id="sim-canvas" class="w-full" style="height: 320px;"></canvas>
          </div>
        </div>
        <div class="space-y-4">
          <div class="glass-card rounded-2xl p-5">
            <h3 class="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-4">Controls</h3>
            <label class="text-xs text-gray-400">Jaw Position (mm): <span id="val-jaw">25.0</span></label>
            <input type="range" id="inp-jaw" min="0" max="100" step="0.1" value="25.0" class="w-full mb-4">
            
            <label class="text-xs text-gray-400">Zoom: <span id="val-zoom">1.0x</span></label>
            <input type="range" id="inp-zoom" min="0.5" max="3" step="0.1" value="1.0" class="w-full mb-4">
          </div>
          <div class="glass-card rounded-2xl p-5">
            <h3 class="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-3">Live Reading</h3>
            <p class="text-xs text-gray-400">Main Scale: <span id="vc-msr" class="font-mono text-cyan-400">2.5 cm</span></p>
            <p class="text-xs text-gray-400">Vernier Div: <span id="vc-vsd" class="font-mono text-cyan-400">0</span></p>
            <p class="text-xs text-emerald-400 font-bold mt-2 border-t border-gray-700 pt-2">Total: <span id="vc-total" class="font-mono">2.50 cm</span></p>
          </div>
        </div>
      </div>
    `;
  } else if (exp.id === "meter-bridge") {
    simHtml = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="glass-card rounded-2xl overflow-hidden p-1">
            <div class="px-4 py-3 border-b border-cyan-500/10 flex items-center justify-between">
              <span class="text-xs font-semibold text-yellow-400 uppercase">Meter Bridge</span>
              <button id="mb-find-null" class="px-4 py-1.5 rounded-lg bg-yellow-500/20 text-yellow-400 text-xs font-semibold hover:bg-yellow-500/30">🎯 Find Null</button>
            </div>
            <canvas id="sim-canvas" class="w-full" style="height: 420px;"></canvas>
          </div>
        </div>
        <div class="space-y-4">
          <div class="glass-card rounded-2xl p-5">
            <h3 class="text-sm font-bold text-yellow-400 uppercase tracking-wider mb-4">Controls</h3>
            <label class="text-xs text-gray-400">Known R (Ω): <span id="val-r">10</span></label>
            <input type="range" id="inp-r" min="1" max="100" step="1" value="10" class="w-full mb-4">
            
            <label class="text-xs text-gray-400">Jockey Pos (cm): <span id="val-pos">50.0</span></label>
            <input type="range" id="inp-pos" min="5" max="95" step="0.5" value="50" class="w-full mb-4">
            
            <label class="text-xs text-gray-400">Unknown X (Ω): <span id="val-x">???</span></label>
            <input type="range" id="inp-x" min="1" max="100" step="1" value="22" class="w-full mb-4">
            
            <label class="flex items-center gap-2 cursor-pointer mt-4">
              <input type="checkbox" id="inp-show-x" class="accent-yellow-500">
              <span class="text-xs text-gray-400">Show Actual X Value</span>
            </label>
          </div>
          <div class="glass-card rounded-2xl p-5">
            <h3 class="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-3">Calculation</h3>
            <p class="text-xs text-gray-400">Galv. Status: <span id="mb-galv" class="font-mono font-bold text-yellow-400">Deflection: 0.00</span></p>
            <p class="text-xs text-gray-400 mt-2">Calculated X: <span id="mb-calc" class="font-mono text-cyan-400 font-bold text-lg">10.00 Ω</span></p>
          </div>
        </div>
      </div>
    `;
  } else if (exp.id === "torsional-pendulum") {
    simHtml = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <div class="glass-card rounded-2xl overflow-hidden p-1">
            <div class="px-4 py-3 border-b border-cyan-500/10 flex items-center justify-between">
              <span class="text-xs font-semibold text-purple-400 uppercase">Torsional Pendulum Simulation</span>
              <button id="tp-toggle" class="px-4 py-1.5 rounded-lg bg-purple-500/20 text-purple-400 text-xs font-semibold hover:bg-purple-500/30">Play / Pause</button>
            </div>
            <canvas id="sim-canvas" class="w-full" style="height: 400px;"></canvas>
          </div>
        </div>
        <div class="space-y-4">
          <div class="glass-card rounded-2xl p-5">
            <h3 class="text-sm font-bold text-purple-400 uppercase tracking-wider mb-4">Controls</h3>
            <label class="text-xs text-gray-400">Wire Length (m): <span id="val-tp-len">0.5</span></label>
            <input type="range" id="inp-tp-len" min="0.2" max="1.5" step="0.1" value="0.5" class="w-full mb-4">
            
            <label class="text-xs text-gray-400">Disc Radius (m): <span id="val-tp-rad">0.1</span></label>
            <input type="range" id="inp-tp-rad" min="0.05" max="0.2" step="0.01" value="0.1" class="w-full mb-4">
            
            <label class="text-xs text-gray-400">Twist Angle (°): <span id="val-tp-ang">45</span></label>
            <input type="range" id="inp-tp-ang" min="10" max="180" step="5" value="45" class="w-full mb-4">
          </div>
          <div class="glass-card rounded-2xl p-5">
            <h3 class="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-3">Calculated Physics Data</h3>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <p class="text-xs text-gray-400 mb-1">Time: <span id="tp-time" class="font-mono text-cyan-400">0.00 s</span></p>
                <p class="text-xs text-gray-400 mb-2">Angle: <span id="tp-cur-ang" class="font-mono text-cyan-400">0.0°</span></p>
                <p class="text-[10px] text-gray-500 uppercase tracking-wider mt-4 mb-1">Wire Material (Steel)</p>
                <p class="text-xs text-gray-400">Rigidity Modulus (η): <br/><span id="tp-rigidity" class="font-mono text-emerald-400">8.00e+10 N/m²</span></p>
              </div>
              <div>
                <p class="text-xs text-gray-400 mb-2">Moment of Inertia (I): <br/><span id="tp-inertia" class="font-mono text-orange-400">0.00 kg·m²</span></p>
                <p class="text-xs text-gray-400 mb-2">Torsional Const (C): <br/><span id="tp-const" class="font-mono text-yellow-400">0.00 N·m/rad</span></p>
                <p class="text-xs text-purple-400 font-bold mt-2 border-t border-gray-700 pt-2">Period (T): <br/><span id="tp-period" class="font-mono text-lg">0.00 s</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    simHtml = `
      <div class="glass-card rounded-2xl p-12 text-center mt-8">
        <h2 class="text-2xl font-bold holo-text mb-4">Simulation Coming Soon</h2>
        <p class="text-gray-400">Interactive module for this experiment is under construction in the vanilla version.</p>
      </div>
    `;
  }

  return `
    <div class="pt-24 pb-12 px-4 sm:px-6 max-w-7xl mx-auto">
      <button onclick="navigate('home')" class="mb-6 text-sm text-gray-400 hover:text-cyan-400">← Back to Lab</button>
      
      <div class="flex items-center gap-3 mb-8">
        <div class="text-3xl">${exp.icon}</div>
        <div>
          <h2 class="text-2xl font-bold text-white">${exp.name}</h2>
          <p class="text-sm text-cyan-400/80">${exp.category}</p>
        </div>
      </div>

      ${simHtml}
      
      <div class="mt-8 glass-card rounded-2xl p-6">
        <h3 class="text-sm font-bold text-purple-400 uppercase tracking-wider mb-4">Procedure</h3>
        <ol class="list-decimal list-inside space-y-2 text-gray-300 text-sm">
          ${exp.procedure.map((step) => `<li>${step}</li>`).join("")}
        </ol>
      </div>
    </div>
  `;
}

function setupExperimentEvents(exp) {
  if (exp.id === "simple-pendulum") {
    Simulations.simplePendulum.init("sim-canvas");

    document.getElementById("pend-toggle").addEventListener("click", () => {
      Simulations.simplePendulum.togglePlay();
    });

    document.getElementById("inp-len").addEventListener("input", (e) => {
      Simulations.simplePendulum.state.length = parseFloat(e.target.value);
      document.getElementById("val-len").innerText = e.target.value;
      if (!Simulations.simplePendulum.state.isPlaying)
        Simulations.simplePendulum.draw();
    });

    document.getElementById("inp-grav").addEventListener("input", (e) => {
      Simulations.simplePendulum.state.gravity = parseFloat(e.target.value);
      document.getElementById("val-grav").innerText = e.target.value;
      if (!Simulations.simplePendulum.state.isPlaying)
        Simulations.simplePendulum.draw();
    });
  } else if (exp.id === "projectile-motion") {
    Simulations.projectileMotion.init("sim-canvas");

    document.getElementById("proj-launch").addEventListener("click", () => {
      Simulations.projectileMotion.launch();
    });

    document.getElementById("inp-vel").addEventListener("input", (e) => {
      Simulations.projectileMotion.state.velocity = parseFloat(e.target.value);
      document.getElementById("val-vel").innerText = e.target.value;
      if (!Simulations.projectileMotion.state.isPlaying)
        Simulations.projectileMotion.draw();
    });

    document.getElementById("inp-ang").addEventListener("input", (e) => {
      Simulations.projectileMotion.state.angle = parseFloat(e.target.value);
      document.getElementById("val-ang").innerText = e.target.value;
      if (!Simulations.projectileMotion.state.isPlaying)
        Simulations.projectileMotion.draw();
    });
  } else if (exp.id === "free-fall") {
    Simulations.freeFall.init("sim-canvas");
    document
      .getElementById("ff-drop")
      .addEventListener("click", () => Simulations.freeFall.drop());
    document.getElementById("inp-height").addEventListener("input", (e) => {
      Simulations.freeFall.state.height = parseFloat(e.target.value);
      document.getElementById("val-height").innerText = e.target.value;
      if (!Simulations.freeFall.state.isPlaying) Simulations.freeFall.draw();
    });
    document.getElementById("inp-vacuum").addEventListener("change", (e) => {
      Simulations.freeFall.state.vacuum = e.target.checked;
    });
  } else if (exp.id === "vernier-caliper") {
    Simulations.vernierCaliper.init("sim-canvas");
    document.getElementById("inp-jaw").addEventListener("input", (e) => {
      Simulations.vernierCaliper.state.jawPosition = parseFloat(e.target.value);
      document.getElementById("val-jaw").innerText = parseFloat(
        e.target.value,
      ).toFixed(1);
      Simulations.vernierCaliper.draw();
    });
    document.getElementById("inp-zoom").addEventListener("input", (e) => {
      Simulations.vernierCaliper.state.zoom = parseFloat(e.target.value);
      document.getElementById("val-zoom").innerText =
        parseFloat(e.target.value).toFixed(1) + "x";
      Simulations.vernierCaliper.draw();
    });
  } else if (exp.id === "meter-bridge") {
    Simulations.meterBridge.init("sim-canvas");
    document.getElementById("mb-find-null").addEventListener("click", () => {
      Simulations.meterBridge.state.jockeyPos =
        (Simulations.meterBridge.state.unknownR * 100) /
        (Simulations.meterBridge.state.knownR +
          Simulations.meterBridge.state.unknownR);
      document.getElementById("inp-pos").value =
        Simulations.meterBridge.state.jockeyPos;
      document.getElementById("val-pos").innerText =
        Simulations.meterBridge.state.jockeyPos.toFixed(1);
      Simulations.meterBridge.draw();
    });
    document.getElementById("inp-r").addEventListener("input", (e) => {
      Simulations.meterBridge.state.knownR = parseFloat(e.target.value);
      document.getElementById("val-r").innerText = e.target.value;
      Simulations.meterBridge.draw();
    });
    document.getElementById("inp-pos").addEventListener("input", (e) => {
      Simulations.meterBridge.state.jockeyPos = parseFloat(e.target.value);
      document.getElementById("val-pos").innerText = parseFloat(
        e.target.value,
      ).toFixed(1);
      Simulations.meterBridge.draw();
    });
    document.getElementById("inp-x").addEventListener("input", (e) => {
      Simulations.meterBridge.state.unknownR = parseFloat(e.target.value);
      if (Simulations.meterBridge.state.showUnknown)
        document.getElementById("val-x").innerText = e.target.value;
      Simulations.meterBridge.draw();
    });
    document.getElementById("inp-show-x").addEventListener("change", (e) => {
      Simulations.meterBridge.state.showUnknown = e.target.checked;
      document.getElementById("val-x").innerText = e.target.checked
        ? Simulations.meterBridge.state.unknownR
        : "???";
      Simulations.meterBridge.draw();
    });
  } else if (exp.id === "torsional-pendulum") {
    Simulations.torsionalPendulum.init("sim-canvas");

    document.getElementById("tp-toggle").addEventListener("click", () => {
      Simulations.torsionalPendulum.togglePlay();
    });

    document.getElementById("inp-tp-len").addEventListener("input", (e) => {
      Simulations.torsionalPendulum.state.length = parseFloat(e.target.value);
      document.getElementById("val-tp-len").innerText = e.target.value;
      if (!Simulations.torsionalPendulum.state.isPlaying)
        Simulations.torsionalPendulum.draw();
    });

    document.getElementById("inp-tp-rad").addEventListener("input", (e) => {
      Simulations.torsionalPendulum.state.radius = parseFloat(e.target.value);
      document.getElementById("val-tp-rad").innerText = e.target.value;
      if (!Simulations.torsionalPendulum.state.isPlaying)
        Simulations.torsionalPendulum.draw();
    });

    document.getElementById("inp-tp-ang").addEventListener("input", (e) => {
      Simulations.torsionalPendulum.state.amplitude = parseFloat(
        e.target.value,
      );
      document.getElementById("val-tp-ang").innerText = e.target.value;
      if (!Simulations.torsionalPendulum.state.isPlaying)
        Simulations.torsionalPendulum.draw();
    });
  }
}

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  // Setup clock
  setInterval(() => {
    const el = document.getElementById("nav-clock");
    if (el) {
      el.innerText = new Date().toLocaleTimeString("en-US", { hour12: false });
    }
  }, 1000);

  // Initial navigation
  navigate("home");
});
