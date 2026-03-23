// perceptron.js

const inputSize = 25; // 5x5 grid
const learningRate = 0.1;
let weights = [];
let bias = 0;

// Your own annotated samples from the UI
const userData = [];

function initPerceptron() {
  weights = [];
  for (let i = 0; i < inputSize; i++) {
    weights.push(Math.random() * 0.2 - 0.1);
  }
  bias = 0;
}

function predict(x) {
  let sum = bias;
  for (let i = 0; i < inputSize; i++) {
    sum += weights[i] * x[i];
  }
  return sum >= 0 ? 1 : -1;
}

function trainPerceptron(data, epochs = 30) {
  let lastErrors = 0;
  for (let e = 0; e < epochs; e++) {
    let errors = 0;
    for (const sample of data) {
      const yHat = predict(sample.x);
      const error = sample.y - yHat;
      if (error !== 0) {
        errors++;
        for (let i = 0; i < inputSize; i++) {
          weights[i] += learningRate * error * sample.x[i];
        }
        bias += learningRate * error;
      }
    }
    lastErrors = errors;
    console.log(`Epoch ${e + 1}, errors: ${errors}`);
    if (errors === 0) break;
  }
  return lastErrors;
}

function vectorFromGrid() {
  const cells = document.querySelectorAll('.cell');
  const x = [];
  cells.forEach(cell => {
    x.push(cell.classList.contains('on') ? 1 : 0);
  });
  return x;
}

function clearGrid() {
  document.querySelectorAll('.cell').forEach(c => c.classList.remove('on'));
}

function classifyCurrent() {
  const x = vectorFromGrid();
  const yHat = predict(x);
  const result = document.getElementById('result');
  result.textContent = yHat === 1 ? 'Result: Predicted T (+1)' : 'Result: Predicted L (-1)';
}

function saveSample(label) {
  const x = vectorFromGrid();
  userData.push({ x, y: label });
  console.log('Saved sample. Total user samples:', userData.length);
  document.getElementById('stats').textContent =
    `User samples: ${userData.length}`;
  clearGrid();
}

function evaluateAccuracy(data) {
  if (!data || data.length === 0) return 0;
  let correct = 0;
  for (const sample of data) {
    if (predict(sample.x) === sample.y) correct++;
  }
  return correct / data.length;
}

window.addEventListener('load', () => {
  initPerceptron();

  const classifyBtn = document.getElementById('classifyBtn');
  const clearBtn = document.getElementById('clearBtn');
  const saveLBtn = document.getElementById('saveLBtn');
  const saveTBtn = document.getElementById('saveTBtn');
  const trainUserBtn = document.getElementById('trainUserBtn');
  const trainBuiltInBtn = document.getElementById('trainBuiltInBtn');
  const stats = document.getElementById('stats');

  classifyBtn.onclick = classifyCurrent;
  clearBtn.onclick = clearGrid;

  // Your own annotations
  saveLBtn.onclick = () => saveSample(-1);
  saveTBtn.onclick = () => saveSample(1);

  trainUserBtn.onclick = () => {
    if (userData.length === 0) {
      alert('No user samples yet. Draw L/T and save them first.');
      return;
    }
    const errors = trainPerceptron(userData, 40);
    const acc = evaluateAccuracy(userData);
    stats.textContent =
      `Trained on user data. Last epoch errors: ${errors}. ` +
      `User accuracy: ${(acc * 100).toFixed(1)}%. ` +
      `User samples: ${userData.length}`;
  };

  // Built-in 100+ samples
  trainBuiltInBtn.onclick = () => {
    if (typeof trainingData === 'undefined') {
      alert('No built-in training data found.');
      return;
    }
    initPerceptron();
    const errors = trainPerceptron(trainingData, 40);
    const acc = evaluateAccuracy(trainingData);
    stats.textContent =
      `Trained on built-in data (>=100 samples). Last epoch errors: ${errors}. ` +
      `Built-in accuracy: ${(acc * 100).toFixed(1)}%. ` +
      `Samples: ${trainingData.length}`;
  };
});