// ============================================================
// AI VINU · 모눈이동 앱 (PUSH & RUN) Web Simulator
// ============================================================

// 4x6 Board Definition: col 1..4 (left->right), row 1..6 (bottom->top)
const BOARD_CELLS = [
  // Row 6 (Top)
  { col: 1, row: 6, letter: 'A', num: 1, shape: 'sun', color: '#FACC15' },
  { col: 2, row: 6, letter: 'B', num: 3, shape: 'heart', color: '#8B5CF6' },
  { col: 3, row: 6, letter: 'C', num: 2, shape: 'square', color: '#60A5FA' },
  { col: 4, row: 6, letter: 'D', num: 6, shape: 'moon', color: '#1E3A8A' },
  // Row 5
  { col: 1, row: 5, letter: 'E', num: 3, shape: 'square', color: '#60A5FA' },
  { col: 2, row: 5, letter: 'F', num: 5, shape: 'plus', color: '#D97706' },
  { col: 3, row: 5, letter: 'G', num: 4, shape: 'circle', color: '#B91C1C' },
  { col: 4, row: 5, letter: 'H', num: 2, shape: 'plus', color: '#D97706' },
  // Row 4
  { col: 1, row: 4, letter: 'I', num: 5, shape: 'triangle', color: '#15803D' },
  { col: 2, row: 4, letter: 'J', num: 3, shape: 'circle', color: '#B91C1C' },
  { col: 3, row: 4, letter: 'K', num: 6, shape: 'square', color: '#60A5FA' },
  { col: 4, row: 4, letter: 'L', num: 1, shape: 'triangle', color: '#15803D' },
  // Row 3
  { col: 1, row: 3, letter: 'M', num: 4, shape: 'plus', color: '#D97706' },
  { col: 2, row: 3, letter: 'N', num: 1, shape: 'heart', color: '#8B5CF6' },
  { col: 3, row: 3, letter: 'O', num: 2, shape: 'plus', color: '#D97706' },
  { col: 4, row: 3, letter: 'P', num: 4, shape: 'heart', color: '#8B5CF6' },
  // Row 2
  { col: 1, row: 2, letter: 'Q', num: 6, shape: 'heart', color: '#8B5CF6' },
  { col: 2, row: 2, letter: 'R', num: 3, shape: 'circle', color: '#B91C1C' },
  { col: 3, row: 2, letter: 'S', num: 4, shape: 'triangle', color: '#15803D' },
  { col: 4, row: 2, letter: 'T', num: 6, shape: 'circle', color: '#B91C1C' },
  // Row 1 (Bottom)
  { col: 1, row: 1, letter: 'U', num: 5, shape: 'start', color: '#E3236B' },
  { col: 2, row: 1, letter: 'V', num: 1, shape: 'triangle', color: '#15803D' },
  { col: 3, row: 1, letter: 'W', num: 2, shape: 'square', color: '#60A5FA' },
  { col: 4, row: 1, letter: 'X', num: 5, shape: 'star', color: '#1D4ED8' }
];

const SHAPE_NAMES = {
  sun: '노란 해',
  heart: '보라 하트',
  square: '파란 네모',
  moon: '파란 달',
  plus: '주황 십자',
  circle: '빨간 원',
  triangle: '초록 세모',
  star: '파란 별',
  start: '시작'
};

