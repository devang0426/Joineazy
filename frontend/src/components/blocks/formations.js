// Nine blocks that rearrange into pictures. Each formation lists them in the same
// order: four triangles, four squares, then the circle.
// A position is [column, row, rotation]. One block is one unit wide.

const group = [
  [-1, -1, 0],
  [1, -1, 90],
  [1, 1, 180],
  [-1, 1, 270],
  [0, -1, 0],
  [1, 0, 0],
  [0, 1, 0],
  [-1, 0, 0],
  [0, 0, 0],
];

const uploadArrow = [
  [-1.5, -1, 0],
  [1.5, -1, 90],
  [0.5, -2, 90],
  [-0.5, -2, 0],
  [-0.5, -1, 0],
  [0.5, -1, 0],
  [0, 0, 0],
  [0, 1, 0],
  [0, 2, 0],
];

// Easier to draw as an upright corner shape, then turned 45 degrees into a tick.
const uprightTick = [
  [-2, 0, 0],
  [-2, 0, 180],
  [0, -3, 0],
  [0, -3, 180],
  [0, 0, 0],
  [-1, 0, 0],
  [0, -1, 0],
  [0, -2, 0],
  [0, -4, 0],
];

const tick = uprightTick.map(([column, row, rotation]) => [
  (column - row) * Math.SQRT1_2 - 0.7,
  (column + row) * Math.SQRT1_2 + 1.3,
  rotation + 45,
]);

const chart = [
  [-1.3, 0.5, 0],
  [0, -0.5, 0],
  [1.3, 0.5, 0],
  [1.3, -0.5, 0],
  [-1.3, 1.5, 0],
  [0, 1.5, 0],
  [0, 0.5, 0],
  [1.3, 1.5, 0],
  [1.3, -1.5, 0],
];

// The same square as the group, with room for a name under each block.
const members = group.map(([column, row, rotation]) => [column * 2, row * 2 - 0.2, rotation]);

const scattered = [
  [-5, -4, 200],
  [5, -3, -140],
  [4, 5, 320],
  [-5, 4, 90],
  [0, -6, 120],
  [6, 1, -90],
  [1, 6, 160],
  [-6, 0, 45],
  [3, -6, 0],
];

// `size` makes a formation larger so that it fills the stage.
export const formations = {
  group: { size: 1.75, blocks: group },
  members: { size: 1, blocks: members },
  uploadArrow: { size: 1.15, blocks: uploadArrow },
  tick: { size: 1.2, blocks: tick },
  chart: { size: 1.3, blocks: chart },
  scattered: { size: 1, blocks: scattered },
};
