const timerMilliseconds = document.querySelector('.timer__milliseconds');
const timerSeconds = document.querySelector('.timer__seconds');
const timerMinutes = document.querySelector('.timer__minutes');
const startButton = document.querySelector('.stopwatch__start')
const stopButton = document.querySelector('.stopwatch__stop')
const resetButton = document.querySelector('.stopwatch__reset')

let cancelId;
let startTime = null;
let savedTime = 0;                         
const countdown = 25 * 60 * 1000;         

function startTimer() {
    startButton.disabled = true;
    stopButton.disabled = false;
    resetButton.disabled = false;

    startTime = Date.now() - savedTime;

    cancelId = setInterval(updateTimer, 1000 / 60);
}
 
function stopTimer() {
    startButton.disabled = false;
    stopButton.disabled = true;
    resetButton.disabled = false;

    savedTime = Date.now() - startTime;
    clearInterval(cancelId);
}


function resetTimer() {
    stopTimer();

    savedTime = 0;
    startTime = null;

    timerMinutes.textContent = '25';
    timerSeconds.textContent = '00';
    timerMilliseconds.textContent = '000';

    startButton.disabled = false;
    stopButton.disabled = true;
    resetButton.disabled = false;

    console.log('resetTimer()');
}


function updateTimer() {
  const millisElapsed = Date.now() - startTime;
  let millisLeft = countdown - millisElapsed;

  if (millisLeft <= 0) {
    timerMinutes.textContent = '00';
    timerSeconds.textContent = '00';
    timerMilliseconds.textContent = '000';
    savedTime = countdown;                
    startTime = null;
    return;
  }

  const secondsLeft = millisLeft / 1000;
  const minutesLeft = secondsLeft / 60;

  let millisText = millisLeft % 1000;
  let secondsText = Math.floor(secondsLeft) % 60;
  let minutesText = Math.floor(minutesLeft);

  timerMinutes.textContent      = minutesText.toString().padStart(2, '0');
  timerSeconds.textContent      = secondsText.toString().padStart(2, '0');
  timerMilliseconds.textContent = millisText.toString().padStart(3, '0');

  cancelId = requestAnimationFrame(updateTimer);
}

