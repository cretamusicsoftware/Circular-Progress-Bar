// Get the circular progress container element
let circularProgress = document.querySelector(".circular-progress");

// Get the element that displays the numeric progress value
let progressValue = document.querySelector(".progress-value");

// Initialize starting value of the progress
let progressStartValue = 0;

// Set the target end value of the progress (in percent)
let progressEndValue = 90;

// Set the speed of the progress animation (in milliseconds)
let speed = 100;

// Use setInterval to animate the progress incrementally
let progress = setInterval(() => {
  // Increase the progress by 1%
  progressStartValue++;

  // Update the text content to show current progress percentage
  progressValue.textContent = `${progressStartValue}%`;

  // Update the circular progress bar using a conic-gradient
  // Multiply by 3.6 because 100% corresponds to 360 degrees
  circularProgress.style.background = `conic-gradient(#7d2ae8 ${
    progressStartValue * 3.6
  }deg, #ededed 0deg)`;

  // Stop the animation once the end value is reached
  if (progressStartValue == progressEndValue) {
    clearInterval(progress);
  }
}, speed);
