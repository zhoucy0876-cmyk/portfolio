(function () {
  'use strict';

  const controls = document.getElementById('phase-controls');
  const panels = [...document.querySelectorAll('.phase-panel')];
  const checks = [...document.querySelectorAll('.checklist input')];
  const progress = document.getElementById('check-progress');
  controls.hidden = false;
  document.getElementById('guide-actions').hidden = false;
  panels.forEach((panel, index) => { panel.hidden = index !== 0; });

  function updateProgress() {
    progress.textContent = '全清单已勾选 ' + checks.filter((input) => input.checked).length + ' / ' + checks.length + ' 项';
  }

  // A fresh visit starts a fresh checklist, including browser-restored form values.
  function resetChecklist() {
    checks.forEach((input) => { input.checked = false; });
    updateProgress();
  }
  resetChecklist();
  window.addEventListener('pageshow', resetChecklist);
  checks.forEach((input) => input.addEventListener('change', updateProgress));
  controls.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => {
      panels.forEach((panel, panelIndex) => { panel.hidden = panelIndex !== index; });
      controls.querySelectorAll('button').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      document.getElementById('phase-status').textContent = '已显示' + button.textContent + '行动清单。勾选状态保留到本次页面关闭或刷新。';
    });
  });
  document.getElementById('reset-checklist').addEventListener('click', resetChecklist);
  document.getElementById('print-guide').addEventListener('click', () => window.print());

  const definitions = [...document.querySelectorAll('.warning-levels details')];
  let openBeforePrint = [];
  window.addEventListener('beforeprint', () => {
    openBeforePrint = definitions.map((detail) => detail.open);
    definitions.forEach((detail) => { detail.open = true; });
  });
  window.addEventListener('afterprint', () => {
    definitions.forEach((detail, index) => { detail.open = openBeforePrint[index]; });
  });
})();
