// ==========================================
// 1. BIBLIOTECA DE EJERCICIOS PRECARGADA
// ==========================================
const EXERCISE_LIBRARY = [
  // PECHO
  { id: 'bench_bar', name: 'Press de Banca (Barra)', muscle: 'Pecho', type: 'barbell', defaultBar: 20, minReps: 6, maxReps: 10, step: 2.5, rest: 180 },
  { id: 'bench_close', name: 'Press Plano Cerrado', muscle: 'Pecho', type: 'barbell', defaultBar: 20, minReps: 8, maxReps: 12, step: 2.5, rest: 180 },
  { id: 'incline_db', name: 'Press Inclinado Mancuernas (c/u)', muscle: 'Pecho', type: 'dumbbell', defaultBar: 0, minReps: 8, maxReps: 12, step: 2, rest: 120 },
  { id: 'incline_bar', name: 'Press Inclinado Barra', muscle: 'Pecho', type: 'barbell', defaultBar: 20, minReps: 6, maxReps: 10, step: 2.5, rest: 180 },
  { id: 'chest_machine', name: 'Press Pecho en Máquina', muscle: 'Pecho', type: 'machine', defaultBar: 0, minReps: 8, maxReps: 12, step: 5, rest: 180 },
  { id: 'dips', name: 'Fondos (Peso Corporal + Lastre)', muscle: 'Pecho', type: 'bodyweight', defaultBar: 0, minReps: 8, maxReps: 12, step: 2.5, rest: 90 },
  { id: 'pec_deck', name: 'Aperturas en Máquina / Peck Deck', muscle: 'Pecho', type: 'machine', defaultBar: 0, minReps: 10, maxReps: 15, step: 2.5, rest: 90 },
  { id: 'cable_fly', name: 'Cruce de Poleas', muscle: 'Pecho', type: 'cable', defaultBar: 0, minReps: 12, maxReps: 15, step: 2.5, rest: 90 },

  // ESPALDA
  { id: 'chinups', name: 'Chin-Ups / Dominadas (PC + Lastre)', muscle: 'Espalda', type: 'bodyweight', defaultBar: 0, minReps: 6, maxReps: 10, step: 2.5, rest: 180 },
  { id: 'heavy_row', name: 'Remo Pesado (Barra / T)', muscle: 'Espalda', type: 'barbell', defaultBar: 20, minReps: 6, maxReps: 10, step: 2.5, rest: 120 },
  { id: 'lat_pulldown', name: 'Jalones al Pecho', muscle: 'Espalda', type: 'cable', defaultBar: 0, minReps: 8, maxReps: 12, step: 5, rest: 90 },
  { id: 'lat_close', name: 'Jalones Altos Agarre Cerrado', muscle: 'Espalda', type: 'cable', defaultBar: 0, minReps: 8, maxReps: 12, step: 5, rest: 180 },
  { id: 'low_row', name: 'Remo Bajo en Polea', muscle: 'Espalda', type: 'cable', defaultBar: 0, minReps: 8, maxReps: 12, step: 5, rest: 180 },
  { id: 'db_row', name: 'Remo Unilateral Mancuerna', muscle: 'Espalda', type: 'dumbbell', defaultBar: 0, minReps: 8, maxReps: 12, step: 2, rest: 90 },
  { id: 'pullover_cable', name: 'Pullover con Polea Alta', muscle: 'Espalda', type: 'cable', defaultBar: 0, minReps: 10, maxReps: 15, step: 2.5, rest: 60 },
  { id: 'back_ext', name: 'Extensión de Espalda (Hiperextensiones)', muscle: 'Espalda', type: 'bodyweight', defaultBar: 0, minReps: 10, maxReps: 15, step: 5, rest: 180 },

  // HOMBRO
  { id: 'ohp_bar', name: 'Press Militar (Barra)', muscle: 'Hombro', type: 'barbell', defaultBar: 20, minReps: 6, maxReps: 10, step: 2.5, rest: 180 },
  { id: 'ohp_smith', name: 'Press Militar Smith', muscle: 'Hombro', type: 'machine', defaultBar: 10, minReps: 8, maxReps: 12, step: 2.5, rest: 180 },
  { id: 'ohp_db', name: 'Press Hombro Mancuernas (c/u)', muscle: 'Hombro', type: 'dumbbell', defaultBar: 0, minReps: 8, maxReps: 12, step: 2, rest: 120 },
  { id: 'lat_raise', name: 'Vuelos / Elevaciones Laterales (c/u)', muscle: 'Hombro', type: 'dumbbell', defaultBar: 0, minReps: 12, maxReps: 15, step: 1, rest: 120 },
  { id: 'lat_raise_cable', name: 'Elevaciones Laterales Polea', muscle: 'Hombro', type: 'cable', defaultBar: 0, minReps: 12, maxReps: 15, step: 1.25, rest: 90 },
  { id: 'face_pull', name: 'Face Pull con Polea', muscle: 'Hombro', type: 'cable', defaultBar: 0, minReps: 12, maxReps: 15, step: 2.5, rest: 60 },
  { id: 'rear_delt', name: 'Pájaros / Posterior en Máquina', muscle: 'Hombro', type: 'machine', defaultBar: 0, minReps: 12, maxReps: 15, step: 2.5, rest: 90 },

  // BÍCEPS Y TRÍCEPS
  { id: 'french_press', name: 'Press Francés (Barra Z)', muscle: 'Tríceps', type: 'barbell', defaultBar: 10, minReps: 8, maxReps: 12, step: 2.5, rest: 180 },
  { id: 'tricep_ext', name: 'Extensión Tríceps Polea', muscle: 'Tríceps', type: 'cable', defaultBar: 0, minReps: 10, maxReps: 15, step: 2.5, rest: 90 },
  { id: 'overhead_tricep', name: 'Extensión Tríceps Trasnuca Polea', muscle: 'Tríceps', type: 'cable', defaultBar: 0, minReps: 10, maxReps: 15, step: 2.5, rest: 90 },
  { id: 'bicep_curl', name: 'Bicep Curls (Barra / Mancuerna)', muscle: 'Bíceps', type: 'barbell', defaultBar: 10, minReps: 8, maxReps: 12, step: 2.5, rest: 60 },
  { id: 'curl_cable', name: 'Curl Bíceps en Cable', muscle: 'Bíceps', type: 'cable', defaultBar: 0, minReps: 10, maxReps: 15, step: 2.5, rest: 60 },
  { id: 'hammer_curl', name: 'Hammer Curls / Martillo (c/u)', muscle: 'Bíceps', type: 'dumbbell', defaultBar: 0, minReps: 8, maxReps: 12, step: 2, rest: 90 },
  { id: 'preacher_curl', name: 'Curl Predicador / Scott', muscle: 'Bíceps', type: 'machine', defaultBar: 0, minReps: 8, maxReps: 12, step: 2.5, rest: 90 },

  // PIERNA
  { id: 'squat_smith', name: 'Sentadilla Smith', muscle: 'Pierna', type: 'machine', defaultBar: 15, minReps: 6, maxReps: 10, step: 5, rest: 180 },
  { id: 'squat_free', name: 'Sentadilla Libre con Barra', muscle: 'Pierna', type: 'barbell', defaultBar: 20, minReps: 6, maxReps: 10, step: 5, rest: 180 },
  { id: 'leg_press', name: 'Prensa de Piernas', muscle: 'Pierna', type: 'machine', defaultBar: 0, minReps: 8, maxReps: 12, step: 10, rest: 180 },
  { id: 'bulgarian', name: 'Sentadillas Búlgaras (c/u)', muscle: 'Pierna', type: 'dumbbell', defaultBar: 0, minReps: 8, maxReps: 12, step: 2, rest: 180 },
  { id: 'deadlift', name: 'Peso Muerto Convencional', muscle: 'Pierna', type: 'barbell', defaultBar: 20, minReps: 5, maxReps: 8, step: 5, rest: 180 },
  { id: 'rdl', name: 'Peso Muerto Rumano (RDL)', muscle: 'Pierna', type: 'barbell', defaultBar: 20, minReps: 8, maxReps: 12, step: 5, rest: 180 },
  { id: 'hip_thrust', name: 'Puente / Hip Thrust', muscle: 'Pierna', type: 'barbell', defaultBar: 20, minReps: 8, maxReps: 12, step: 5, rest: 180 },
  { id: 'leg_curl', name: 'Curl Isquiotibial', muscle: 'Pierna', type: 'machine', defaultBar: 0, minReps: 10, maxReps: 15, step: 5, rest: 180 },
  { id: 'leg_ext', name: 'Extensiones de Cuádriceps', muscle: 'Pierna', type: 'machine', defaultBar: 0, minReps: 10, maxReps: 15, step: 5, rest: 180 },
  { id: 'step_ups', name: 'Zancadas / DB Step-Ups (c/u)', muscle: 'Pierna', type: 'dumbbell', defaultBar: 0, minReps: 8, maxReps: 12, step: 2, rest: 120 },
  { id: 'calves', name: 'Pantorrilla (Elevación Talones)', muscle: 'Pierna', type: 'machine', defaultBar: 0, minReps: 10, maxReps: 15, step: 5, rest: 120 }
];