// All 22 Missions from the Manual + Free Mode
const MISSIONS = [
  // Line Grid Missions (1~16)
  {
    id: 'L1', category: 'line', num: 1, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 1', type: 'path',
    goalText: '시작(1,1)에서 (1,3) → (3,3) → 끝(3,1) 경로로 이동하세요.',
    blocks: [],
    carEndTarget: { col: 3, row: 1 },
    hint: '클릭 순서: (1,3) → (3,3) → (3,1) (Click: 03, Total: 07)',
    hintClicks: [{ col: 1, row: 3 }, { col: 3, row: 3 }, { col: 3, row: 1 }]
  },
  {
    id: 'L2', category: 'line', num: 2, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 2', type: 'path',
    goalText: '시작(1,1)에서 (1,3) → (3,3) → (3,2) → (2,2) → 끝(2,4)로 이동하세요.',
    blocks: [],
    carEndTarget: { col: 2, row: 4 },
    hint: '클릭 순서: (1,3) → (3,3) → (3,2) → (2,2) → (2,4) (Click: 05, Total: 09)',
    hintClicks: [{ col: 1, row: 3 }, { col: 3, row: 3 }, { col: 3, row: 2 }, { col: 2, row: 2 }, { col: 2, row: 4 }]
  },
  {
    id: 'L3', category: 'line', num: 3, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 3', type: 'push',
    blocks: [{ id: 1, col: 2, row: 2, targetCol: 2, targetRow: 3, targetLetter: 'N' }],
    hint: '클릭 순서: (2,1) → (2,2) (Click: 02, Total: 03)',
    hintClicks: [{ col: 2, row: 1 }, { col: 2, row: 2 }]
  },
  {
    id: 'L4', category: 'line', num: 4, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 4', type: 'push',
    blocks: [{ id: 1, col: 2, row: 2, targetCol: 4, targetRow: 2, targetLetter: 'T' }],
    hint: '클릭 순서: (1,2) → (3,2) (Click: 02, Total: 04)',
    hintClicks: [{ col: 1, row: 2 }, { col: 3, row: 2 }]
  },
  {
    id: 'L5', category: 'line', num: 5, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 5', type: 'push',
    blocks: [{ id: 1, col: 2, row: 3, targetCol: 2, targetRow: 1, targetLetter: 'V' }],
    hint: '블록 위쪽 (2,4)로 먼저 돌아간 뒤 아래로 (2,2)까지 밀어내세요!',
    hintClicks: [{ col: 1, row: 4 }, { col: 2, row: 4 }, { col: 2, row: 2 }]
  },
  {
    id: 'L6', category: 'line', num: 6, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 6', type: 'push',
    blocks: [{ id: 1, col: 3, row: 4, targetCol: 1, targetRow: 4, targetLetter: 'I' }],
    hint: '블록 오른쪽 (4,4)로 돌아가서 왼쪽 (2,4)까지 밀어내세요!',
    hintClicks: [{ col: 4, row: 1 }, { col: 4, row: 4 }, { col: 2, row: 4 }]
  },
  {
    id: 'L7', category: 'line', num: 7, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 7', type: 'push',
    blocks: [
      { id: 1, col: 2, row: 2, targetCol: 2, targetRow: 3, targetLetter: 'N' },
      { id: 2, col: 4, row: 3, targetCol: 4, targetRow: 4, targetLetter: 'L' }
    ],
    hint: '클릭 순서: (2,1) → (2,2) → (4,2) → (4,3) (Click: 04, Total: 06)',
    hintClicks: [{ col: 2, row: 1 }, { col: 2, row: 2 }, { col: 4, row: 2 }, { col: 4, row: 3 }]
  },
  {
    id: 'L8', category: 'line', num: 8, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 8', type: 'push',
    blocks: [
      { id: 1, col: 2, row: 5, targetCol: 3, targetRow: 5, targetLetter: 'G' },
      { id: 2, col: 3, row: 2, targetCol: 4, targetRow: 2, targetLetter: 'T' }
    ],
    hint: '1번 블록을 오른쪽으로 민 뒤, 2번 블록도 오른쪽으로 밀어보세요.',
    hintClicks: [{ col: 1, row: 5 }, { col: 2, row: 5 }, { col: 2, row: 2 }, { col: 3, row: 2 }]
  },
  {
    id: 'L9', category: 'line', num: 9, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 9', type: 'push',
    blocks: [
      { id: 1, col: 2, row: 2, targetCol: 2, targetRow: 3, targetLetter: 'N' },
      { id: 2, col: 4, row: 2, targetCol: 4, targetRow: 1, targetLetter: 'X' }
    ],
    hint: '1번을 위로 밀어 (2,3)에 두고, (4,3)을 거쳐 아래로 2번을 밀어보세요.',
    hintClicks: [{ col: 2, row: 1 }, { col: 2, row: 2 }, { col: 2, row: 3 }, { col: 4, row: 3 }, { col: 4, row: 2 }]
  },
  {
    id: 'L10', category: 'line', num: 10, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 10', type: 'push',
    blocks: [
      { id: 1, col: 3, row: 2, targetCol: 3, targetRow: 1, targetLetter: 'W' },
      { id: 2, col: 3, row: 4, targetCol: 3, targetRow: 6, targetLetter: 'C' }
    ],
    hint: '먼저 (3,3)에서 아래로 1번을 밀고, (3,5)가 아닌 아래에서 위로 2번을 밀어보세요.',
    hintClicks: [{ col: 2, row: 1 }, { col: 2, row: 3 }, { col: 3, row: 3 }, { col: 3, row: 2 }, { col: 3, row: 5 }]
  },
  {
    id: 'L11', category: 'line', num: 11, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 11', type: 'push',
    blocks: [
      { id: 1, col: 2, row: 2, targetCol: 2, targetRow: 4, targetLetter: 'J' },
      { id: 2, col: 2, row: 5, targetCol: 4, targetRow: 5, targetLetter: 'H' }
    ],
    hint: '1번을 (2,4)까지 위로 밀고, 왼쪽(1,5)으로 돌아가 2번을 오른쪽으로 밀어보세요.',
    hintClicks: [{ col: 2, row: 1 }, { col: 2, row: 3 }, { col: 1, row: 3 }, { col: 1, row: 5 }, { col: 3, row: 5 }]
  },
  {
    id: 'L12', category: 'line', num: 12, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 12', type: 'push',
    blocks: [
      { id: 1, col: 2, row: 2, targetCol: 2, targetRow: 4, targetLetter: 'J' },
      { id: 2, col: 3, row: 4, targetCol: 3, targetRow: 2, targetLetter: 'S' }
    ],
    hint: '1번을 (2,4)까지 밀어 올린 뒤, 위쪽(3,5)에서 아래로 2번을 밀어내세요.',
    hintClicks: [{ col: 2, row: 1 }, { col: 2, row: 3 }, { col: 2, row: 5 }, { col: 3, row: 5 }, { col: 3, row: 3 }]
  },
  {
    id: 'L13', category: 'line', num: 13, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 13', type: 'push',
    blocks: [{ id: 1, col: 2, row: 2, targetCol: 3, targetRow: 3, targetLetter: 'O' }],
    hint: '먼저 (2,2)를 (2,3) 위로 민 다음, (1,3)에서 오른쪽으로 밀어 (3,3)으로 옮기세요.',
    hintClicks: [{ col: 2, row: 1 }, { col: 2, row: 2 }, { col: 1, row: 2 }, { col: 1, row: 3 }, { col: 2, row: 3 }]
  },
  {
    id: 'L14', category: 'line', num: 14, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 14', type: 'push',
    blocks: [{ id: 1, col: 2, row: 5, targetCol: 4, targetRow: 3, targetLetter: 'P' }],
    hint: '1번을 오른쪽으로 (4,5)까지 민 다음, (4,6)에서 아래로 (4,3)까지 밀어내세요.',
    hintClicks: [{ col: 1, row: 5 }, { col: 3, row: 5 }, { col: 3, row: 6 }, { col: 4, row: 6 }, { col: 4, row: 4 }]
  },
  {
    id: 'L15', category: 'line', num: 15, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 15', type: 'push',
    blocks: [
      { id: 1, col: 2, row: 3, targetCol: 3, targetRow: 4, targetLetter: 'K' },
      { id: 2, col: 4, row: 4, targetCol: 4, targetRow: 5, targetLetter: 'H' }
    ],
    hint: '1번을 (2,4)→(3,4)로 옮기고, 2번을 (4,5)로 밀어 올리세요.',
    hintClicks: [{ col: 2, row: 2 }, { col: 1, row: 2 }, { col: 1, row: 4 }, { col: 2, row: 4 }, { col: 4, row: 3 }, { col: 4, row: 4 }]
  },
  {
    id: 'L16', category: 'line', num: 16, gridType: 'line', moveMode: 'free',
    title: 'LINE MISSION 16', type: 'push',
    blocks: [
      { id: 1, col: 2, row: 5, targetCol: 3, targetRow: 4, targetLetter: 'K' },
      { id: 2, col: 2, row: 4, targetCol: 3, targetRow: 3, targetLetter: 'O' }
    ],
    hint: '2번을 먼저 (3,4)→(3,3)으로 옮기거나, 1번과 2번을 순서대로 밀어내세요.',
    hintClicks: [{ col: 1, row: 4 }, { col: 2, row: 4 }, { col: 1, row: 5 }, { col: 2, row: 5 }, { col: 3, row: 5 }]
  },

  // Square Grid Missions (1~6)
  {
    id: 'S1', category: 'square', num: 1, gridType: 'square', moveMode: 'free',
    title: 'SQUARE MISSION 1', type: 'push',
    blocks: [{ id: 1, col: 3, row: 3, targetCol: 3, targetRow: 5, targetLetter: 'G' }],
    hint: '클릭 순서: (3,1) → (3,4) (Click: 02, Total: 06)',
    hintClicks: [{ col: 3, row: 1 }, { col: 3, row: 4 }]
  },
  {
    id: 'S2', category: 'square', num: 2, gridType: 'square', moveMode: 'free',
    title: 'SQUARE MISSION 2', type: 'push',
    blocks: [{ id: 1, col: 3, row: 3, targetCol: 2, targetRow: 5, targetLetter: 'F' }],
    hint: '클릭 순서: (3,1) → (3,4) → (4,4) → (4,5) → (3,5) (Click: 05, Total: 09)',
    hintClicks: [{ col: 3, row: 1 }, { col: 3, row: 4 }, { col: 4, row: 4 }, { col: 4, row: 5 }, { col: 3, row: 5 }]
  },
  {
    id: 'S3', category: 'square', num: 3, gridType: 'square', moveMode: 'free',
    title: 'SQUARE MISSION 3', type: 'push',
    blocks: [{ id: 1, col: 2, row: 5, targetCol: 4, targetRow: 1, targetLetter: 'X' }],
    hint: '1번을 (4,5)까지 민 뒤, (4,6)에서 아래로 (4,1)까지 쭉 밀어내세요!',
    hintClicks: [{ col: 1, row: 5 }, { col: 3, row: 5 }, { col: 3, row: 6 }, { col: 4, row: 6 }, { col: 4, row: 2 }]
  },
  {
    id: 'S4', category: 'square', num: 4, gridType: 'square', moveMode: 'free',
    title: 'SQUARE MISSION 4', type: 'push',
    blocks: [
      { id: 1, col: 2, row: 5, targetCol: 4, targetRow: 5, targetLetter: 'H' },
      { id: 2, col: 2, row: 3, targetCol: 4, targetRow: 3, targetLetter: 'P' }
    ],
    hint: '1번을 (4,5)로, 2번을 (4,3)으로 각각 오른쪽으로 밀어내세요.',
    hintClicks: [{ col: 1, row: 3 }, { col: 3, row: 3 }, { col: 1, row: 5 }, { col: 3, row: 5 }]
  },
  {
    id: 'S5', category: 'square', num: 5, gridType: 'square', moveMode: 'free',
    title: 'SQUARE MISSION 5', type: 'push',
    blocks: [
      { id: 1, col: 2, row: 4, targetCol: 3, targetRow: 5, targetLetter: 'G' },
      { id: 2, col: 2, row: 3, targetCol: 4, targetRow: 3, targetLetter: 'P' }
    ],
    hint: '2번을 먼저 오른쪽으로 밀고, 1번을 위로 한 칸·오른쪽으로 한 칸 밀어보세요.',
    hintClicks: [{ col: 1, row: 3 }, { col: 3, row: 3 }, { col: 2, row: 3 }, { col: 2, row: 4 }, { col: 1, row: 4 }, { col: 1, row: 5 }, { col: 2, row: 5 }]
  },
  {
    id: 'S6', category: 'square', num: 6, gridType: 'square', moveMode: 'free',
    title: 'SQUARE MISSION 6', type: 'push',
    blocks: [
      { id: 1, col: 2, row: 4, targetCol: 3, targetRow: 5, targetLetter: 'G' },
      { id: 2, col: 2, row: 2, targetCol: 3, targetRow: 4, targetLetter: 'K' }
    ],
    hint: '1번을 먼저 G(3,5)로 옮긴 뒤, 2번을 K(3,4)로 옮겨 보세요!',
    hintClicks: [{ col: 2, row: 3 }, { col: 2, row: 4 }, { col: 1, row: 4 }, { col: 1, row: 5 }, { col: 2, row: 5 }]
  },

  // Free Sandbox Mode
  {
    id: 'FREE', category: 'free', num: 0, gridType: 'line', moveMode: 'free',
    title: '자유 탐험 모드', type: 'free',
    goalText: '원하는 이동 방식(자유/닫힘)과 격자(네모/라인)를 선택해 자유롭게 경로를 테스트해 보세요!',
    blocks: [{ id: 1, col: 2, row: 3, targetCol: null, targetRow: null, targetLetter: null }],
    hint: '자유 탐험 모드에서는 제한 없이 모든 기능을 테스트할 수 있습니다.',
    hintClicks: [{ col: 1, row: 3 }, { col: 3, row: 3 }, { col: 3, row: 1 }]
  }
];

