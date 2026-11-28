(() => {
  const frame = document.getElementById('gameFrame');
  const game = document.getElementById('game');
  const play = document.getElementById('playButton');
  const placeholderPlay = document.getElementById('placeholderPlay');
  const fullscreen = document.getElementById('fullscreenButton');
  const hint = document.getElementById('hint');
  const gameUrl = game.dataset.src;

  function launchGame() {
    if (game.src === 'about:blank' || game.getAttribute('src') === 'about:blank') {
      game.src = gameUrl;
    }
    frame.classList.add('loaded');
    hint.textContent = 'Game loading. If it does not appear, use “Open original”.';
    play.querySelector('span:last-child').textContent = 'GAME LOADING';
    game.addEventListener('load', () => {
      hint.textContent = 'Game opened. For best controls, rotate your phone to landscape.';
      play.querySelector('span:last-child').textContent = 'GAME OPENED';
    }, { once: true });
  }

  play.addEventListener('click', launchGame);
  placeholderPlay.addEventListener('click', launchGame);

  fullscreen.addEventListener('click', async () => {
    if (!frame.classList.contains('loaded')) launchGame();
    try {
      if (frame.requestFullscreen) {
        await frame.requestFullscreen();
      } else {
        window.open(gameUrl, '_blank', 'noopener');
        hint.textContent = 'Opened the original game in a new tab because fullscreen is not supported here.';
      }
    } catch (error) {
      window.open(gameUrl, '_blank', 'noopener');
      hint.textContent = 'Opened the original game in a new tab.';
    }
  });
})();
