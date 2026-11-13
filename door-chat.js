(() => {
  const panel = document.getElementById('chat-player');
  const rows = Array.from(document.querySelectorAll('#chat-script li'));
  if (!panel || !rows.length) return;
  const log = document.getElementById('chat-log');
  const next = document.getElementById('chat-next');
  const auto = document.getElementById('chat-auto');
  const reset = document.getElementById('chat-reset');
  const status = document.getElementById('chat-status');
  let count = 0;
  let timer = null;
  let playing = false;
  panel.hidden = false;
  function pause() {
    clearTimeout(timer);
    playing = false;
    auto.textContent = '自动播放';
    auto.setAttribute('aria-pressed', 'false');
  }
  function advance() {
    if (count >= rows.length) return;
    if (!count) log.replaceChildren();
    const row = rows[count];
    const item = document.createElement('div');
    item.className = 'chat-message' + (row.dataset.side === 'right' ? ' is-mine' : row.dataset.side === 'system' ? ' is-system' : '') + (count === rows.length - 1 ? ' is-last' : '');
    const name = document.createElement('small');
    name.textContent = row.querySelector('strong').textContent;
    const text = document.createElement('p');
    text.textContent = row.querySelector('span').textContent;
    item.append(name, text);
    log.appendChild(item);
    count += 1;
    next.textContent = '下一条';
    status.textContent = `已读 ${count} / ${rows.length} 条 · 仅本页回放，不发送或保存消息`;
    if (count === rows.length) {
      const ending = document.createElement('p');
      ending.className = 'chat-finish';
      ending.textContent = '门外那个，才是阿远。';
      log.appendChild(ending);
      next.disabled = true;
      auto.disabled = true;
      pause();
      status.textContent = '故事结束 · 可以重新阅读，或展开下方完整剧本。';
    }
    log.scrollTop = log.scrollHeight;
  }
  function schedule() {
    const delay = count < rows.length && count > 0 ? (Number(rows[count].dataset.at) - Number(rows[count - 1].dataset.at)) * 1000 : 0;
    timer = setTimeout(() => { advance(); if (playing) schedule(); }, delay);
  }
  next.addEventListener('click', () => { pause(); advance(); });
  auto.addEventListener('click', () => {
    if (playing) { pause(); return; }
    playing = true;
    auto.textContent = '暂停';
    auto.setAttribute('aria-pressed', 'true');
    schedule();
  });
  reset.addEventListener('click', () => {
    pause(); count = 0; next.disabled = false; auto.disabled = false;
    next.textContent = '开始阅读';
    const empty = document.createElement('p');
    empty.className = 'chat-empty';
    empty.textContent = '02:17。你收到了一条消息。';
    log.replaceChildren(empty);
    log.scrollTop = 0;
    status.textContent = '等待开始 · 可逐条阅读或按原节奏自动播放';
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
})();