// ============================================================
// Application State
// ============================================================
const state = {
  category: 'line',
  missionId: 'L1',
  gridType: 'line',       // 'line' | 'square'
  moveMode: 'free',       // 'free' | 'closed'
  routeOrder: 'v-first',  // 'v-first' | 'h-first'
  clicks: [],             // [{col, row}]
  pathNodes: [{ col: 1, row: 1 }],
  car: { col: 1, row: 1, angle: 0 },
  blocks: [],
  isRunning: false,
  clearedMissions: new Set(JSON.parse(localStorage.getItem('vinu_cleared_missions') || '[]'))
};

// ============================================================
// DOM References
// ============================================================
const dom = {
  clearedCount: document.getElementById('clearedCount'),
  missionPills: document.getElementById('missionPills'),
  objectiveTitle: document.getElementById('objectiveTitle'),
  objectiveGoal: document.getElementById('objectiveGoal'),
  boardModeLabel: document.getElementById('boardModeLabel'),
  boardFrame: document.getElementById('boardFrame'),
  boardGrid: document.getElementById('boardGrid'),
  boardOverlay: document.getElementById('boardOverlay'),
  boardEntities: document.getElementById('boardEntities'),
  matrixLines: document.getElementById('matrixLines'),
  matrixNodes: document.getElementById('matrixNodes'),
  clickCounter: document.getElementById('clickCounter'),
  totalCounter: document.getElementById('totalCounter'),
  padStatusBar: document.getElementById('padStatusBar'),
  btnModeFree: document.getElementById('btnModeFree'),
  btnModeClosed: document.getElementById('btnModeClosed'),
  btnGridSquare: document.getElementById('btnGridSquare'),
  btnGridLine: document.getElementById('btnGridLine'),
  btnUndo: document.getElementById('btnUndo'),
  btnClear: document.getElementById('btnClear'),
  btnRun: document.getElementById('btnRun'),
  btnRouteOrder: document.getElementById('btnRouteOrder'),
  btnResetMission: document.getElementById('btnResetMission'),
  btnShowHint: document.getElementById('btnShowHint'),
  hintBanner: document.getElementById('hintBanner'),
  hintText: document.getElementById('hintText'),
  btnCloseHint: document.getElementById('btnCloseHint'),
  btnApplyHint: document.getElementById('btnApplyHint'),
  speedSelect: document.getElementById('speedSelect'),
  clearModal: document.getElementById('clearModal'),
  modalTitle: document.getElementById('modalTitle'),
  modalDesc: document.getElementById('modalDesc'),
  modalClicks: document.getElementById('modalClicks'),
  modalTotal: document.getElementById('modalTotal'),
  btnModalReplay: document.getElementById('btnModalReplay'),
  btnModalNext: document.getElementById('btnModalNext')
};

