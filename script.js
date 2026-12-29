const chart = document.getElementById("chart");

const newArrayButton = document.getElementById("newArray");
const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const stepButton = document.getElementById("step");
const resetButton = document.getElementById("reset");

const countSlider = document.getElementById("count");
const countValue = document.getElementById("countValue");

const speedSlider = document.getElementById("speed");
const speedValue = document.getElementById("speedValue");

const comparisonsElement = document.getElementById("comparisons");
const swapsElement = document.getElementById("swaps");
const statusElement = document.getElementById("status");

let numbers = [];
let originalNumbers = [];

let comparisons = 0;
let swaps = 0;

let i = 0;
let j = 0;

let timer = null;
let isSorting = false;
let isFinished = false;

function createArray() {
  stopSorting();

  const count = Number(countSlider.value);

  numbers = [];

  for (let k = 0; k < count; k++) {
    numbers.push(Math.floor(Math.random() * 90) + 10);
  }

  originalNumbers = [...numbers];

  i = 0;
  j = 0;
  comparisons = 0;
  swaps = 0;
  isFinished = false;

  updateStatistics();
  renderArray();

  statusElement.textContent = "Очікування";
}

function renderArray(activeIndex = -1, secondIndex = -1) {
  chart.innerHTML = "";

  numbers.forEach((number, index) => {
    const bar = document.createElement("div");

    bar.className = "bar";
    bar.style.height = number * 2.5 + "px";

    if (index === activeIndex || index === secondIndex) {
      bar.classList.add("active");
    }

    if (isFinished) {
      bar.classList.add("sorted");
    }

    const value = document.createElement("span");
    value.textContent = number;

    bar.appendChild(value);
    chart.appendChild(bar);
  });
}

function updateStatistics() {
  comparisonsElement.textContent = comparisons;
  swapsElement.textContent = swaps;
}

function stopSorting() {
  clearInterval(timer);
  timer = null;
  isSorting = false;
}

function nextStep() {
  if (isFinished) {
    return;
  }

  stopSorting();

  if (numbers.length < 2 || i >= numbers.length - 1) {
    finishSorting();
    return;
  }

  comparisons++;

  if (numbers[j] > numbers[j + 1]) {
    let temp = numbers[j];

    numbers[j] = numbers[j + 1];
    numbers[j + 1] = temp;

    swaps++;
  }

  j++;

  if (j >= numbers.length - i - 1) {
    i++;
    j = 0;
  }

  updateStatistics();

  if (i >= numbers.length - 1) {
    finishSorting();
    return;
  }

  renderArray(j, j + 1);
}

function finishSorting() {
  stopSorting();

  isFinished = true;

  renderArray();
  updateStatistics();

  statusElement.textContent = "Завершено";
}

function startSorting() {
  if (isSorting || isFinished) {
    return;
  }

  isSorting = true;
  statusElement.textContent = "Сортування...";

  const speed = Number(speedSlider.value);

  timer = setInterval(() => {
    if (isFinished) {
      stopSorting();
      return;
    }

    if (numbers.length < 2 || i >= numbers.length - 1) {
      finishSorting();
      return;
    }

    comparisons++;

    if (numbers[j] > numbers[j + 1]) {
      const temp = numbers[j];

      numbers[j] = numbers[j + 1];
      numbers[j + 1] = temp;

      swaps++;
    }

    j++;

    if (j >= numbers.length - i - 1) {
      i++;
      j = 0;
    }

    updateStatistics();

    if (i >= numbers.length - 1) {
      finishSorting();
    } else {
      renderArray(j, j + 1);
    }
  }, speed);
}

function pauseSorting() {
  stopSorting();

  if (!isFinished) {
    statusElement.textContent = "Пауза";
  }
}

function resetSorting() {
  stopSorting();

  numbers = [...originalNumbers];

  i = 0;
  j = 0;

  comparisons = 0;
  swaps = 0;

  isFinished = false;

  updateStatistics();
  renderArray();

  statusElement.textContent = "Очікування";
}

newArrayButton.addEventListener("click", createArray);

startButton.addEventListener("click", startSorting);

pauseButton.addEventListener("click", pauseSorting);

stepButton.addEventListener("click", function () {
  if (isFinished) return;

  if (i === 0 && j === 0) {
    statusElement.textContent = "Покрокове сортування";
  }

  nextStep();

  if (!isFinished) {
    statusElement.textContent = "Покрокове сортування";
  }
});

resetButton.addEventListener("click", resetSorting);

countSlider.addEventListener("input", function () {
  countValue.textContent = countSlider.value;
  createArray();
});

speedSlider.addEventListener("input", function () {
  speedValue.textContent = speedSlider.value;

  if (isSorting) {
    pauseSorting();
    startSorting();
  }
});

createArray();
