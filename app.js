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

  // PIERNA (CUÁDRICEPS, ISQUIOS, GLÚTEO, PANTORRILLA)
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
// 3. ESTADO GLOBAL Y PERSISTENCIA
// ==========================================
const STORAGE_KEY = 'gym_pro_v1_data';
let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
  routines: DEFAULT_ROUTINES,
  customExercises: [],
  logs: [], // { id, date, routineName, entries: [{ exId, exName, sets: [{ weight, reps, effort }] }] }
  activeWorkout: null
};

let currentTab = 'train';
let editingRoutineId = null;
let timerInterval = null;
let timerSeconds = 0;
let wakeLock = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getAllExercises() {
  return [...EXERCISE_LIBRARY, ...state.customExercises];
}

function getExercise(exId) {
  return getAllExercises().find(e => e.id === exId) || { id: exId, name: exId, muscle: 'Otro', type: 'machine', defaultBar: 0, minReps: 8, maxReps: 12, step: 2.5, rest: 120 };
}

// ==========================================
// 4. MOTOR DE SOBRECARGA PROGRESIVA (DOBLE PROGRESIÓN)
// ==========================================
function getProgressiveOverloadAdvice(exId) {
  const ex = getExercise(exId);
  // Buscar última sesión donde se realizó este ejercicio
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
      const anyMaxEffort = topSets.some(s => s.effort === 'hard');

      if (allHitCeiling && !anyMaxEffort) {
        const nextWeight = +(maxWeight + ex.step).toFixed(2);
        return {
          status: 'up',
          lastWeight: maxWeight,
          lastReps: repsList.join(', '),
          suggestedWeight: nextWeight,
          text: `🔥 ¡Meta superada! Última vez: ${maxWeight} kg (${repsList.join('/')} reps). Sube hoy a ${nextWeight} kg y apunta a ${ex.minReps} reps.`
        };
      } else if (anyHardFail) {
        return {
          status: 'hold',
          lastWeight: maxWeight,
          lastReps: repsList.join(', '),
          suggestedWeight: maxWeight,
          text: `⚠️ Consolidar técnica: Última vez ${maxWeight} kg (${repsList.join('/')} reps). Mantén ${maxWeight} kg hasta superar ${ex.minReps} reps limpias.`
        };
      } else {
        return {
          status: 'reps',
          lastWeight: maxWeight,
          lastReps: repsList.join(', '),
          suggestedWeight: maxWeight,
          text: `📈 Doble progresión: Última vez ${maxWeight} kg (${repsList.join('/')} reps). Mantén ${maxWeight} kg e intenta llegar a ${ex.maxReps} reps en todas las series.`
        };
      }
    }
  }
  return {
    status: 'new',
    lastWeight: ex.defaultBar || 0,
    suggestedWeight: ex.defaultBar || 0,
    text: `🆕 Primer registro: Rango objetivo ${ex.minReps}-${ex.maxReps} reps. Encuentra un peso exigente dejando 1-2 reps en recámara.`
  };
}