// ============================================================
// Shape SVG Helper
// ============================================================
function createShapeSVG(shape, color) {
  switch (shape) {
    case 'sun':
      return `<svg class="cell-shape" viewBox="0 0 64 64"><circle cx="32" cy="32" r="15" fill="${color}" stroke="#111" stroke-width="2.5"/><g stroke="${color}" stroke-width="4" stroke-linecap="round"><line x1="32" y1="6" x2="32" y2="12"/><line x1="32" y1="52" x2="32" y2="58"/><line x1="6" y1="32" x2="12" y2="32"/><line x1="52" y1="32" x2="58" y2="32"/><line x1="14" y1="14" x2="18" y2="18"/><line x1="46" y1="46" x2="50" y2="50"/><line x1="50" y1="14" x2="46" y2="18"/><line x1="18" y1="46" x2="14" y2="50"/></g></svg>`;
    case 'heart':
      return `<svg class="cell-shape" viewBox="0 0 64 64"><path d="M32 54 C14 41 8 30 8 20 C8 12 15 7 22 7 C27 7 30 10 32 14 C34 10 37 7 42 7 C49 7 56 12 56 20 C56 30 50 41 32 54 Z" fill="${color}" stroke="#111" stroke-width="2.5"/></svg>`;
    case 'square':
      return `<svg class="cell-shape" viewBox="0 0 64 64"><rect x="12" y="12" width="40" height="40" rx="4" fill="${color}" stroke="#111" stroke-width="2.5"/></svg>`;
    case 'moon':
      return `<svg class="cell-shape" viewBox="0 0 64 64"><path d="M41 11 C25 13 15 27 18 42 C21 53 33 58 46 53 C34 51 28 41 29 29 C30 20 35 14 41 11 Z" fill="${color}" stroke="#111" stroke-width="2.5"/></svg>`;
    case 'plus':
      return `<svg class="cell-shape" viewBox="0 0 64 64"><path d="M25 10 H39 V25 H54 V39 H39 V54 H25 V39 H10 V25 H25 Z" fill="${color}" stroke="#111" stroke-width="2.5"/></svg>`;
    case 'circle':
      return `<svg class="cell-shape" viewBox="0 0 64 64"><circle cx="32" cy="32" r="20" fill="${color}" stroke="#111" stroke-width="2.5"/></svg>`;
    case 'triangle':
      return `<svg class="cell-shape" viewBox="0 0 64 64"><polygon points="32,10 54,52 10,52" fill="${color}" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
    case 'star':
      return `<svg class="cell-shape" viewBox="0 0 64 64"><polygon points="32,8 39,23 56,25 43,37 47,54 32,45 17,54 21,37 8,25 25,23" fill="${color}" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
    default:
      return '';
  }
}

