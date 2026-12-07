// Screenshot viewer for project cards.
// Markup: an element with [data-gallery] holding .gallery-tab buttons
// (data-src, data-alt, data-label, optional data-fit="contain"), one
// .gallery-image <img> and a .gallery-caption element.
(function () {
  document.querySelectorAll('[data-gallery]').forEach(function (gallery) {
    var image = gallery.querySelector('.gallery-image');
    var caption = gallery.querySelector('.gallery-caption');
    var tabs = gallery.querySelectorAll('.gallery-tab');
    if (!image || tabs.length === 0) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        if (tab.classList.contains('active')) return;

        tabs.forEach(function (t) {
          t.classList.remove('active');
          t.setAttribute('aria-pressed', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-pressed', 'true');

        image.classList.add('is-changing');
        window.setTimeout(function () {
          image.src = tab.dataset.src;
          image.alt = tab.dataset.alt || '';
          image.classList.toggle('contain', tab.dataset.fit === 'contain');
          if (caption) caption.textContent = tab.dataset.label || tab.textContent;
        }, 150);
      });
    });

    image.addEventListener('load', function () {
      image.classList.remove('is-changing');
    });
    image.addEventListener('error', function () {
      image.classList.remove('is-changing');
    });
  });
})();
