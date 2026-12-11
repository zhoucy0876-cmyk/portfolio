(function () {
  'use strict';

  const doc = document;
  const root = doc.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const categories = Array.isArray(window.CATEGORIES) ? window.CATEGORIES.slice() : [];
  const works = Array.isArray(window.WORKS) ? window.WORKS.filter((work) => work.status !== 'draft') : [];

  function pad(number) {
    return String(number).padStart(2, '0');
  }

  function getCategories() {
    if (categories.length) return categories;

    const seen = [...new Set(works.map((work) => work.category).filter(Boolean))];
    return seen.map((id) => ({ id, label: id, note: '' }));
  }

  const allCategories = getCategories();

  function findCategory(id) {
    return allCategories.find((category) => category.id === id) || null;
  }

  function countFor(id) {
    return works.filter((work) => work.category === id).length;
  }

  function sortWorks(list) {
    return list.slice().sort((a, b) => {
      return (Number(b.year) || 0) - (Number(a.year) || 0);
    });
  }

  function el(tag, className, text) {
    const node = doc.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function categoryLabel(id) {
    const category = findCategory(id);
    return category ? category.label : '未分类';
  }

  function renderWorkTile(work, index) {
    const tile = el(work.link ? 'a' : 'div', 'work-tile');
    if (work.link) {
      tile.href = work.link;
      tile.setAttribute('aria-label', (work.label || '查看作品') + '：' + work.title);
    }
    tile.dataset.category = work.category || '';
    tile.dataset.reveal = '';
    tile.style.transitionDelay = Math.min(index * 60, 180) + 'ms';

    const media = el('div', 'work-tile-media');
    if (work.tile && work.tile.type === 'ranks' && Array.isArray(work.tile.items)) {
      media.classList.add('work-tile-media--ranks');
      const plate = el('div', 'tile-rank-plate');
      plate.setAttribute('role', 'img');
      plate.setAttribute('aria-label', work.title + '：' + work.tile.items.map((item) => item.label + item.value).join('，'));
      const head = el('div', 'tile-rank-head');
      head.appendChild(el('span', 'tile-rank-title', '2024 · 福建九市'));
      head.appendChild(el('span', 'tile-rank-meta', '排名'));
      plate.appendChild(head);
      const ranks = el('div', 'tile-ranks');
      work.tile.items.forEach((item) => {
        const row = el('div', 'tile-rank-row');
        row.appendChild(el('span', 'tile-rank-value', item.value));
        row.appendChild(el('span', 'tile-rank-label', item.label));
        ranks.appendChild(row);
      });
      plate.appendChild(ranks);
      plate.appendChild(el('p', 'tile-rank-note', '三项指标分别排序'));
      media.appendChild(plate);
    } else if (work.image) {
      const img = el('img');
      img.src = work.image;
      img.alt = work.imageAlt || work.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      if (work.slug === 'sleep-earlier') {
        img.style.viewTransitionName = 'poster-cover';
        img.width = 1086;
        img.height = 1448;
      }
      media.appendChild(img);
    } else {
      media.appendChild(el('div', 'work-tile-placeholder', categoryLabel(work.category)));
    }
    const content = el('div', 'work-tile-content');
    const meta = el('div', 'work-tile-meta');
    meta.appendChild(el('span', 'work-tile-category', categoryLabel(work.category)));
    meta.appendChild(el('span', 'work-tile-year', String(work.year)));
    content.appendChild(meta);

    const title = el(doc.body.dataset.page === 'catalog' ? 'h2' : 'h3', 'work-tile-title', work.title);
    if (work.link) {
      title.style.viewTransitionName = 'work-title-' + (work.slug || String(index + 1));
    }
    content.appendChild(title);

    if (work.summary) {
      content.appendChild(el('p', 'work-tile-summary', work.summary));
    }

    if (work.link) {
      const action = el('span', 'work-tile-action', (work.label || '了解作品') + ' ›');
      action.setAttribute('aria-hidden', 'true');
      content.appendChild(action);
    }
    tile.appendChild(content);
    tile.appendChild(media);
    return tile;
  }

  function renderHomeWorks() {
    const container = doc.getElementById('home-works');
    if (!container) return;

    container.innerHTML = '';
    const homeWorks = sortWorks(works).filter((work) => work.slug !== 'xiamen').sort((a, b) => {
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });

    if (!homeWorks.length) {
      container.appendChild(el('p', 'empty-note', '作品正在整理中。'));
      return;
    }

    container.classList.toggle('is-single', homeWorks.length === 1);
    homeWorks.forEach((work, index) => {
      container.appendChild(renderWorkTile(work, index));
    });
  }

  function initStudy() {
    const controls = doc.getElementById('study-controls');
    const work = works.find((item) => item.slug === 'xiamen');
    if (!controls || !work) return;

    const number = doc.getElementById('study-number');
    const marker = doc.getElementById('study-marker');
    const positions = [...doc.querySelectorAll('.study-scale > span:not(.study-marker)')];
    const notes = [
      '人口排名第三，可继续比较城镇化率和人均 GDP。',
      '城镇化率排名第一，人口规模不等同于城市化程度。',
      '人均 GDP 排名第二，低于福州。',
    ];
    let animation;

    controls.hidden = false;
    controls.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button || button.getAttribute('aria-pressed') === 'true') return;
      const index = Number(button.dataset.studyIndex);
      const rank = Number(work.tile.items[index].value.replace(/\D/g, ''));
      [...controls.children].forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      number.textContent = String(rank);
      doc.getElementById('study-value').textContent = work.facts[index].value;
      doc.getElementById('study-unit').textContent = work.facts[index].label.split(' · ')[0];
      doc.getElementById('study-note').textContent = notes[index];
      marker.style.setProperty('--rank-step', rank - 1);
      positions.forEach((item, position) => item.classList.toggle('is-current', position === rank - 1));
      if (!reduceMotion) {
        if (animation) animation.cancel();
        animation = number.animate([{ opacity: .35, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 220, easing: 'cubic-bezier(.22, 1, .36, 1)' });
      }
    });
  }

  function getFilter() {
    let hash;
    try {
      hash = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return 'all';
    }
    return hash && hash !== 'all' && findCategory(hash) ? hash : 'all';
  }

  function filterLabel(id) {
    return id === 'all' ? '全部' : categoryLabel(id);
  }

  function renderFilters(activeFilter) {
    const container = doc.getElementById('catalog-filter');
    if (!container) return;

    const activeElement = doc.activeElement;
    const focusedFilter = activeElement && activeElement.classList.contains('filter-button')
      ? activeElement.dataset.filter
      : '';

    container.innerHTML = '';
    const options = [{ id: 'all', label: '全部' }].concat(
      allCategories.filter((category) => countFor(category.id) > 0 || category.id === activeFilter)
    );

    options.forEach((option) => {
      const button = el('button', 'filter-button');
      button.type = 'button';
      button.dataset.filter = option.id;
      button.setAttribute('aria-pressed', String(activeFilter === option.id));
      button.appendChild(el('span', '', option.label));

      const count = option.id === 'all' ? works.length : countFor(option.id);
      button.appendChild(el('span', 'filter-count', String(count)));
      button.addEventListener('click', () => {
        const target = option.id === 'all' ? 'all' : option.id;
        if (activeFilter === target) return;
        window.location.hash = target;
      });
      container.appendChild(button);
    });

    if (focusedFilter) {
      const match = [...container.children].find((button) => button.dataset.filter === focusedFilter);
      if (match) match.focus({ preventScroll: true });
    }
  }

  function emptyState(message) {
    const box = el('div', 'catalog-empty');
    box.appendChild(el('p', '', message));
    const link = el('a', 'text-link', '查看全部作品 →');
    link.href = '#all';
    box.appendChild(link);
    return box;
  }

  function renderCatalog() {
    const list = doc.getElementById('catalog-list');
    const status = doc.getElementById('catalog-status');
    const count = doc.getElementById('catalog-count');
    if (!list) return;

    const activeFilter = getFilter();
    const activeWorks = activeFilter === 'all'
      ? sortWorks(works)
      : sortWorks(works.filter((work) => work.category === activeFilter));

    if (count) count.textContent = pad(works.length) + ' 件作品 / 持续更新';
    renderFilters(activeFilter);

    list.innerHTML = '';
    list.classList.toggle('is-single', activeWorks.length === 1);

    if (!activeWorks.length) {
      list.appendChild(emptyState(works.length ? '这一类还没有作品。' : '还没有作品。'));
    } else {
      activeWorks.forEach((work, index) => list.appendChild(renderWorkTile(work, index)));
    }

    if (status) {
      status.textContent = '显示' + filterLabel(activeFilter) + '，共 ' + activeWorks.length + ' 件作品';
    }
  }

  function initCatalog() {
    renderCatalog();
    window.addEventListener('hashchange', () => {
      renderCatalog();
      initReveal();
    });
  }

  function initReveal() {
    const items = [...doc.querySelectorAll('[data-reveal]:not(.is-visible)')];
    if (!items.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });

    items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        item.classList.add('is-visible');
      } else {
        observer.observe(item);
      }
    });
  }

  function initPage() {
    const page = doc.body.dataset.page;
    root.classList.add('js');

    if (page === 'home') {
      renderHomeWorks();
      initStudy();
    }

    if (page === 'catalog') {
      initCatalog();
    }

    initReveal();
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', initPage);
  } else {
    initPage();
  }
})();