function createVinuCarSVG() {
  return `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Wheels -->
      <rect x="6" y="14" width="8" height="14" rx="3" fill="#111111"/>
      <rect x="50" y="14" width="8" height="14" rx="3" fill="#111111"/>
      <rect x="6" y="36" width="8" height="14" rx="3" fill="#111111"/>
      <rect x="50" y="36" width="8" height="14" rx="3" fill="#111111"/>
      <!-- Body -->
      <rect x="12" y="8" width="40" height="48" rx="10" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
      <!-- Top Screen -->
      <rect x="17" y="18" width="30" height="26" rx="5" fill="#5CB8F6" stroke="#111111" stroke-width="2"/>
      <!-- Cute Eyes -->
      <circle cx="26" cy="29" r="3.5" fill="#111111"/>
      <circle cx="38" cy="29" r="3.5" fill="#111111"/>
      <circle cx="27" cy="28" r="1.2" fill="#FFFFFF"/>
      <circle cx="39" cy="28" r="1.2" fill="#FFFFFF"/>
      <!-- Direction Arrow on Front -->
      <polygon points="32,10 38,16 26,16" fill="#E3236B"/>
    </svg>
  `;
}

// ============================================================
// Board & Pad Rendering
// ============================================================
function renderBoardGrid() {
  dom.boardGrid.innerHTML = '';
  // Render top-to-bottom (row 6 down to 1), left-to-right (col 1 to 4)
  for (let row = 6; row >= 1; row--) {
    for (let col = 1; col <= 4; col++) {
      const cell = BOARD_CELLS.find(c => c.col === col && c.row === row);
      const div = document.createElement('div');
      div.className = 'board-cell';
      div.dataset.col = col;
      div.dataset.row = row;

      let inner = `<span class="cell-num">${cell.num}</span>`;
      if (cell.shape === 'start') {
        inner += `<span class="cell-start-badge">시작</span>`;
      } else {
        inner += createShapeSVG(cell.shape, cell.color);
      }
      inner += `<span class="cell-letter">${cell.letter}</span>`;
      div.innerHTML = inner;
      dom.boardGrid.appendChild(div);
    }
  }
}

function renderMatrixNodes() {
  dom.matrixNodes.innerHTML = '';
  for (let row = 6; row >= 1; row--) {
    for (let col = 1; col <= 4; col++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'node-btn';
      btn.dataset.col = col;
      btn.dataset.row = row;
      btn.title = `좌표 (${col}, ${row})`;
      btn.addEventListener('click', () => handleNodeClick(col, row));
      dom.matrixNodes.appendChild(btn);
    }
  }
}

// Convert (col 1..4, row 1..6) to percentage coordinates inside board/matrix
function getCoordPercent(col, row) {
  const x = ((col - 0.5) / 4) * 100;
  const y = ((6.5 - row) / 6) * 100;
  return { x, y };
}

function renderEntities() {
  dom.boardEntities.innerHTML = '';
  const mission = getCurrentMission();

  // Render target markers
  if (mission.type === 'path' && mission.carEndTarget) {
    const pos = getCoordPercent(mission.carEndTarget.col, mission.carEndTarget.row);
    const t = document.createElement('div');
    t.className = 'entity-target';
    t.style.left = `${pos.x}%`;
    t.style.top = `${pos.y}%`;
    t.textContent = '끝';
    dom.boardEntities.appendChild(t);
  } else {
    state.blocks.forEach(b => {
      if (b.targetCol && b.targetRow) {
        const pos = getCoordPercent(b.targetCol, b.targetRow);
        const t = document.createElement('div');
        t.className = 'entity-target';
        t.style.left = `${pos.x}%`;
        t.style.top = `${pos.y}%`;
        t.textContent = `${b.id}`;
        dom.boardEntities.appendChild(t);
      }
    });
  }

  // Render pushable blocks
  state.blocks.forEach(b => {
    const pos = getCoordPercent(b.col, b.row);
    const el = document.createElement('div');
    el.className = `entity-block ${state.gridType === 'square' ? 'square-style' : ''}`;
    if (b.targetCol === b.col && b.targetRow === b.row) {
      el.classList.add('reached');
    }
    el.style.left = `${pos.x}%`;
    el.style.top = `${pos.y}%`;
    el.textContent = b.id;
    dom.boardEntities.appendChild(el);
  });

  // Render VINU Car
  const carPos = getCoordPercent(state.car.col, state.car.row);
  const carEl = document.createElement('div');
  carEl.className = 'entity-car';
  carEl.style.left = `${carPos.x}%`;
  carEl.style.top = `${carPos.y}%`;
  carEl.style.transform = `translate(-50%, -50%) rotate(${state.car.angle}deg)`;
  carEl.innerHTML = createVinuCarSVG();
  dom.boardEntities.appendChild(carEl);
}

