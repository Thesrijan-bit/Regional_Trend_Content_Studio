
(function () {
  'use strict';

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function momentumClass(value) {
    var momentum = String(value || '').toLowerCase();
    return ['emerging', 'peaking', 'fading'].indexOf(momentum) !== -1 ? momentum : 'emerging';
  }

  function initCompare() {
    var common = window.TrendCommon;
    var api = window.TrendAPI;
    var config = window.TrendConfig;
    if (!common || !api || !config) {
      return;
    }

    common.init();

    var regionA = document.getElementById('regionA');
    var regionB = document.getElementById('regionB');
    var category = document.getElementById('category');
    var audience = document.getElementById('audience');
    var loading = document.getElementById('loadingState');
    var empty = document.getElementById('emptyState');
    var error = document.getElementById('errorState');
    var listA = document.getElementById('regionAList');
    var listB = document.getElementById('regionBList');

    common.populateSelect(regionA, config.REGIONS, 'Choose a region');
    common.populateSelect(regionB, config.REGIONS, 'Choose a region');
    common.populateSelect(category, config.CATEGORIES, 'All categories');
    common.populateSelect(audience, config.AUDIENCES, 'All audiences');

    if (config.REGIONS.length) {
      regionA.value = config.REGIONS[0].label;
      regionB.value = config.REGIONS[1] ? config.REGIONS[1].label : config.REGIONS[0].label;
    }

    function setState(isLoading, isEmpty, isError) {
      loading.classList.toggle('hidden', !isLoading);
      empty.classList.toggle('hidden', !isEmpty);
      error.classList.toggle('hidden', !isError);
      document.querySelector('.compare-grid').classList.toggle('hidden', isLoading || isEmpty || isError);
    }

    function titleKey(trend) {
      return String(trend.title || '').trim().toLowerCase();
    }

    function sharedTitles(trendsA, trendsB) {
      var titlesB = {};
      trendsB.forEach(function (trend) {
        titlesB[titleKey(trend)] = true;
      });
      return titlesB;
    }

    function renderCard(trend, otherRegion, titlesInOtherRegion) {
      var momentum = momentumClass(trend.momentum);
      var firstIdea = trend.ideas && trend.ideas[0];
      var gapShared = titlesInOtherRegion[titleKey(trend)];
      var gapText = gapShared ? 'Also in ' + otherRegion : 'Only in ' + trend.region;
      var gapClass = gapShared ? 'gap-shared' : 'gap-only';

      return (
        '<article class="trend-card">' +
          '<div class="card-top">' +
            '<span class="badge ' + momentum + '">' + escapeHtml(trend.momentum) + '</span>' +
            '<span class="gap-tag ' + gapClass + '">' + escapeHtml(gapText) + '</span>' +
            '<span class="tag">' + escapeHtml(trend.category) + '</span>' +
          '</div>' +
          '<h3>' + escapeHtml(trend.title) + '</h3>' +
          '<p class="why">' + escapeHtml(trend.why) + '</p>' +
          (firstIdea ? common.renderIdeaBlock(firstIdea, trend) : '') +
        '</article>'
      );
    }

    function summarize(summaryElement, regionLabel, trends) {
      var counts = { emerging: 0, peaking: 0, fading: 0 };
      var categoryCounts = {};
      var mostCategory = 'None yet';
      var mostCount = 0;

      trends.forEach(function (trend) {
        var momentum = momentumClass(trend.momentum);
        counts[momentum] += 1;
        categoryCounts[trend.category] = (categoryCounts[trend.category] || 0) + 1;
        if (categoryCounts[trend.category] > mostCount) {
          mostCount = categoryCounts[trend.category];
          mostCategory = trend.category;
        }
      });

      summaryElement.innerHTML =
        '<h2 class="summary-title">' + escapeHtml(regionLabel) + '</h2>' +
        '<p class="summary-total"><strong>' + trends.length + '</strong> trends</p>' +
        '<div class="count-pills" aria-label="' + escapeHtml(regionLabel) + ' trends by momentum">' +
          '<span class="count-pill emerging"><strong>' + counts.emerging + '</strong> Emerging</span>' +
          '<span class="count-pill peaking"><strong>' + counts.peaking + '</strong> Peaking</span>' +
          '<span class="count-pill fading"><strong>' + counts.fading + '</strong> Fading</span>' +
        '</div>' +
        '<p class="summary-category">Most common category: <strong>' + escapeHtml(mostCategory) + '</strong></p>';
    }

    function renderInsights(trendsA, trendsB) {
      var titlesA = sharedTitles(trendsA, trendsB);
      var titlesB = sharedTitles(trendsB, trendsA);
      var shared = [];
      var onlyA = [];
      var onlyB = [];

      trendsA.forEach(function (trend) {
        if (titlesA[titleKey(trend)]) shared.push(trend);
        else onlyA.push(trend);
      });
      trendsB.forEach(function (trend) {
        if (!titlesB[titleKey(trend)]) onlyB.push(trend);
      });

      var items = [];
      if (shared.length) {
        items.push('<li><strong>' + shared.length + '</strong> trend' + (shared.length === 1 ? '' : 's') + ' overlap between both regions.</li>');
      }
      if (onlyA.length) {
        items.push('<li>' + escapeHtml(regionA.value) + ' has <strong>' + onlyA.length + '</strong> region-only trend' + (onlyA.length === 1 ? '' : 's') + '.</li>');
      }
      if (onlyB.length) {
        items.push('<li>' + escapeHtml(regionB.value) + ' has <strong>' + onlyB.length + '</strong> region-only trend' + (onlyB.length === 1 ? '' : 's') + '.</li>');
      }
      if (!items.length) {
        items.push('<li>No clear trend differences found for these filters.</li>');
      }
      document.getElementById('insightsList').innerHTML = items.join('');
    }

    function loadComparison() {
      setState(true, false, false);
      var base = {
        category: category.value,
        audience: audience.value
      };
      Promise.all([
        api.fetchTrends(Object.assign({}, base, { region: regionA.value })),
        api.fetchTrends(Object.assign({}, base, { region: regionB.value }))
      ]).then(function (results) {
        if (!results[0].ok || !results[1].ok) {
          setState(false, false, true);
          return;
        }

        var trendsA = results[0].trends || [];
        var trendsB = results[1].trends || [];
        document.getElementById('regionAHeading').textContent = regionA.value || 'Region A';
        document.getElementById('regionBHeading').textContent = regionB.value || 'Region B';
        summarize(document.getElementById('summaryA'), regionA.value || 'Region A', trendsA);
        summarize(document.getElementById('summaryB'), regionB.value || 'Region B', trendsB);

        var titlesInRegionB = sharedTitles(trendsA, trendsB);
        var titlesInRegionA = sharedTitles(trendsB, trendsA);
        listA.innerHTML = trendsA.map(function (trend) {
          return renderCard(trend, regionB.value, titlesInRegionB);
        }).join('');
        listB.innerHTML = trendsB.map(function (trend) {
          return renderCard(trend, regionA.value, titlesInRegionA);
        }).join('');
        renderInsights(trendsA, trendsB);

        if (!trendsA.length && !trendsB.length) {
          setState(false, true, false);
        } else {
          setState(false, false, false);
        }
      }).catch(function () {
        setState(false, false, true);
      });
    }

    regionA.addEventListener('change', loadComparison);
    regionB.addEventListener('change', loadComparison);
    category.addEventListener('change', loadComparison);
    audience.addEventListener('change', loadComparison);
    document.getElementById('swapRegionsBtn').addEventListener('click', function () {
      var temporary = regionA.value;
      regionA.value = regionB.value;
      regionB.value = temporary;
      loadComparison();
    });
    document.getElementById('emptyResetBtn').addEventListener('click', function () {
      category.value = '';
      audience.value = '';
      loadComparison();
    });
    document.getElementById('retryBtn').addEventListener('click', loadComparison);

    loadComparison();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCompare);
  } else {
    initCompare();
  }
})();
