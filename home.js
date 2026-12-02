
(function () {
  'use strict';

  function initHome() {
    var common = window.TrendCommon;
    var heroLinks;
    var i;

    if (!common) {
      return;
    }

    common.init();

    heroLinks = document.querySelectorAll('.hero-actions a[href="explore.html"], .hero-actions a[href="compare.html"]');
    for (i = 0; i < heroLinks.length; i += 1) {
      heroLinks[i].addEventListener('click', function () {
        common.closeNav();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHome);
  } else {
    initHome();
  }
})();