function renderPathVisuals() {
  // 1. Update Matrix Node states
  const nodeBtns = dom.matrixNodes.querySelectorAll('.node-btn');
  nodeBtns.forEach(btn => {
    const c = Number(btn.dataset.col);
    const r = Number(btn.dataset.row);
    btn.classList.remove('visited', 'start-node', 'clicked-node');
    btn.textContent = '';

    if (c === 1 && r === 1) {
      btn.classList.add('start-node');
      btn.textContent = 'S';
    }

    const isVisited = state.pathNodes.some(p => p.col === c && p.row === r);
    if (isVisited) {
      btn.classList.add('visited');
    }

    const clickIdx = state.clicks.findIndex(k => k.col === c && k.row === r);
    if (clickIdx !== -1) {
      btn.classList.add('clicked-node');
      btn.textContent = String(clickIdx + 1);
    }
  });

  // 2. Draw Matrix SVG lines (320x480)
  let matrixSvg = '';
  // Base grid lines
  for (let c = 1; c <= 4; c++) {
    const x = ((c - 0.5) / 4) * 320;
    matrixSvg += `<line x1="${x}" y1="40" x2="${x}" y2="440" stroke="#94A3B8" stroke-width="3" />`;
  }
  for (let r = 1; r <= 6; r++) {
    const y = ((6.5 - r) / 6) * 480;
    matrixSvg += `<line x1="40" y1="${y}" x2="280" y2="${y}" stroke="#94A3B8" stroke-width="3" />`;
  }

  // Active path on Matrix
  if (state.pathNodes.length > 1) {
    const pts = state.pathNodes.map(p => {
      const x = ((p.col - 0.5) / 4) * 320;
      const y = ((6.5 - p.row) / 6) * 480;
      return `${x},${y}`;
    }).join(' ');
    matrixSvg += `<polyline points="${pts}" fill="none" stroke="#E3236B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />`;
  }
  dom.matrixLines.innerHTML = matrixSvg;

  // 3. Draw Path on Board Overlay SVG (400x600)
  let boardSvg = '';
  if (state.pathNodes.length > 1) {
    const pts = state.pathNodes.map(p => {
      const x = ((p.col - 0.5) / 4) * 400;
      const y = ((6.5 - p.row) / 6) * 600;
      return `${x},${y}`;
    }).join(' ');
    boardSvg += `<polyline points="${pts}" fill="none" stroke="#111111" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity="0.25" />`;
    boardSvg += `<polyline points="${pts}" fill="none" stroke="#D4F33A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />`;
  }
  dom.boardOverlay.innerHTML = boardSvg;

  // 4. Update Digital Counters
  dom.clickCounter.textContent = String(state.clicks.length).padStart(2, '0');
  dom.totalCounter.textContent = String(state.pathNodes.length).padStart(2, '0');
}

// ============================================================
// Path Building Logic
// ============================================================
function computeSegment(from, to, order) {
  const steps = [];
  let cx = from.col;
  let cy = from.row;

  const moveX = () => {
    while (cx !== to.col) {
      cx += to.col > cx ? 1 : -1;
      steps.push({ col: cx, row: cy });
    }
  };
  const moveY = () => {
    while (cy !== to.row) {
      cy += to.row > cy ? 1 : -1;
      steps.push({ col: cx, row: cy });
    }
  };

  if (order === 'v-first') {
    moveY();
    moveX();
  } else {
    moveX();
    moveY();
  }
  return steps;
}

function handleNodeClick(col, row) {
  if (state.isRunning) return;

  const currentEnd = state.pathNodes[state.pathNodes.length - 1];
  if (currentEnd.col === col && currentEnd.row === row) {
    setStatus('현재 위치와 같은 좌표입니다. 다른 좌표를 클릭하세요.', 'error');
    return;
  }

  const segment = computeSegment(currentEnd, { col, row }, state.routeOrder);

  // Closed Move Check: cannot revisit any previously visited node
  if (state.moveMode === 'closed') {
    const conflict = segment.some(segNode =>
      state.pathNodes.some(p => p.col === segNode.col && p.row === segNode.row)
    );
    if (conflict) {
      setStatus('닫힘 이동 모드에서는 지나온 길을 다시 되돌아갈 수 없어요!', 'error');
      return;
    }
  }

  state.clicks.push({ col, row });
  state.pathNodes.push(...segment);
  setStatus(`(${col}, ${row}) 경로가 추가되었습니다. [실행]을 눌러 확인해 보세요!`);
  renderPathVisuals();
}

function rebuildPathFromClicks() {
  state.pathNodes = [{ col: 1, row: 1 }];
  for (const click of state.clicks) {
    const currentEnd = state.pathNodes[state.pathNodes.length - 1];
    const segment = computeSegment(currentEnd, click, state.routeOrder);
    state.pathNodes.push(...segment);
  }
  renderPathVisuals();
}

// ============================================================
// Simulation Runner (Step-by-step Animation + Push Physics)
// ============================================================
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getAngle(dx, dy) {
  if (dy === 1) return 0;     // Up
  if (dx === 1) return 90;    // Right
  if (dy === -1) return 180;  // Down
  if (dx === -1) return 270;  // Left
  return 0;
}

