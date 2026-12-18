function initPage() {
  // 1. Mobile Navbar Burger Toggle
  const burgers = document.querySelectorAll('.navbar-burger');
  burgers.forEach((burger) => {
    burger.addEventListener('click', () => {
      const targetId = burger.dataset.target;
      const target = document.getElementById(targetId);
      burger.classList.toggle('is-active');
      if (target) {
        target.classList.toggle('is-active');
      }
    });
  });

  // 2. Smooth Anchor Scrolling (and close mobile nav on click)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const targetEl = document.querySelector(href);
      if (!targetEl) return;

      event.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', href);

      const navMenu = document.getElementById('mainNavbarMenu');
      const navBurger = document.querySelector('.navbar-burger');
      if (navMenu && navMenu.classList.contains('is-active')) {
        navMenu.classList.remove('is-active');
      }
      if (navBurger && navBurger.classList.contains('is-active')) {
        navBurger.classList.remove('is-active');
      }
    });
  });

  // 3. Interactive Table 1 Filter & Live Search
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('table-search');
  const tableRows = Array.from(document.querySelectorAll('#model-table-body tr[data-group]'));
  const emptyRow = document.getElementById('table-empty-row');
  const countBadge = document.getElementById('table-count');
  let activeFilter = 'all';

  function applyTableFilters() {
    if (!tableRows.length) return;
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    let visibleCount = 0;

    tableRows.forEach((row) => {
      const group = row.dataset.group || '';
      const rowText = row.textContent.toLowerCase();
      const matchesFilter = activeFilter === 'all' || group === activeFilter;
      const matchesQuery = !query || rowText.includes(query);

      if (matchesFilter && matchesQuery) {
        row.style.display = '';
        visibleCount += 1;
      } else {
        row.style.display = 'none';
      }
    });

    if (emptyRow) {
      emptyRow.style.display = visibleCount === 0 ? '' : 'none';
    }
    if (countBadge) {
      countBadge.textContent = `Showing ${visibleCount} of ${tableRows.length} entries`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeFilter = btn.dataset.filter || 'all';
      applyTableFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyTableFilters);
  }
  applyTableFilters();

  // 4. Figure Lightbox Modal
  const lightbox = document.getElementById('figure-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-active');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxImg) lightboxImg.src = '';
  }

  document.querySelectorAll('.figure-zoomable').forEach((img) => {
    img.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt || '';
      if (lightboxCaption) {
        lightboxCaption.textContent = img.dataset.caption || img.alt || '';
      }
      lightbox.classList.add('is-active');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox && lightbox.classList.contains('is-active')) {
      closeLightbox();
    }
  });

  // 5. Copy BibTeX Button
  const copyBtn = document.getElementById('copy-bibtex-btn');
  const bibtexCode = document.getElementById('bibtex-code');

  function setCopiedState() {
    if (!copyBtn) return;
    copyBtn.classList.add('is-copied');
    copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    window.setTimeout(() => {
      copyBtn.classList.remove('is-copied');
      copyBtn.innerHTML = '<i class="far fa-copy"></i> Copy';
    }, 2000);
  }

  if (copyBtn && bibtexCode) {
    copyBtn.addEventListener('click', async () => {
      const text = bibtexCode.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        setCopiedState();
      } catch (err) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopiedState();
      }
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPage);
} else {
  initPage();
}
