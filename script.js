const playBtn = document.getElementById('playBtn');
const player = document.getElementById('radioPlayer');

let isPlaying = false;

playBtn.addEventListener('click', () => {
  if (!isPlaying) {
    player.play();
    playBtn.textContent = "Stop Listening";
    isPlaying = true;
  } else {
    player.pause();
    playBtn.textContent = "Start Listening";
    isPlaying = false;
  }
});