async function runSimulation() {
  if (state.isRunning) return;
  if (state.pathNodes.length <= 1) {
    setStatus('먼저 맵 이동 선택 창에서 이동할 좌표를 클릭하세요!', 'error');
    return;
  }

  state.isRunning = true;
  dom.btnRun.disabled = true;
  dom.btnUndo.disabled = true;
  dom.btnClear.disabled = true;

  // Reset entities to mission initial positions before running
  resetEntitiesOnly();
  renderEntities();

  const stepDelay = Number(dom.speedSelect.value);
  setStatus('비누 카가 경로를 따라 이동 중입니다...');

  let wallHit = false;

  for (let i = 1; i < state.pathNodes.length; i++) {
    const prev = state.pathNodes[i - 1];
    const next = state.pathNodes[i];
    const dx = next.col - prev.col;
    const dy = next.row - prev.row;

    state.car.angle = getAngle(dx, dy);

    // Check if there is a block at 'next'
    const blockIdx = state.blocks.findIndex(b => b.col === next.col && b.row === next.row);
    if (blockIdx !== -1) {
      const targetCol = next.col + dx;
      const targetRow = next.row + dy;

      // Check board bounds
      if (targetCol < 1 || targetCol > 4 || targetRow < 1 || targetRow > 6) {
        wallHit = true;
        setStatus('블록이 보드판 밖으로 나갈 수 없어요! 경로를 수정해 주세요.', 'error');
        break;
      }

      // Check collision with another block
      const anotherBlock = state.blocks.find((b, idx) => idx !== blockIdx && b.col === targetCol && b.row === targetRow);
      if (anotherBlock) {
        const chainCol = targetCol + dx;
        const chainRow = targetRow + dy;
        if (chainCol < 1 || chainCol > 4 || chainRow < 1 || chainRow > 6) {
          wallHit = true;
          setStatus('앞에 다른 블록이 있어 더 이상 밀 수 없어요!', 'error');
          break;
        }
        anotherBlock.col = chainCol;
        anotherBlock.row = chainRow;
      }

      state.blocks[blockIdx].col = targetCol;
      state.blocks[blockIdx].row = targetRow;
    }

    state.car.col = next.col;
    state.car.row = next.row;
    renderEntities();
    await sleep(stepDelay);
  }

  state.isRunning = false;
  dom.btnRun.disabled = false;
  dom.btnUndo.disabled = false;
  dom.btnClear.disabled = false;

  if (!wallHit) {
    checkMissionSuccess();
  }
}

function checkMissionSuccess() {
  const mission = getCurrentMission();
  if (mission.type === 'free') {
    setStatus('자유 탐험 주행을 완료했습니다!', 'success');
    return;
  }

  let success = false;
  if (mission.type === 'path') {
    success = state.car.col === mission.carEndTarget.col && state.car.row === mission.carEndTarget.row;
  } else {
    success = state.blocks.every(b => b.col === b.targetCol && b.row === b.targetRow);
  }

  if (success) {
    state.clearedMissions.add(mission.id);
    localStorage.setItem('vinu_cleared_missions', JSON.stringify([...state.clearedMissions]));
    updateClearedBadge();
    renderMissionPills();
    setStatus('미션 성공! 완벽하게 목표를 달성했습니다!', 'success');
    openClearModal(mission);
  } else {
    setStatus('아직 목표 위치에 도달하지 못했어요. 경로를 수정해 다시 실행해 보세요!', 'error');
  }
}

// ============================================================
// Mission & Mode Management
// ============================================================
function getCurrentMission() {
  return MISSIONS.find(m => m.id === state.missionId) || MISSIONS[0];
}

function resetEntitiesOnly() {
  const mission = getCurrentMission();
  state.car = { col: 1, row: 1, angle: 0 };
  state.blocks = mission.blocks.map(b => ({ ...b }));
}

function loadMission(missionId) {
  if (state.isRunning) return;
  state.missionId = missionId;
  const mission = getCurrentMission();
  state.category = mission.category;
  state.gridType = mission.gridType;
  state.moveMode = mission.moveMode;
  state.clicks = [];
  state.pathNodes = [{ col: 1, row: 1 }];
  resetEntitiesOnly();

  dom.hintBanner.classList.add('hidden');
  updateModeButtonsUI();
  renderMissionTabsUI();
  renderMissionPills();
  renderMissionObjective();
  renderEntities();
  renderPathVisuals();
  setStatus('맵 이동 선택 창에서 이동할 좌표를 순서대로 클릭하세요!');
}

function renderMissionTabsUI() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    const active = btn.dataset.category === state.category;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function renderMissionPills() {
  dom.missionPills.innerHTML = '';
  const list = MISSIONS.filter(m => m.category === state.category);
  list.forEach(m => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mission-pill';
    if (m.id === state.missionId) btn.classList.add('active');
    if (state.clearedMissions.has(m.id)) btn.classList.add('cleared');
    btn.textContent = m.category === 'free' ? '자유 탐험' : `MISSION ${m.num}`;
    btn.addEventListener('click', () => loadMission(m.id));
    dom.missionPills.appendChild(btn);
  });
}

function renderMissionObjective() {
  const mission = getCurrentMission();
  dom.objectiveTitle.textContent = mission.title;

  if (mission.type === 'path' || mission.type === 'free') {
    dom.objectiveGoal.textContent = mission.goalText;
    return;
  }

  // Render visual goal chips: [1] -> [Shape Letter]
  dom.objectiveGoal.innerHTML = mission.blocks.map(b => {
    const cell = BOARD_CELLS.find(c => c.col === b.targetCol && c.row === b.targetRow);
    const shapeLabel = cell ? `${SHAPE_NAMES[cell.shape]} (${cell.letter})` : '';
    return `
      <span class="goal-chip">
        <span class="goal-block-tag ${state.gridType === 'square' ? 'square-block' : ''}">${b.id}</span>
        <span>→</span>
        <strong>${shapeLabel}</strong>
      </span>
    `;
  }).join('');
}

