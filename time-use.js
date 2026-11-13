(function () {
  'use strict';

  const controls = document.getElementById('time-controls');
  const rows = [...document.querySelectorAll('#time-table tbody tr')];
  const bars = [...document.querySelectorAll('.chart-row')];
  const names = ['总体', '男性', '女性'];
  const formatTime = (minutes) => Math.floor(minutes / 60) + ' 时 ' + (minutes % 60) + ' 分';

  controls.hidden = false;
  controls.querySelectorAll('button').forEach((button, group) => {
    button.addEventListener('click', () => {
      controls.querySelectorAll('button').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      rows.forEach((row, index) => {
        const minutes = Number(row.dataset.minutes.split(',')[group]);
        const rate = Number(row.dataset.rates.split(',')[group]);
        row.cells[1].textContent = formatTime(minutes);
        row.cells[2].textContent = rate.toFixed(1) + '%';
        bars[index].querySelector('.bar-fill').style.setProperty('--bar', (minutes / 840 * 100) + '%');
        bars[index].querySelector('.chart-value').textContent = formatTime(minutes);
      });
      document.getElementById('time-chart-group').textContent = names[group] + ' · 参与者每日平均时间';
      document.getElementById('time-caption').textContent = names[group] + '：各活动参与者时长与活动参与率';
      document.getElementById('time-status').textContent = '已显示' + names[group] + '数据，图表和下方数据表已同步更新。';
    });
  });
})();