// ==========================================
// 2. TUS RUTINAS PPL A/B PRECARGADAS
// ==========================================
const DEFAULT_ROUTINES = [
  {
    id: 'push_a', name: 'Empuje A',
    items: [
      { exId: 'bench_bar', sets: 4, rest: 180 },
      { exId: 'ohp_bar', sets: 4, rest: 180 },
      { exId: 'incline_db', sets: 4, rest: 120 },
      { exId: 'lat_raise', sets: 4, rest: 120 },
      { exId: 'dips', sets: 4, rest: 90 },
      { exId: 'tricep_ext', sets: 4, rest: 90 }
    ]
  },
  {
    id: 'pull_a', name: 'Espalda / Jalón A',
    items: [
      { exId: 'chinups', sets: 4, rest: 180 },
      { exId: 'heavy_row', sets: 4, rest: 120 },
      { exId: 'lat_pulldown', sets: 4, rest: 90 },
      { exId: 'pullover_cable', sets: 4, rest: 60 },
      { exId: 'face_pull', sets: 4, rest: 45 },
      { exId: 'bicep_curl', sets: 4, rest: 60 },
      { exId: 'hammer_curl', sets: 4, rest: 60 }
    ]
  },
  {
    id: 'legs_a', name: 'Pierna A',
    items: [
      { exId: 'squat_smith', sets: 4, rest: 180 },
      { exId: 'leg_press', sets: 4, rest: 180 },
      { exId: 'hip_thrust', sets: 4, rest: 180 },
      { exId: 'leg_curl', sets: 4, rest: 180 },
      { exId: 'leg_ext', sets: 4, rest: 180 },
      { exId: 'calves', sets: 4, rest: 180 }
    ]
  },
  {
    id: 'push_b', name: 'Empuje B',
    items: [
      { exId: 'french_press', sets: 4, rest: 180 },
      { exId: 'bench_close', sets: 4, rest: 180 },
      { exId: 'lat_raise', sets: 4, rest: 180 },
      { exId: 'ohp_smith', sets: 4, rest: 180 },
      { exId: 'chest_machine', sets: 4, rest: 180 }
    ]
  },
  {
    id: 'pull_b', name: 'Jalón B',
    items: [
      { exId: 'lat_close', sets: 4, rest: 180 },
      { exId: 'low_row', sets: 4, rest: 180 },
      { exId: 'face_pull', sets: 4, rest: 180 },
      { exId: 'curl_cable', sets: 4, rest: 60 },
      { exId: 'hammer_curl', sets: 3, rest: 180 },
      { exId: 'chinups', sets: 4, rest: 180 }
    ]
  },
  {
    id: 'legs_b', name: 'Pierna B',
    items: [
      { exId: 'bulgarian', sets: 4, rest: 180 },
      { exId: 'deadlift', sets: 4, rest: 180 },
      { exId: 'step_ups', sets: 4, rest: 120 },
      { exId: 'calves', sets: 4, rest: 120 },
      { exId: 'back_ext', sets: 4, rest: 180 }
    ]
  }
];