function updateModeButtonsUI() {
  dom.btnModeFree.classList.toggle('active', state.moveMode === 'free');
  dom.btnModeClosed.classList.toggle('active', state.moveMode === 'closed');
  dom.btnGridSquare.classList.toggle('active', state.gridType === 'square');
  dom.btnGridLine.classList.toggle('active', state.gridType === 'line');

  dom.boardFrame.classList.toggle('mode-line', state.gridType === 'line');
  dom.boardModeLabel.textContent = state.gridType === 'line' ? '라인 격자 보드판' : '네모 격자 보드판';
}

function updateClearedBadge() {
  dom.clearedCount.textContent = String(state.clearedMissions.size);
}

function setStatus(msg, type = '') {
  dom.padStatusBar.textContent = msg;
  dom.padStatusBar.className = 'pad-status-bar';
  if (type) dom.padStatusBar.classList.add(type);
}

// ============================================================
// Modal Controls
// ============================================================
function openClearModal(mission) {
  dom.modalTitle.textContent = `${mission.title} 완료!`;
  dom.modalClicks.textContent = String(state.clicks.length).padStart(2, '0');
  dom.modalTotal.textContent = String(state.pathNodes.length).padStart(2, '0');
  dom.clearModal.classList.remove('hidden');
}

function closeClearModal() {
  dom.clearModal.classList.add('hidden');
}

// ============================================================
// Event Listeners
// ============================================================
function bindEvents() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.isRunning) return;
      const cat = btn.dataset.category;
      const first = MISSIONS.find(m => m.category === cat);
      if (first) loadMission(first.id);
    });
  });

  dom.btnModeFree.addEventListener('click', () => {
    if (state.isRunning) return;
    state.moveMode = 'free';
    updateModeButtonsUI();
    setStatus('자유 이동 모드로 전환되었습니다.');
  });

  dom.btnModeClosed.addEventListener('click', () => {
    if (state.isRunning) return;
    state.moveMode = 'closed';
    updateModeButtonsUI();
    setStatus('닫힘 이동 모드: 지나온 길을 다시 되돌아갈 수 없습니다.');
  });

  dom.btnGridSquare.addEventListener('click', () => {
    if (state.isRunning) return;
    state.gridType = 'square';
    updateModeButtonsUI();
    renderEntities();
    setStatus('네모 격자 보드판 모드로 전환되었습니다.');
  });

  dom.btnGridLine.addEventListener('click', () => {
    if (state.isRunning) return;
    state.gridType = 'line';
    updateModeButtonsUI();
    renderEntities();
    setStatus('라인 격자 보드판 모드로 전환되었습니다.');
  });

  dom.btnRouteOrder.addEventListener('click', () => {
    if (state.isRunning) return;
    state.routeOrder = state.routeOrder === 'v-first' ? 'h-first' : 'v-first';
    dom.btnRouteOrder.textContent = state.routeOrder === 'v-first' ? '세로 → 가로' : '가로 → 세로';
    rebuildPathFromClicks();
  });

  dom.btnUndo.addEventListener('click', () => {
    if (state.isRunning || state.clicks.length === 0) return;
    state.clicks.pop();
    resetEntitiesOnly();
    rebuildPathFromClicks();
    renderEntities();
    setStatus('마지막 클릭을 취소했습니다.');
  });

  dom.btnClear.addEventListener('click', () => {
    if (state.isRunning) return;
    state.clicks = [];
    state.pathNodes = [{ col: 1, row: 1 }];
    resetEntitiesOnly();
    renderEntities();
    renderPathVisuals();
    setStatus('입력한 경로를 모두 삭제했습니다.');
  });

  dom.btnRun.addEventListener('click', runSimulation);

  dom.btnResetMission.addEventListener('click', () => {
    loadMission(state.missionId);
  });

  dom.btnShowHint.addEventListener('click', () => {
    const mission = getCurrentMission();
    dom.hintText.textContent = mission.hint;
    dom.hintBanner.classList.toggle('hidden');
  });

  dom.btnCloseHint.addEventListener('click', () => {
    dom.hintBanner.classList.add('hidden');
  });

  dom.btnApplyHint.addEventListener('click', () => {
    if (state.isRunning) return;
    const mission = getCurrentMission();
    if (!mission.hintClicks) return;
    state.clicks = mission.hintClicks.map(c => ({ ...c }));
    resetEntitiesOnly();
    rebuildPathFromClicks();
    renderEntities();
    setStatus('힌트 경로가 입력되었습니다. [실행] 버튼을 눌러 확인해 보세요!', 'success');
  });

  dom.btnModalReplay.addEventListener('click', () => {
    closeClearModal();
    loadMission(state.missionId);
  });

  dom.btnModalNext.addEventListener('click', () => {
    closeClearModal();
    const idx = MISSIONS.findIndex(m => m.id === state.missionId);
    const next = MISSIONS[(idx + 1) % MISSIONS.length];
    loadMission(next.id);
  });
}

// ============================================================
// Init
// ============================================================
function init() {
  renderBoardGrid();
  renderMatrixNodes();
  bindEvents();
  updateClearedBadge();
  loadMission('L1');
}

init();
