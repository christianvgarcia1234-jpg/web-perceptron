// data.js
// Generate a dataset of L and T patterns (5x5) with small random noise.
// Label: +1 for T, -1 for L.

function generateLTData(numPerClass = 60) {
  const baseT = [
    1,1,1,1,1,
    0,0,1,0,0,
    0,0,1,0,0,
    0,0,1,0,0,
    0,0,1,0,0
  ];

  const baseL = [
    1,0,0,0,0,
    1,0,0,0,0,
    1,0,0,0,0,
    1,0,0,0,0,
    1,1,1,1,1
  ];

  function addNoise(pattern, flips = 2) {
    const x = pattern.slice();
    for (let i = 0; i < flips; i++) {
      const idx = Math.floor(Math.random() * x.length);
      x[idx] = x[idx] === 1 ? 0 : 1;
    }
    return x;
  }

  const data = [];

  // Generate T samples
  for (let i = 0; i < numPerClass; i++) {
    const noisy = addNoise(baseT, 2);
    data.push({ x: noisy, y: 1 });
  }

  // Generate L samples
  for (let i = 0; i < numPerClass; i++) {
    const noisy = addNoise(baseL, 2);
    data.push({ x: noisy, y: -1 });
  }

  return data;
}

// Built-in dataset with 120 samples (60 L, 60 T)
const trainingData = generateLTData(60);