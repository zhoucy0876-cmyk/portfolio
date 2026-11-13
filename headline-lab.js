(function () {
  'use strict';

  const controls = document.getElementById('case-controls');
  const panels = [...document.querySelectorAll('.case-panel')];
  const reset = document.getElementById('reset-headline');
  let active = 0;

  function resetCase(panel) {
    panel.querySelectorAll('input').forEach((input) => { input.checked = false; });
    panel.querySelector('.case-analysis').open = false;
    const feedback = panel.querySelector('.selection-feedback');
    feedback.hidden = true;
    feedback.textContent = '';
  }

  controls.hidden = false;
  reset.hidden = false;
  panels.forEach((panel, index) => {
    panel.hidden = index !== active;
    panel.querySelectorAll('input').forEach((input) => { input.hidden = false; });
    resetCase(panel);
    panel.querySelectorAll('input').forEach((input) => {
      input.addEventListener('change', () => {
        const feedback = panel.querySelector('.selection-feedback');
        feedback.hidden = false;
        feedback.textContent = input.dataset.feedback;
        panel.querySelector('.case-analysis').open = true;
      });
    });
  });

  controls.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => {
      active = index;
      panels.forEach((panel, panelIndex) => {
        panel.hidden = panelIndex !== index;
        resetCase(panel);
      });
      controls.querySelectorAll('button').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      document.getElementById('case-status').textContent = '已切换到' + button.textContent + '，可以重新选择标题。';
    });
  });
  reset.addEventListener('click', () => {
    resetCase(panels[active]);
    panels[active].querySelector('input').focus({ preventScroll: true });
    document.getElementById('case-status').textContent = '已清除当前选择，请重新选择标题。';
  });
})();
