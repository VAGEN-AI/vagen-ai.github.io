// Table 2 of the paper (arXiv:2510.16907).
// Columns: Sokoban, FrozenLake, Navigation (Base, Common, Average), PrimitiveSkill (Place, Stack,
// Drawer, Align, Average), SVG (DINO, DreamSim, Average), Overall
export type Kind = 'vagen' | 'rl' | 'open' | 'closed';
export const rows: { name: string; note: string; kind: Kind; v: number[] }[] = [
  { name: 'VAGEN-Full', note: 'Qwen2.5-VL-3B', kind: 'vagen', v: [0.79, 0.74, 0.80, 0.81, 0.81, 1.00, 0.88, 1.00, 1.00, 0.97, 0.91, 0.67, 0.79, 0.82] },
  { name: 'VAGEN-Base', note: 'Qwen2.5-VL-3B', kind: 'vagen', v: [0.61, 0.71, 0.78, 0.80, 0.79, 1.00, 0.88, 0.88, 0.88, 0.91, 0.90, 0.65, 0.78, 0.76] },
  { name: 'GPT-5', note: 'proprietary', kind: 'closed', v: [0.70, 0.77, 0.75, 0.81, 0.78, 1.00, 0.63, 0.00, 1.00, 0.66, 0.95, 0.75, 0.85, 0.75] },
  { name: 'o3', note: 'proprietary', kind: 'closed', v: [0.60, 0.78, 0.81, 0.75, 0.78, 1.00, 0.63, 0.00, 1.00, 0.66, 0.92, 0.71, 0.82, 0.73] },
  { name: 'o4-mini', note: 'proprietary', kind: 'closed', v: [0.44, 0.82, 0.75, 0.75, 0.75, 1.00, 0.50, 0.00, 0.75, 0.56, 0.90, 0.66, 0.78, 0.67] },
  { name: 'Gemini 2.5 Pro', note: 'proprietary', kind: 'closed', v: [0.58, 0.78, 0.63, 0.63, 0.63, 0.63, 0.63, 0.00, 0.75, 0.50, 0.93, 0.78, 0.86, 0.67] },
  { name: 'Claude 4.5 Sonnet', note: 'proprietary', kind: 'closed', v: [0.31, 0.80, 0.67, 0.67, 0.67, 0.63, 0.50, 0.00, 1.00, 0.53, 0.95, 0.81, 0.88, 0.64] },
  { name: 'GPT-4o', note: 'proprietary', kind: 'closed', v: [0.43, 0.54, 0.75, 0.69, 0.72, 0.50, 0.63, 0.00, 0.88, 0.50, 0.91, 0.69, 0.80, 0.60] },
  { name: 'Turn-PPO w/ Mask', note: 'Qwen2.5-VL-3B', kind: 'rl', v: [0.38, 0.70, 0.78, 0.84, 0.81, 0.00, 0.00, 0.00, 1.00, 0.25, 0.89, 0.64, 0.77, 0.55] },
  { name: 'GRPO w/ Mask', note: 'Qwen2.5-VL-3B', kind: 'rl', v: [0.20, 0.57, 0.88, 0.81, 0.85, 0.00, 0.00, 0.00, 1.00, 0.25, 0.92, 0.66, 0.79, 0.54] },
  { name: 'Claude 3.7 Sonnet', note: 'proprietary', kind: 'closed', v: [0.25, 0.69, 0.48, 0.47, 0.47, 0.63, 0.13, 0.00, 1.00, 0.44, 0.94, 0.77, 0.85, 0.54] },
  { name: 'Qwen2.5-VL-72B', note: 'open weights', kind: 'open', v: [0.18, 0.44, 0.72, 0.75, 0.73, 1.00, 0.50, 0.00, 1.00, 0.44, 0.89, 0.62, 0.76, 0.51] },
  { name: 'Gemini 2.0', note: 'proprietary', kind: 'closed', v: [0.28, 0.61, 0.50, 0.63, 0.56, 0.75, 0.13, 0.00, 0.25, 0.28, 0.93, 0.74, 0.84, 0.51] },
  { name: 'Qwen2.5-VL-7B', note: 'open weights', kind: 'open', v: [0.13, 0.14, 0.28, 0.39, 0.34, 0.00, 0.00, 0.00, 0.75, 0.19, 0.83, 0.28, 0.55, 0.27] },
  { name: 'Vanilla-PPO', note: 'Qwen2.5-VL-3B', kind: 'rl', v: [0.18, 0.21, 0.32, 0.25, 0.29, 0.00, 0.00, 0.00, 0.00, 0.00, 0.83, 0.44, 0.64, 0.26] },
  { name: 'VLM-R1-3B', note: 'open weights', kind: 'open', v: [0.13, 0.13, 0.31, 0.34, 0.33, 0.00, 0.00, 0.00, 0.00, 0.00, 0.81, 0.28, 0.55, 0.23] },
  { name: 'Qwen2.5-VL-3B', note: 'before training', kind: 'open', v: [0.14, 0.14, 0.22, 0.27, 0.24, 0.00, 0.00, 0.00, 0.00, 0.00, 0.80, 0.27, 0.54, 0.21] },
];
export const metrics = [
  { name: 'Overall', col: 13 }, { name: 'Sokoban', col: 0 }, { name: 'FrozenLake', col: 1 },
  { name: 'Navigation', col: 4 }, { name: 'PrimitiveSkill', col: 9 }, { name: 'SVG', col: 12 },
];