// ==========================================
// 3. ESTADO GLOBAL, VOZ Y SONIDO (AUDIO WEB API)
// ==========================================
const STORAGE_KEY = 'gym_pro_v1_data';
let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
  routines: DEFAULT_ROUTINES,
  customExercises: [],
  logs: [],
  activeWorkout: null
};

let currentTab = 'train';
let editingRoutineId = null;
let wakeLock = null;
let voiceEnabled = true;

// Estado del Modo Guiado (Temporizador Pantalla Completa)
let guided = {
  active: true,       // Abre modo guiado por defecto al iniciar rutina
  phase: 'work',      // 'work' (haciendo serie) | 'rest' (descansando)
  exIdx: 0,
  setIdx: 0,
  secondsLeft: 0,
  elapsedWork: 0,
  autoWorkLimit: 0,   // 0 = manual (recomendado), >0 = segundos fijos por serie
  paused: false,
  interval: null
};

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getAllExercises() {
  return [...EXERCISE_LIBRARY, ...state.customExercises];
}

function getExercise(exId) {
  return getAllExercises().find(e => e.id === exId) || { id: exId, name: exId, muscle: 'Otro', type: 'machine', defaultBar: 0, minReps: 8, maxReps: 12, step: 2.5, rest: 120 };
}

// Síntesis de voz en Español + Pitido sin archivos externos
function speak(text) {
  if (!voiceEnabled || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'es-ES';
    utter.rate = 1.05;
    utter.pitch = 1.0;
    window.speechSynthesis.speak(utter);
  } catch (e) {}
}

function playBeep(freq = 880, duration = 0.18) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

// ==========================================
// 4. MOTOR DE SOBRECARGA PROGRESIVA
// ==========================================
function getProgressiveOverloadAdvice(exId) {
  const ex = getExercise(exId);
  for (let i = state.logs.length - 1; i >= 0; i--) {
    const entry = state.logs[i].entries.find(e => e.exId === exId);
    if (entry && entry.sets && entry.sets.length > 0) {
      const validSets = entry.sets.filter(s => s.reps > 0);
      if (validSets.length === 0) continue;

      const maxWeight = Math.max(...validSets.map(s => Number(s.weight)));
      const topSets = validSets.filter(s => Number(s.weight) === maxWeight);
      const repsList = topSets.map(s => Number(s.reps));
      const allHitCeiling = topSets.length >= 2 && repsList.every(r => r >= ex.maxReps);
      const anyHardFail = repsList.some(r => r < ex.minReps);

      if (allHitCeiling) {
        const nextWeight = +(maxWeight + ex.step).toFixed(2);
        return {
          status: 'up',
          lastWeight: maxWeight,
          suggestedWeight: nextWeight,
          text: `🔥 ¡Meta superada! Última vez: ${maxWeight} kg (${repsList.join('/')} reps). Sube hoy a ${nextWeight} kg (meta: ${ex.minReps} reps).`
        };
      } else if (anyHardFail) {
        return {
          status: 'hold',
          lastWeight: maxWeight,
          suggestedWeight: maxWeight,
          text: `⚠️ Consolidar: Última vez ${maxWeight} kg (${repsList.join('/')} reps). Mantén ${maxWeight} kg hasta superar ${ex.minReps} reps.`
        };
      } else {
        return {
          status: 'reps',
          lastWeight: maxWeight,
          suggestedWeight: maxWeight,
          text: `📈 Doble progresión: Última vez ${maxWeight} kg (${repsList.join('/')} reps). Mantén ${maxWeight} kg y busca llegar a ${ex.maxReps} reps.`
        };
      }
    }
  }
  return {
    status: 'new',
    lastWeight: ex.defaultBar || 0,
    suggestedWeight: ex.defaultBar || 0,
    text: `🆕 Primer registro: Rango ${ex.minReps}-${ex.maxReps} reps. Elige peso exigente.`
  };
}

// ==========================================
// 5. RENDERIZADO PRINCIPAL
// ==========================================
function switchTab(tab) {
  currentTab = tab;
  ['train', 'routines', 'history'].forEach(t => {
    const btn = document.getElementById(`tab-${t}`);
    btn.className = t === tab
      ? 'flex-1 py-3 text-orange-500 border-b-2 border-orange-500 font-bold'
      : 'flex-1 py-3 text-slate-400';
  });
  render();
}

function render() {
  const container = document.getElementById('app-content');
  if (currentTab === 'train') renderTrainTab(container);
  else if (currentTab === 'routines') renderRoutinesTab(container);
  else if (currentTab === 'history') renderHistoryTab(container);
}

