
function card(c) {
  return `<a class="collection-card" href="collection.html?id=${encodeURIComponent(c.id)}"><img src="${c.cover}" alt="${c.title}" loading="lazy"><div class="card-copy"><span class="card-kicker">${c.subtitle || 'CURIOVERSE COLLECTION'}</span><h3>${c.title}</h3><p>${c.description || ''}</p><div class="card-foot"><span>EXPLORE COLLECTION</span><span>↗</span></div></div></a>`;
}

function initMenu() {
  const b = document.querySelector('.menu-toggle');
  const n = document.querySelector('nav');

  if (b && n) {
    b.addEventListener('click', () => n.classList.toggle('open'));
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  initMenu();

  try {
    const data = await loadCatalogue();

    const home = document.getElementById('home-collections');
    if (home) {
      home.innerHTML = data.collections.map(card).join('');
    }

    const all = document.getElementById('all-collections');
    if (all) {
      all.innerHTML = data.collections.map(card).join('');
    }

    // Recently Added - latest four projects across all collections
    const recent = document.getElementById('recent-grid');

    if (recent) {
      const items = [...data.projects]
        .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
        .slice(0, 4);

      recent.innerHTML = items.map(p => {
        const isStory = p.type === 'story' ||
          (Array.isArray(p.pages) && p.pages.length);

        const href = isStory
          ? `story.html?id=${encodeURIComponent(p.id)}`
          : p.file;

        return `<a class="recent-card recent-card-link" href="${href}" ${isStory ? '' : 'target="_blank"'}><img src="${p.file}" alt="${p.title}" loading="lazy"><h3>${p.title}</h3><p>${p.date || ''} · ${(p.collection || '').toUpperCase()}</p></a>`;
      }).join('');
    }

    const count = document.getElementById('war-count');

    if (count) {
      count.textContent = `${data.projects.filter(p => p.collection === 'warposter').length} works in catalogue`;
    }

    initFeature(data.projects.filter(p => p.collection === 'warposter'));

  } catch (e) {
    console.error(e);
  }
});

function initFeature(items) {
  const image = document.getElementById('feature-image');
  const counter = document.getElementById('feature-counter');

  if (!image || !items.length) return;

  let i = 0;

  function show() {
    const p = items[i];

    image.src = p.status === 'asset_pending'
      ? 'assets/covers/warposter.svg'
      : p.file;

    image.alt = p.title;

    const title = document.getElementById('feature-title');
    const date = document.getElementById('feature-date');

    if (title) title.textContent = p.title;
    if (date) date.textContent = p.date || '';

    if (counter) {
      counter.textContent = `${String(i + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    }
  }

  document.getElementById('prev-feature')?.addEventListener('click', () => {
    i = (i - 1 + items.length) % items.length;
    show();
  });

  document.getElementById('next-feature')?.addEventListener('click', () => {
    i = (i + 1) % items.length;
    show();
  });

  show();
}
