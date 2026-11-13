(() => {
  const video = document.querySelector('.film-screen video');
  const chapters = document.querySelector('.film-chapters');
  if (!video || !chapters) return;
  chapters.hidden = false;
  chapters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-time]');
    if (!button) return;
    video.currentTime = Number(button.dataset.time);
    video.focus();
    video.play().catch(() => {});
  });
})();