// --- PESTAÑA 1: ENTRENAR ---
function renderTrainTab(container) {
  if (!state.activeWorkout) {
    container.innerHTML = `
      <div class="space-y-4">
        <div class="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-4 flex justify-between items-center">
          <div>
            <h2 class="text-base font-bold text-white mb-0.5">Selecciona tu sesión</h2>
            <p class="text-xs text-slate-400">Incluye temporizador guiado y voz 3-2-1.</p>
          </div>
          <button onclick="voiceEnabled=!voiceEnabled; render();" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${voiceEnabled ? 'bg-orange-500/20 border-orange-500 text-orange-300' : 'bg-slate-800 border-slate-700 text-slate-400'}">
            ${voiceEnabled ? '🔊 Voz ON' : '🔇 Voz OFF'}
          </button>
        </div>
        <div class="grid gap-3">
          ${state.routines.map(r => `
            <div class="bg-slate-800 border border-slate-700 rounded-2xl p-4 flex justify-between items-center">
              <div>
                <h3 class="font-bold text-lg text-white">${r.name}</h3>
                <p class="text-xs text-slate-400">${r.items.length} ejercicios · ${r.items.reduce((a, b) => a + b.sets, 0)} series</p>
              </div>
              <button onclick="startWorkout('${r.id}')" class="px-5 py-3 bg-orange-500 hover:bg-orange-600 text-slate-950 font-extrabold rounded-xl text-sm shadow-lg">
                INICIAR
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    return;
  }

  // Si el Modo Guiado está activo, renderizar pantalla completa estilo Interval Timer
  if (guided.active) {
    renderGuidedScreen(container);
    return;
  }

  // Vista de Lista Completa (por si el usuario minimiza el modo guiado)
  const w = state.activeWorkout;
  container.innerHTML = `
    <div class="space-y-4">
      <div class="flex justify-between items-center bg-slate-800 p-3.5 rounded-2xl border border-slate-700">
        <div>
          <span class="text-xs text-orange-400 font-semibold uppercase">Vista Lista</span>
          <h2 class="text-lg font-extrabold text-white">${w.routineName}</h2>
        </div>
        <div class="flex gap-2">
          <button onclick="guided.active=true; render();" class="px-3 py-2 bg-orange-500 text-slate-950 rounded-xl text-xs font-extrabold">⏱️ Modo Guiado</button>
          <button onclick="finishWorkout()" class="px-3 py-2 bg-emerald-500 text-slate-950 rounded-xl text-xs font-extrabold">Finalizar ✔</button>
        </div>
      </div>

      ${w.entries.map((entry, exIdx) => {
        const ex = getExercise(entry.exId);
        const advice = getProgressiveOverloadAdvice(entry.exId);
        return `
          <div class="bg-slate-800/90 border border-slate-700 rounded-2xl p-4 space-y-3">
            <div class="flex justify-between items-start gap-2">
              <div>
                <span class="text-[11px] uppercase px-2 py-0.5 rounded bg-slate-700 text-slate-300">${ex.muscle}</span>
                <h3 class="text-base font-bold text-white mt-1">${ex.name}</h3>
              </div>
              <button onclick="openSwapExercise(${exIdx})" class="text-xs px-2.5 py-1.5 bg-slate-700 text-orange-300 rounded-lg">🔄 Cambiar</button>
            </div>
            <div class="p-2.5 rounded-xl text-xs bg-slate-900 border border-slate-700 text-slate-300">${advice.text}</div>
            <div class="space-y-2">
              ${entry.sets.map((s, sIdx) => `
                <div class="grid grid-cols-12 gap-1.5 items-center p-1.5 rounded-xl ${s.done ? 'bg-emerald-950/40 border border-emerald-800/60' : 'bg-slate-900/70'}">
                  <div class="col-span-1 text-center font-bold text-xs text-slate-400">${sIdx + 1}</div>
                  <div class="col-span-5 flex items-center justify-between bg-slate-800 rounded-lg px-1 py-1">
                    <button onclick="stepWeight(${exIdx}, ${sIdx}, -${ex.step})" class="w-7 h-7 bg-slate-700 rounded font-bold">-</button>
                    <input type="number" step="0.5" value="${s.weight}" onchange="updateSetField(${exIdx}, ${sIdx}, 'weight', this.value)" class="w-12 text-center bg-transparent font-bold text-sm text-white" />
                    <button onclick="stepWeight(${exIdx}, ${sIdx}, ${ex.step})" class="w-7 h-7 bg-slate-700 rounded font-bold text-orange-400">+</button>
                  </div>
                  <div class="col-span-3">
                    <input type="number" placeholder="${ex.minReps}-${ex.maxReps}" value="${s.reps || ''}" onchange="updateSetField(${exIdx}, ${sIdx}, 'reps', this.value)" class="w-full py-1.5 text-center bg-slate-800 rounded-lg font-bold text-sm text-white border border-slate-700" />
                  </div>
                  <div class="col-span-3">
                    <button onclick="jumpToGuidedSet(${exIdx}, ${sIdx})" class="w-full py-1.5 rounded-lg font-bold text-xs ${s.done ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-200'}">
                      ${s.done ? '✔' : 'Ir'}
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// --- PANTALLA DE MODO GUIADO (ESTILO TEMPORIZADOR CON VOZ 3-2-1) ---
function renderGuidedScreen(container) {
  const w = state.activeWorkout;
  const entry = w.entries[guided.exIdx];
  if (!entry) {
    finishWorkout();
    return;
  }
  const ex = getExercise(entry.exId);
  const currentSet = entry.sets[guided.setIdx];
  const advice = getProgressiveOverloadAdvice(entry.exId);

  // Calcular qué sigue después de este paso
  let nextLabel = 'Fin de la rutina';
  if (guided.phase === 'work') {
    nextLabel = `Descanso (${formatTime(entry.rest)})`;
  } else {
    if (guided.setIdx + 1 < entry.sets.length) {
      nextLabel = `Serie ${guided.setIdx + 2} de ${ex.name}`;
    } else if (guided.exIdx + 1 < w.entries.length) {
      nextLabel = getExercise(w.entries[guided.exIdx + 1].exId).name;
    }
  }

  const isWork = guided.phase === 'work';
  const ringColor = isWork ? 'border-orange-500 bg-orange-950/20' : 'border-emerald-500 bg-emerald-950/30';
  const mainTimerText = isWork
    ? (guided.autoWorkLimit > 0 ? formatTime(guided.secondsLeft) : formatTime(guided.elapsedWork))
    : formatTime(guided.secondsLeft);

  container.innerHTML = `
    <div class="space-y-4">
      <!-- Barra superior de estado -->
      <div class="flex justify-between items-center text-xs bg-slate-800/90 px-3.5 py-2.5 rounded-2xl border border-slate-700">
        <button onclick="guided.active=false; render();" class="text-slate-300 font-bold">☰ Ver Lista</button>
        <span class="font-bold text-orange-400">Ejercicio ${guided.exIdx + 1}/${w.entries.length} · Serie ${guided.setIdx + 1}/${entry.sets.length}</span>
        <button onclick="voiceEnabled=!voiceEnabled; render();" class="font-bold ${voiceEnabled ? 'text-emerald-400' : 'text-slate-500'}">
          ${voiceEnabled ? '🔊 Voz' : '🔇 Mute'}
        </button>
      </div>

      <!-- Indicador NEXT UP -->
      <div class="text-center">
        <div class="text-[11px] uppercase tracking-widest text-slate-400">Siguiente</div>
        <div class="text-sm font-bold ${isWork ? 'text-emerald-400' : 'text-orange-400'}">${nextLabel}</div>
      </div>

      <!-- Tarjeta Central de Enfoque -->
      <div class="rounded-3xl border-2 ${ringColor} p-5 text-center space-y-4 shadow-xl">
        <div>
          <span class="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${isWork ? 'bg-orange-500 text-slate-950' : 'bg-emerald-500 text-slate-950'}">
            ${isWork ? '🔥 EN SERIE (TRABAJO)' : '⏳ DESCANSO'}
          </span>
          <h2 class="text-2xl font-black text-white mt-3 leading-tight">${ex.name}</h2>
          <p class="text-xs text-slate-300 mt-1">${advice.text}</p>
        </div>

        <!-- Reloj Gigante -->
        <div id="guidedClock" class="text-6xl font-mono font-black tracking-tight ${isWork ? 'text-white' : 'text-emerald-400'}">
          ${mainTimerText}
        </div>

        <!-- Selector opcional de modo de serie (Libre vs 30s/45s) -->
        ${isWork ? `
          <div class="flex justify-center gap-1.5 text-[11px]">
            <button onclick="setAutoWorkLimit(0)" class="px-2.5 py-1 rounded-lg ${guided.autoWorkLimit === 0 ? 'bg-orange-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'}">Libre (Recomendado)</button>
            <button onclick="setAutoWorkLimit(30)" class="px-2.5 py-1 rounded-lg ${guided.autoWorkLimit === 30 ? 'bg-orange-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'}">30s Auto</button>
            <button onclick="setAutoWorkLimit(45)" class="px-2.5 py-1 rounded-lg ${guided.autoWorkLimit === 45 ? 'bg-orange-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'}">45s Auto</button>
          </div>
        ` : `
          <div class="flex justify-center gap-2">
            <button onclick="adjustGuidedRest(-15)" class="px-3 py-1.5 bg-slate-800 rounded-xl text-xs font-bold border border-slate-700">-15s</button>
            <button onclick="adjustGuidedRest(30)" class="px-3 py-1.5 bg-slate-800 rounded-xl text-xs font-bold border border-slate-700">+30s</button>
          </div>
        `}

        <!-- Controles de Peso y Repeticiones de la serie actual -->
        <div class="bg-slate-900/90 border border-slate-700 rounded-2xl p-3.5 grid grid-cols-2 gap-3 text-left">
          <div>
            <label class="text-[11px] text-slate-400 block mb-1">Peso Total (kg)</label>
            <div class="flex items-center justify-between bg-slate-800 rounded-xl p-1">
              <button onclick="stepWeight(${guided.exIdx}, ${guided.setIdx}, -${ex.step})" class="w-9 h-9 bg-slate-700 rounded-lg font-bold text-lg">-</button>
              <input type="number" step="0.5" value="${currentSet.weight}" onchange="updateSetField(${guided.exIdx}, ${guided.setIdx}, 'weight', this.value)"
                class="w-14 text-center bg-transparent font-extrabold text-base text-white" />
              <button onclick="stepWeight(${guided.exIdx}, ${guided.setIdx}, ${ex.step})" class="w-9 h-9 bg-slate-700 rounded-lg font-bold text-lg text-orange-400">+</button>
            </div>
          </div>

          <div>
            <label class="text-[11px] text-slate-400 block mb-1">Reps Logradas (${ex.minReps}-${ex.maxReps})</label>
            <div class="flex items-center justify-between bg-slate-800 rounded-xl p-1">
              <button onclick="stepReps(${guided.exIdx}, ${guided.setIdx}, -1)" class="w-9 h-9 bg-slate-700 rounded-lg font-bold text-lg">-</button>
              <input type="number" value="${currentSet.reps || ex.minReps}" onchange="updateSetField(${guided.exIdx}, ${guided.setIdx}, 'reps', this.value)"
                class="w-12 text-center bg-transparent font-extrabold text-base text-white" />
              <button onclick="stepReps(${guided.exIdx}, ${guided.setIdx}, 1)" class="w-9 h-9 bg-slate-700 rounded-lg font-bold text-lg text-emerald-400">+</button>
            </div>
          </div>
        </div>

        <!-- Botón de Acción Principal -->
        ${isWork ? `
          <button onclick="completeGuidedWorkSet()" class="w-full py-4 bg-orange-500 hover:bg-orange-600 text-slate-950 font-black rounded-2xl text-base shadow-lg">
            ✔ TERMINÉ SERIE → DESCANSAR (${formatTime(entry.rest)})
          </button>
        ` : `
          <button onclick="finishGuidedRestAndAdvance()" class="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black rounded-2xl text-base shadow-lg">
            ⏭ SALTAR DESCANSO E INICIAR SIGUIENTE
          </button>
        `}
      </div>

      <!-- Controles inferiores: Pausar, Cambiar ejercicio, Finalizar -->
      <div class="grid grid-cols-3 gap-2 text-xs font-bold">
        <button onclick="toggleGuidedPause()" class="py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-200">
          ${guided.paused ? '▶ Reanudar' : '⏸ Pausar'}
        </button>
        <button onclick="openSwapExercise(${guided.exIdx})" class="py-3 bg-slate-800 border border-slate-700 rounded-xl text-orange-300">
          🔄 Cambiar Ej.
        </button>
        <button onclick="finishWorkout()" class="py-3 bg-slate-800 border border-emerald-700/60 rounded-xl text-emerald-400">
          🏁 Terminar Todo
        </button>
      </div>
    </div>
  `;
}

// ==========================================
// 6. MOTOR DEL TEMPORIZADOR GUIADO CON VOZ 3-2-1
// ==========================================
function startWorkout(routineId) {
  const routine = state.routines.find(r => r.id === routineId);
  if (!routine) return;

  state.activeWorkout = {
    routineId: routine.id,
    routineName: routine.name,
    startTime: new Date().toISOString(),
    entries: routine.items.map(item => {
      const ex = getExercise(item.exId);
      const advice = getProgressiveOverloadAdvice(item.exId);
      const initialWeight = advice.suggestedWeight || ex.defaultBar || 0;
      return {
        exId: item.exId,
        rest: item.rest || ex.rest,
        barWeight: ex.defaultBar || 0,
        sets: Array.from({ length: item.sets }, () => ({
          weight: initialWeight,
          reps: ex.minReps,
          done: false
        }))
      };
    })
  };

  guided.active = true;
  guided.phase = 'work';
  guided.exIdx = 0;
  guided.setIdx = 0;
  guided.elapsedWork = 0;
  guided.secondsLeft = guided.autoWorkLimit;
  guided.paused = false;

  const firstEx = getExercise(state.activeWorkout.entries[0].exId);
  speak(`Iniciando ${routine.name}. Serie 1 de ${firstEx.name}`);
  startGuidedTicker();
  saveState();
  render();
}

function startGuidedTicker() {
  clearInterval(guided.interval);
  guided.interval = setInterval(() => {
    if (!state.activeWorkout || guided.paused) return;

    if (guided.phase === 'work') {
      if (guided.autoWorkLimit > 0) {
        guided.secondsLeft--;
        if (guided.secondsLeft === 3) { playBeep(660, 0.15); speak('3'); }
        if (guided.secondsLeft === 2) { playBeep(660, 0.15); speak('2'); }
        if (guided.secondsLeft === 1) { playBeep(660, 0.15); speak('1'); }
        if (guided.secondsLeft <= 0) {
          completeGuidedWorkSet();
          return;
        }
      } else {
        guided.elapsedWork++;
      }
    } else if (guided.phase === 'rest') {
      guided.secondsLeft--;

      // Cuenta regresiva en voz alta 3, 2, 1 + nombre del siguiente ejercicio
      if (guided.secondsLeft === 4) {
        const nextText = getNextExerciseVoiceLabel();
        speak(`Prepárate para ${nextText}`);
      } else if (guided.secondsLeft === 3) {
        playBeep(700, 0.15);
        speak('3');
      } else if (guided.secondsLeft === 2) {
        playBeep(700, 0.15);
        speak('2');
      } else if (guided.secondsLeft === 1) {
        playBeep(700, 0.15);
        speak('1');
      } else if (guided.secondsLeft <= 0) {
        playBeep(1046, 0.4);
        if (navigator.vibrate) navigator.vibrate([300, 100, 300]);
        finishGuidedRestAndAdvance();
        return;
      }
    }

    const clockEl = document.getElementById('guidedClock');
    if (clockEl) {
      clockEl.textContent = guided.phase === 'work'
        ? (guided.autoWorkLimit > 0 ? formatTime(guided.secondsLeft) : formatTime(guided.elapsedWork))
        : formatTime(guided.secondsLeft);
    }
  }, 1000);
}

function getNextExerciseVoiceLabel() {
  const w = state.activeWorkout;
  const entry = w.entries[guided.exIdx];
  if (guided.setIdx + 1 < entry.sets.length) {
    return `serie ${guided.setIdx + 2} de ${getExercise(entry.exId).name}`;
  } else if (guided.exIdx + 1 < w.entries.length) {
    return getExercise(w.entries[guided.exIdx + 1].exId).name;
  }
  return 'finalizar rutina';
}

function completeGuidedWorkSet() {
  const w = state.activeWorkout;
  const entry = w.entries[guided.exIdx];
  const set = entry.sets[guided.setIdx];
  set.done = true;
  if (!set.reps) set.reps = getExercise(entry.exId).minReps;

  playBeep(523, 0.25);

  // Verificar si era la última serie del último ejercicio
  const isLastSetOfExercise = guided.setIdx + 1 >= entry.sets.length;
  const isLastExercise = guided.exIdx + 1 >= w.entries.length;

  if (isLastSetOfExercise && isLastExercise) {
    speak('¡Entrenamiento completado! Excelente trabajo.');
    finishWorkout();
    return;
  }

  guided.phase = 'rest';
  guided.secondsLeft = entry.rest;
  speak(`Descanso de ${Math.round(entry.rest / 60 * 10) / 10} minutos`);
  saveState();
  render();
}

function finishGuidedRestAndAdvance() {
  const w = state.activeWorkout;
  const entry = w.entries[guided.exIdx];

  if (guided.setIdx + 1 < entry.sets.length) {
    guided.setIdx++;
  } else if (guided.exIdx + 1 < w.entries.length) {
    guided.exIdx++;
    guided.setIdx = 0;
  } else {
    finishWorkout();
    return;
  }

  guided.phase = 'work';
  guided.elapsedWork = 0;
  guided.secondsLeft = guided.autoWorkLimit;

  const nextEx = getExercise(w.entries[guided.exIdx].exId);
  speak(`¡Ya! Serie ${guided.setIdx + 1} de ${nextEx.name}`);
  saveState();
  render();
}

function setAutoWorkLimit(sec) {
  guided.autoWorkLimit = sec;
  guided.secondsLeft = sec;
  guided.elapsedWork = 0;
  render();
}

function adjustGuidedRest(delta) {
  guided.secondsLeft = Math.max(5, guided.secondsLeft + delta);
  render();
}

function toggleGuidedPause() {
  guided.paused = !guided.paused;
  render();
}

function jumpToGuidedSet(exIdx, sIdx) {
  guided.exIdx = exIdx;
  guided.setIdx = sIdx;
  guided.phase = 'work';
  guided.elapsedWork = 0;
  guided.secondsLeft = guided.autoWorkLimit;
  guided.active = true;
  render();
}

function stepWeight(exIdx, sIdx, delta) {
  const entry = state.activeWorkout.entries[exIdx];
  const next = Math.max(0, +(Number(entry.sets[sIdx].weight) + delta).toFixed(2));
  entry.sets[sIdx].weight = next;
  for (let i = sIdx + 1; i < entry.sets.length; i++) {
    if (!entry.sets[i].done) entry.sets[i].weight = next;
  }
  saveState();
  render();
}

function stepReps(exIdx, sIdx, delta) {
  const entry = state.activeWorkout.entries[exIdx];
  const cur = Number(entry.sets[sIdx].reps) || getExercise(entry.exId).minReps;
  entry.sets[sIdx].reps = Math.max(1, cur + delta);
  saveState();
  render();
}

function updateSetField(exIdx, sIdx, field, val) {
  state.activeWorkout.entries[exIdx].sets[sIdx][field] = Number(val);
  saveState();
}

function openSwapExercise(exIdx) {
  const currentEx = getExercise(state.activeWorkout.entries[exIdx].exId);
  const alternatives = getAllExercises().filter(e => e.muscle === currentEx.muscle && e.id !== currentEx.id);
  const choice = prompt(
    `Cambiar "${currentEx.name}" por:\n` +
    alternatives.map((a, i) => `${i + 1}. ${a.name}`).join('\n') +
    `\n\nEscribe el número:`
  );
  const idx = Number(choice) - 1;
  if (alternatives[idx]) {
    const newEx = alternatives[idx];
    const advice = getProgressiveOverloadAdvice(newEx.id);
    state.activeWorkout.entries[exIdx].exId = newEx.id;
    state.activeWorkout.entries[exIdx].sets.forEach(s => {
      if (!s.done) {
        s.weight = advice.suggestedWeight || newEx.defaultBar || 0;
        s.reps = newEx.minReps;
      }
    });
    saveState();
    render();
  }
}

function finishWorkout() {
  clearInterval(guided.interval);
  const w = state.activeWorkout;
  const cleanedEntries = w.entries.map(e => ({
    exId: e.exId,
    exName: getExercise(e.exId).name,
    sets: e.sets.filter(s => s.done || Number(s.reps) > 0)
  })).filter(e => e.sets.length > 0);

  if (cleanedEntries.length > 0) {
    state.logs.push({
      id: Date.now(),
      date: new Date().toISOString(),
      routineName: w.routineName,
      entries: cleanedEntries
    });
  }
  state.activeWorkout = null;
  saveState();
  switchTab('history');
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

// ==========================================
// 7. EDITOR DE RUTINAS
// ==========================================
function renderRoutinesTab(container) {
  if (editingRoutineId) {
    const r = state.routines.find(x => x.id === editingRoutineId);
    container.innerHTML = `
      <div class="space-y-4">
        <div class="flex justify-between items-center">
          <button onclick="editingRoutineId=null; render();" class="text-sm text-orange-400 font-bold">← Volver</button>
          <button onclick="deleteRoutine('${r.id}')" class="text-xs text-red-400">Eliminar Rutina</button>
        </div>
        <div class="bg-slate-800 p-4 rounded-2xl border border-slate-700">
          <label class="text-xs text-slate-400">Nombre</label>
          <input type="text" value="${r.name}" onchange="renameRoutine('${r.id}', this.value)" class="w-full p-2.5 mt-1 bg-slate-900 border border-slate-700 rounded-xl font-bold text-white" />
        </div>
        <div class="space-y-2">
          ${r.items.map((item, idx) => {
            const ex = getExercise(item.exId);
            return `
              <div class="bg-slate-800 p-3.5 rounded-xl border border-slate-700 flex justify-between items-center gap-2">
                <div>
                  <div class="font-bold text-sm text-white">${ex.name}</div>
                  <div class="flex gap-3 mt-2 text-xs">
                    <label>Series: <input type="number" value="${item.sets}" onchange="updateRoutineItem('${r.id}', ${idx}, 'sets', this.value)" class="w-12 bg-slate-900 text-center rounded p-1 border border-slate-700"></label>
                    <label>Descanso (seg): <input type="number" step="15" value="${item.rest}" onchange="updateRoutineItem('${r.id}', ${idx}, 'rest', this.value)" class="w-16 bg-slate-900 text-center rounded p-1 border border-slate-700"></label>
                  </div>
                </div>
                <div class="flex flex-col gap-1">
                  <button onclick="moveRoutineItem('${r.id}', ${idx}, -1)" class="px-2 py-1 bg-slate-700 rounded text-xs">▲</button>
                  <button onclick="moveRoutineItem('${r.id}', ${idx}, 1)" class="px-2 py-1 bg-slate-700 rounded text-xs">▼</button>
                  <button onclick="removeRoutineItem('${r.id}', ${idx})" class="px-2 py-1 bg-red-900/70 text-red-200 rounded text-xs">✕</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="bg-slate-800/80 p-4 rounded-2xl border border-orange-500/40 space-y-3">
          <h3 class="font-bold text-sm text-orange-400">+ Agregar ejercicio desde Biblioteca</h3>
          <select id="muscleFilter" onchange="filterLibraryList()" class="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm">
            <option value="ALL">Todos los grupos musculares</option>
            <option value="Pecho">Pecho</option>
            <option value="Espalda">Espalda</option>
            <option value="Hombro">Hombro</option>
            <option value="Bíceps">Bíceps</option>
            <option value="Tríceps">Tríceps</option>
            <option value="Pierna">Pierna</option>
          </select>
          <div id="libraryResults" class="max-h-60 overflow-y-auto space-y-1.5"></div>
          <button onclick="createCustomExercisePrompt()" class="w-full py-2 bg-slate-700 rounded-xl text-xs font-bold text-slate-200">+ Crear ejercicio personalizado</button>
        </div>
      </div>
    `;
    filterLibraryList();
    return;
  }

  container.innerHTML = `
    <div class="space-y-4">
      <div class="flex justify-between items-center">
        <h2 class="text-lg font-bold text-white">Tus Rutinas</h2>
        <button onclick="createNewRoutine()" class="px-4 py-2 bg-orange-500 text-slate-950 font-bold rounded-xl text-xs">+ Nueva Rutina</button>
      </div>
      <div class="space-y-2.5">
        ${state.routines.map(r => `
          <div class="bg-slate-800 border border-slate-700 p-4 rounded-2xl flex justify-between items-center">
            <div>
              <h3 class="font-bold text-white">${r.name}</h3>
              <p class="text-xs text-slate-400">${r.items.map(i => getExercise(i.exId).name).join(' · ')}</p>
            </div>
            <button onclick="editingRoutineId='${r.id}'; render();" class="px-3.5 py-2 bg-slate-700 rounded-xl text-xs font-bold text-orange-300 shrink-0 ml-2">✏️ Editar</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function filterLibraryList() {
  const filter = document.getElementById('muscleFilter')?.value || 'ALL';
  const list = getAllExercises().filter(e => filter === 'ALL' || e.muscle === filter);
  const target = document.getElementById('libraryResults');
  if (!target) return;
  target.innerHTML = list.map(ex => `
    <button onclick="addExerciseToRoutine('${editingRoutineId}', '${ex.id}')" class="w-full text-left p-2.5 bg-slate-900 hover:bg-slate-700 rounded-lg flex justify-between items-center text-xs">
      <span class="font-semibold text-white">${ex.name}</span>
      <span class="text-orange-400 font-bold">+ Añadir</span>
    </button>
  `).join('');
}

function createNewRoutine() {
  const name = prompt('Nombre de la nueva rutina:');
  if (!name) return;
  const id = 'rut_' + Date.now();
  state.routines.push({ id, name, items: [] });
  editingRoutineId = id;
  saveState();
  render();
}
function renameRoutine(id, val) { const r = state.routines.find(x => x.id === id); if (r && val.trim()) { r.name = val.trim(); saveState(); } }
function deleteRoutine(id) { if (confirm('¿Eliminar rutina?')) { state.routines = state.routines.filter(x => x.id !== id); editingRoutineId = null; saveState(); render(); } }
function addExerciseToRoutine(rId, exId) { const r = state.routines.find(x => x.id === rId); const ex = getExercise(exId); r.items.push({ exId, sets: 4, rest: ex.rest }); saveState(); render(); }
function updateRoutineItem(rId, idx, field, val) { state.routines.find(x => x.id === rId).items[idx][field] = Number(val); saveState(); }
function moveRoutineItem(rId, idx, dir) { const r = state.routines.find(x => x.id === rId); const t = idx + dir; if (t >= 0 && t < r.items.length) { [r.items[idx], r.items[t]] = [r.items[t], r.items[idx]]; saveState(); render(); } }
function removeRoutineItem(rId, idx) { state.routines.find(x => x.id === rId).items.splice(idx, 1); saveState(); render(); }
function createCustomExercisePrompt() {
  const name = prompt('Nombre del ejercicio:'); if (!name) return;
  const muscle = prompt('Grupo muscular:', 'Pecho') || 'Otro';
  const step = Number(prompt('Salto mínimo en kg:', '2.5')) || 2.5;
  const newEx = { id: 'cust_' + Date.now(), name, muscle, type: 'machine', defaultBar: 0, minReps: 8, maxReps: 12, step, rest: 120 };
  state.customExercises.push(newEx);
  if (editingRoutineId) addExerciseToRoutine(editingRoutineId, newEx.id);
  saveState(); render();
}

// ==========================================
// 8. HISTORIAL Y RESPALDOS
// ==========================================
function renderHistoryTab(container) {
  if (state.logs.length === 0) {
    container.innerHTML = `<div class="text-center py-12 text-slate-400 text-sm">Aún no tienes sesiones registradas.</div>`;
    return;
  }
  container.innerHTML = `
    <div class="space-y-3">
      <h2 class="text-lg font-bold text-white">Historial (${state.logs.length} sesiones)</h2>
      ${[...state.logs].reverse().map(log => {
        const d = new Date(log.date).toLocaleDateString('es-CO', { weekday: 'short', day: 'numeric', month: 'short' });
        return `
          <div class="bg-slate-800 border border-slate-700 rounded-2xl p-4 space-y-2">
            <div class="flex justify-between items-center border-b border-slate-700 pb-2">
              <span class="font-bold text-orange-400">${log.routineName}</span>
              <span class="text-xs text-slate-400">${d}</span>
            </div>
            <div class="space-y-1.5 text-xs">
              ${log.entries.map(e => `<div><span class="font-semibold text-white">${e.exName}:</span> <span class="text-slate-300">${e.sets.map(s => `${s.weight}kg×${s.reps}`).join(' | ')}</span></div>`).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

async function toggleWakeLock() {
  const btn = document.getElementById('wakeLockBtn');
  try {
    if (!wakeLock && 'wakeLock' in navigator) {
      wakeLock = await navigator.wakeLock.request('screen');
      btn.textContent = '☀️ Pantalla: ON';
      btn.classList.add('border-orange-500', 'text-orange-400');
    } else if (wakeLock) {
      await wakeLock.release(); wakeLock = null;
      btn.textContent = '☀️ Pantalla: OFF';
      btn.classList.remove('border-orange-500', 'text-orange-400');
    }
  } catch (e) {}
}

function openBackupModal() { document.getElementById('backupModal').classList.remove('hidden'); }
function closeBackupModal() { document.getElementById('backupModal').classList.add('hidden'); }
function exportJSON() { downloadFile(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }), `gymcore_${new Date().toISOString().slice(0,10)}.json`); }
function exportCSV() {
  let csv = 'Fecha,Rutina,Ejercicio,Serie,Peso_kg,Repeticiones\n';
  state.logs.forEach(l => l.entries.forEach(e => e.sets.forEach((s, i) => { csv += `"${l.date.slice(0,10)}","${l.routineName}","${e.exName}",${i+1},${s.weight},${s.reps}\n`; })));
  downloadFile(new Blob([csv], { type: 'text/csv;charset=utf-8;' }), `gymcore_${new Date().toISOString().slice(0,10)}.csv`);
}
function importJSON(e) {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = (ev) => {
    try { const p = JSON.parse(ev.target.result); if (p.routines && p.logs) { state = p; saveState(); render(); closeBackupModal(); alert('✅ Datos restaurados.'); } } catch { alert('JSON inválido.'); }
  };
  r.readAsText(f);
}
function downloadFile(blob, filename) { const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = filename; a.click(); URL.revokeObjectURL(u); }

if (state.activeWorkout) startGuidedTicker();
render();