// ==========================================
// 5. NAVEGACIÓN Y RENDERIZADO
// ==========================================
function switchTab(tab) {
  currentTab = tab;
  ['train', 'routines', 'history'].forEach(t => {
    const btn = document.getElementById(`tab-${t}`);
    if (t === tab) {
      btn.className = 'flex-1 py-3 text-orange-500 border-b-2 border-orange-500 font-bold';
    } else {
      btn.className = 'flex-1 py-3 text-slate-400';
    }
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
        <div class="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-4">
          <h2 class="text-base font-bold text-white mb-1">Selecciona tu sesión de hoy</h2>
          <p class="text-xs text-slate-400">Cada ejercicio calculará automáticamente tu sugerencia de carga según tu historial.</p>
        </div>
        <div class="grid gap-3">
          ${state.routines.map(r => `
            <div class="bg-slate-800 border border-slate-700 rounded-2xl p-4 flex justify-between items-center">
              <div>
                <h3 class="font-bold text-lg text-white">${r.name}</h3>
                <p class="text-xs text-slate-400">${r.items.length} ejercicios · ${r.items.reduce((a, b) => a + b.sets, 0)} series totales</p>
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

  // Entrenamiento activo
  const w = state.activeWorkout;
  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex justify-between items-center bg-slate-800 p-3.5 rounded-2xl border border-slate-700">
        <div>
          <span class="text-xs text-orange-400 font-semibold uppercase">En curso</span>
          <h2 class="text-xl font-extrabold text-white">${w.routineName}</h2>
        </div>
        <div class="flex gap-2">
          <button onclick="cancelWorkout()" class="px-3 py-2 bg-slate-700 text-slate-300 rounded-xl text-xs font-bold">Cancelar</button>
          <button onclick="finishWorkout()" class="px-4 py-2 bg-emerald-500 text-slate-950 rounded-xl text-xs font-extrabold">Finalizar ✔</button>
        </div>
      </div>

      ${w.entries.map((entry, exIdx) => {
        const ex = getExercise(entry.exId);
        const advice = getProgressiveOverloadAdvice(entry.exId);
        return `
          <div class="bg-slate-800/90 border border-slate-700 rounded-2xl p-4 space-y-3">
            <div class="flex justify-between items-start gap-2">
              <div>
                <span class="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded bg-slate-700 text-slate-300">${ex.muscle}</span>
                <h3 class="text-base font-bold text-white mt-1">${ex.name}</h3>
              </div>
              <button onclick="openSwapExercise(${exIdx})" class="text-xs px-2.5 py-1.5 bg-slate-700/80 text-orange-300 rounded-lg border border-slate-600 shrink-0">
                🔄 Cambiar
              </button>
            </div>

            <!-- Banner Sobrecarga Progresiva -->
            <div class="p-2.5 rounded-xl text-xs leading-relaxed ${
              advice.status === 'up' ? 'bg-emerald-950/80 border border-emerald-700 text-emerald-200' :
              advice.status === 'hold' ? 'bg-amber-950/80 border border-amber-700 text-amber-200' :
              'bg-slate-900/90 border border-slate-700 text-slate-300'
            }">
              ${advice.text}
            </div>

            <!-- Calculadora rápida de barra si aplica -->
            ${ex.type === 'barbell' || ex.defaultBar > 0 ? `
              <div class="flex items-center justify-between bg-slate-900/80 px-3 py-2 rounded-xl text-xs">
                <span class="text-slate-400">Barra base: <strong class="text-white">${entry.barWeight} kg</strong></span>
                <div class="flex gap-1">
                  ${[0, 10, 15, 20].map(b => `
                    <button onclick="setBarWeight(${exIdx}, ${b})" class="px-2 py-1 rounded ${entry.barWeight === b ? 'bg-orange-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'}">${b}k</button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Tabla de Series -->
            <div class="space-y-2">
              <div class="grid grid-cols-12 text-[11px] text-slate-400 font-semibold px-1 text-center">
                <div class="col-span-1">#</div>
                <div class="col-span-5">Peso Total (kg)</div>
                <div class="col-span-3">Reps</div>
                <div class="col-span-3">Listo</div>
              </div>

              ${entry.sets.map((s, sIdx) => `
                <div class="grid grid-cols-12 gap-1.5 items-center p-1.5 rounded-xl ${s.done ? 'bg-emerald-950/40 border border-emerald-800/60' : 'bg-slate-900/70'}">
                  <div class="col-span-1 text-center font-bold text-xs text-slate-400">${sIdx + 1}</div>
                  
                  <!-- Peso con ajuste rápido -->
                  <div class="col-span-5 flex items-center justify-between bg-slate-800 rounded-lg px-1 py-1">
                    <button onclick="stepWeight(${exIdx}, ${sIdx}, -${ex.step})" class="w-7 h-7 bg-slate-700 rounded text-base font-bold text-slate-200">-</button>
                    <input type="number" step="0.5" value="${s.weight}" onchange="updateSetField(${exIdx}, ${sIdx}, 'weight', this.value)"
                      class="w-12 text-center bg-transparent font-bold text-sm text-white focus:outline-none" />
                    <button onclick="stepWeight(${exIdx}, ${sIdx}, ${ex.step})" class="w-7 h-7 bg-slate-700 rounded text-base font-bold text-orange-400">+</button>
                  </div>

                  <!-- Repeticiones -->
                  <div class="col-span-3">
                    <input type="number" placeholder="${ex.minReps}-${ex.maxReps}" value="${s.reps || ''}" onchange="updateSetField(${exIdx}, ${sIdx}, 'reps', this.value)"
                      class="w-full py-1.5 text-center bg-slate-800 rounded-lg font-bold text-sm text-white border border-slate-700 focus:border-orange-500 focus:outline-none" />
                  </div>

                  <!-- Botón Completar + Descanso -->
                  <div class="col-span-3 flex gap-1">
                    <button onclick="toggleSetDone(${exIdx}, ${sIdx}, ${entry.rest})"
                      class="flex-1 py-1.5 rounded-lg font-bold text-xs ${s.done ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-200'}">
                      ${s.done ? '✔' : 'OK'}
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>

            <!-- Controles de serie -->
            <div class="flex justify-between items-center pt-1 text-xs">
              <button onclick="addSetToActive(${exIdx})" class="text-orange-400 font-semibold">+ Añadir serie</button>
              <span class="text-slate-400">Descanso: <strong>${formatTime(entry.rest)}</strong></span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// ==========================================
// 6. LÓGICA DE ENTRENAMIENTO Y TEMPORIZADOR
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
          reps: '',
          effort: 'ok',
          done: false
        }))
      };
    })
  };
  saveState();
  render();
}

function setBarWeight(exIdx, newBar) {
  const entry = state.activeWorkout.entries[exIdx];
  const diff = newBar - entry.barWeight;
  entry.barWeight = newBar;
  entry.sets.forEach(s => {
    if (!s.done) s.weight = Math.max(0, +(Number(s.weight) + diff).toFixed(2));
  });
  saveState();
  render();
}

function stepWeight(exIdx, sIdx, delta) {
  const entry = state.activeWorkout.entries[exIdx];
  const next = Math.max(0, +(Number(entry.sets[sIdx].weight) + delta).toFixed(2));
  entry.sets[sIdx].weight = next;
  // Propagar hacia abajo a las series aún no completadas
  for (let i = sIdx + 1; i < entry.sets.length; i++) {
    if (!entry.sets[i].done) entry.sets[i].weight = next;
  }
  saveState();
  render();
}

function updateSetField(exIdx, sIdx, field, val) {
  state.activeWorkout.entries[exIdx].sets[sIdx][field] = Number(val);
  saveState();
}

function toggleSetDone(exIdx, sIdx, restSeconds) {
  const set = state.activeWorkout.entries[exIdx].sets[sIdx];
  set.done = !set.done;
  if (set.done && !set.reps) {
    const ex = getExercise(state.activeWorkout.entries[exIdx].exId);
    set.reps = ex.minReps;
  }
  saveState();
  render();
  if (set.done) startRestTimer(restSeconds);
}

function addSetToActive(exIdx) {
  const entry = state.activeWorkout.entries[exIdx];
  const last = entry.sets[entry.sets.length - 1] || { weight: 0, reps: '' };
  entry.sets.push({ weight: last.weight, reps: '', effort: 'ok', done: false });
  saveState();
  render();
}

function openSwapExercise(exIdx) {
  const currentEx = getExercise(state.activeWorkout.entries[exIdx].exId);
  const alternatives = getAllExercises().filter(e => e.muscle === currentEx.muscle && e.id !== currentEx.id);
  const choice = prompt(
    `Cambiar "${currentEx.name}" por otro ejercicio de ${currentEx.muscle}:\n` +
    alternatives.map((a, i) => `${i + 1}. ${a.name}`).join('\n') +
    `\n\nEscribe el número:`
  );
  const idx = Number(choice) - 1;
  if (alternatives[idx]) {
    const newEx = alternatives[idx];
    const advice = getProgressiveOverloadAdvice(newEx.id);
    state.activeWorkout.entries[exIdx].exId = newEx.id;
    state.activeWorkout.entries[exIdx].barWeight = newEx.defaultBar || 0;
    state.activeWorkout.entries[exIdx].sets.forEach(s => {
      if (!s.done) s.weight = advice.suggestedWeight || newEx.defaultBar || 0;
    });
    saveState();
    render();
  }
}

function finishWorkout() {
  const w = state.activeWorkout;
  const cleanedEntries = w.entries.map(e => ({
    exId: e.exId,
    exName: getExercise(e.exId).name,
    sets: e.sets.filter(s => s.done || Number(s.reps) > 0)
  })).filter(e => e.sets.length > 0);

  if (cleanedEntries.length === 0) {
    alert('No marcaste ninguna serie completada.');
    return;
  }

  state.logs.push({
    id: Date.now(),
    date: new Date().toISOString(),
    routineName: w.routineName,
    entries: cleanedEntries
  });
  state.activeWorkout = null;
  stopTimer();
  saveState();
  switchTab('history');
}

function cancelWorkout() {
  if (confirm('¿Descartar el entrenamiento actual sin guardar?')) {
    state.activeWorkout = null;
    stopTimer();
    saveState();
    render();
  }
}

// Temporizador
function startRestTimer(seconds) {
  clearInterval(timerInterval);
  timerSeconds = seconds;
  document.getElementById('restTimerBar').classList.remove('hidden');
  updateTimerUI();
  timerInterval = setInterval(() => {
    timerSeconds--;
    updateTimerUI();
    if (timerSeconds <= 0) {
      stopTimer();
      if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
      alert('⏰ ¡Tiempo de descanso terminado! Siguiente serie.');
    }
  }, 1000);
}

function adjustTimer(delta) {
  timerSeconds = Math.max(5, timerSeconds + delta);
  updateTimerUI();
}

function stopTimer() {
  clearInterval(timerInterval);
  document.getElementById('restTimerBar').classList.add('hidden');
}

function updateTimerUI() {
  document.getElementById('timerDisplay').textContent = formatTime(timerSeconds);
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

// ==========================================
// 7. PESTAÑA 2: EDITOR Y CREACIÓN DE RUTINAS
// ==========================================
function renderRoutinesTab(container) {
  if (editingRoutineId) {
    const r = state.routines.find(x => x.id === editingRoutineId);
    container.innerHTML = `
      <div class="space-y-4">
        <div class="flex justify-between items-center">
          <button onclick="editingRoutineId=null; render();" class="text-sm text-orange-400 font-bold">← Volver a Rutinas</button>
          <button onclick="deleteRoutine('${r.id}')" class="text-xs text-red-400">Eliminar Rutina</button>
        </div>

        <div class="bg-slate-800 p-4 rounded-2xl border border-slate-700 space-y-3">
          <label class="text-xs text-slate-400">Nombre de la rutina</label>
          <input type="text" value="${r.name}" onchange="renameRoutine('${r.id}', this.value)"
            class="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl font-bold text-white" />
        </div>

        <div class="space-y-2">
          ${r.items.map((item, idx) => {
            const ex = getExercise(item.exId);
            return `
              <div class="bg-slate-800 p-3.5 rounded-xl border border-slate-700 flex justify-between items-center gap-2">
                <div>
                  <div class="font-bold text-sm text-white">${ex.name}</div>
                  <div class="text-xs text-slate-400">${ex.muscle} · Rango ${ex.minReps}-${ex.maxReps} reps</div>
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

        <!-- Selector rápido desde Biblioteca -->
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
          <button onclick="createCustomExercisePrompt()" class="w-full py-2 bg-slate-700 rounded-xl text-xs font-bold text-slate-200">
            + Crear ejercicio nuevo que no está en la lista
          </button>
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
            <button onclick="editingRoutineId='${r.id}'; render();" class="px-3.5 py-2 bg-slate-700 rounded-xl text-xs font-bold text-orange-300 shrink-0 ml-2">
              ✏️ Editar
            </button>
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
    <button onclick="addExerciseToRoutine('${editingRoutineId}', '${ex.id}')"
      class="w-full text-left p-2.5 bg-slate-900 hover:bg-slate-700 rounded-lg flex justify-between items-center text-xs">
      <span class="font-semibold text-white">${ex.name}</span>
      <span class="text-orange-400 font-bold">+ Añadir</span>
    </button>
  `).join('');
}

function createNewRoutine() {
  const name = prompt('Nombre de la nueva rutina (ej. Torso Fuerza):');
  if (!name) return;
  const id = 'rut_' + Date.now();
  state.routines.push({ id, name, items: [] });
  editingRoutineId = id;
  saveState();
  render();
}

function renameRoutine(id, val) {
  const r = state.routines.find(x => x.id === id);
  if (r && val.trim()) { r.name = val.trim(); saveState(); }
}

function deleteRoutine(id) {
  if (confirm('¿Eliminar esta rutina?')) {
    state.routines = state.routines.filter(x => x.id !== id);
    editingRoutineId = null;
    saveState();
    render();
  }
}

function addExerciseToRoutine(rId, exId) {
  const r = state.routines.find(x => x.id === rId);
  const ex = getExercise(exId);
  r.items.push({ exId, sets: 4, rest: ex.rest });
  saveState();
  render();
}

function updateRoutineItem(rId, idx, field, val) {
  const r = state.routines.find(x => x.id === rId);
  r.items[idx][field] = Number(val);
  saveState();
}

function moveRoutineItem(rId, idx, dir) {
  const r = state.routines.find(x => x.id === rId);
  const target = idx + dir;
  if (target < 0 || target >= r.items.length) return;
  [r.items[idx], r.items[target]] = [r.items[target], r.items[idx]];
  saveState();
  render();
}

function removeRoutineItem(rId, idx) {
  const r = state.routines.find(x => x.id === rId);
  r.items.splice(idx, 1);
  saveState();
  render();
}

function createCustomExercisePrompt() {
  const name = prompt('Nombre del ejercicio:');
  if (!name) return;
  const muscle = prompt('Grupo muscular (Pecho, Espalda, Hombro, Bíceps, Tríceps, Pierna):', 'Pecho') || 'Otro';
  const step = Number(prompt('Salto mínimo de peso en kg (ej. 2.5 o 5):', '2.5')) || 2.5;
  const newEx = { id: 'cust_' + Date.now(), name, muscle, type: 'machine', defaultBar: 0, minReps: 8, maxReps: 12, step, rest: 120 };
  state.customExercises.push(newEx);
  if (editingRoutineId) addExerciseToRoutine(editingRoutineId, newEx.id);
  saveState();
  render();
}

// ==========================================
// 8. PESTAÑA 3: HISTORIAL Y EXPORTACIÓN
// ==========================================
function renderHistoryTab(container) {
  if (state.logs.length === 0) {
    container.innerHTML = `<div class="text-center py-12 text-slate-400 text-sm">Aún no tienes sesiones registradas. ¡Completa tu primer entrenamiento!</div>`;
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
              ${log.entries.map(e => `
                <div>
                  <span class="font-semibold text-white">${e.exName}:</span>
                  <span class="text-slate-300">${e.sets.map(s => `${s.weight}kg×${s.reps}`).join(' | ')}</span>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// Wake Lock & Respaldos
async function toggleWakeLock() {
  const btn = document.getElementById('wakeLockBtn');
  try {
    if (!wakeLock && 'wakeLock' in navigator) {
      wakeLock = await navigator.wakeLock.request('screen');
      btn.textContent = '☀️ Pantalla: ON';
      btn.classList.add('border-orange-500', 'text-orange-400');
    } else if (wakeLock) {
      await wakeLock.release();
      wakeLock = null;
      btn.textContent = '☀️ Pantalla: OFF';
      btn.classList.remove('border-orange-500', 'text-orange-400');
    }
  } catch (e) {
    alert('Tu navegador no soporta bloqueo de pantalla activo.');
  }
}

function openBackupModal() { document.getElementById('backupModal').classList.remove('hidden'); }
function closeBackupModal() { document.getElementById('backupModal').classList.add('hidden'); }

function exportJSON() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  downloadFile(blob, `gymcore_respaldo_${new Date().toISOString().slice(0,10)}.json`);
}

function exportCSV() {
  let csv = 'Fecha,Rutina,Ejercicio,Serie,Peso_kg,Repeticiones\n';
  state.logs.forEach(l => {
    const fecha = l.date.slice(0, 10);
    l.entries.forEach(e => {
      e.sets.forEach((s, idx) => {
        csv += `"${fecha}","${l.routineName}","${e.exName}",${idx + 1},${s.weight},${s.reps}\n`;
      });
    });
  });
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  downloadFile(blob, `gymcore_historial_${new Date().toISOString().slice(0,10)}.csv`);
}

function importJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed.routines && parsed.logs) {
        state = parsed;
        saveState();
        render();
        closeBackupModal();
        alert('✅ Datos restaurados correctamente.');
      }
    } catch {
      alert('Archivo JSON inválido.');
    }
  };
  reader.readAsText(file);
}

function downloadFile(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// Arranque inicial
render();
