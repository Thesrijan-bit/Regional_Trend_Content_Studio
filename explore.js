
(function () {
  'use strict';

  var searchTimer = 0;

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

  function initExplore() {
    var common = window.TrendCommon;
    var api = window.TrendAPI;
    var config = window.TrendConfig;
    if (!common || !api || !config) {
      return;
    }

    common.init();

    var regionSelect = document.getElementById('region');
    var categorySelect = document.getElementById('category');
    var audienceSelect = document.getElementById('audience');
    var searchInput = document.getElementById('searchInput');
    var trendGrid = document.getElementById('trendGrid');
    var loadingState = document.getElementById('loadingState');
    var emptyState = document.getElementById('emptyState');
    var errorState = document.getElementById('errorState');
    var resultsSummary = document.getElementById('resultsSummary');
    var presetButton = document.getElementById('savePresetBtn');
    var query = new URLSearchParams(window.location.search);

    common.populateSelect(regionSelect, config.REGIONS, 'All regions');
    common.populateSelect(categorySelect, config.CATEGORIES, 'All categories');
    common.populateSelect(audienceSelect, config.AUDIENCES, 'All audiences');

    regionSelect.value = query.get('region') || '';
    categorySelect.value = query.get('category') || '';
    audienceSelect.value = query.get('audience') || '';
    searchInput.value = query.get('search') || '';

    function setVisible(loading, empty, error) {
      loadingState.classList.toggle('hidden', !loading);
      emptyState.classList.toggle('hidden', !empty);
      errorState.classList.toggle('hidden', !error);
      trendGrid.classList.toggle('hidden', loading || empty || error);
    }

    function filters() {
      return {
        region: regionSelect.value,
        category: categorySelect.value,
        audience: audienceSelect.value,
        search: searchInput.value
      };
    }

    function renderTrend(trend) {
      var momentum = momentumClass(trend.momentum);
      var audience = (trend.audience || []).map(function (item) {
        return '<span class="chip">' + escapeHtml(item) + '</span>';
      }).join('');
      var ideas = (trend.ideas || []).map(function (idea) {
        return common.renderIdeaBlock(idea, trend);
      }).join('');
      var updated = trend.updatedHoursAgo != null
        ? '<span class="updated-time">Updated ' + escapeHtml(trend.updatedHoursAgo) + ' hours ago</span>'
        : '';

      return (
        '<article class="trend-card">' +
          '<div class="card-top">' +
            '<span class="badge ' + momentum + '">' + escapeHtml(trend.momentum) + '</span>' +
            '<span class="tag">' + escapeHtml(trend.category) + '</span>' +
          '</div>' +
          '<h3>' + escapeHtml(trend.title) + '</h3>' +
          '<p class="why">' + escapeHtml(trend.why) + '</p>' +
          '<div class="chips">' + audience + '</div>' +
          updated +
          ideas +
        '</article>'
      );
    }

    function updateCounts(trends) {
      var counts = { emerging: 0, peaking: 0, fading: 0 };
      (trends || []).forEach(function (trend) {
        var momentum = momentumClass(trend.momentum);
        counts[momentum] += 1;
      });
      document.getElementById('emergingCount').textContent = String(counts.emerging);
      document.getElementById('peakingCount').textContent = String(counts.peaking);
      document.getElementById('fadingCount').textContent = String(counts.fading);
    }

    function loadTrends() {
      setVisible(true, false, false);
      api.fetchTrends(filters()).then(function (result) {
        var trends = result.trends || [];
        updateCounts(trends);
        resultsSummary.textContent = 'Showing ' + trends.length + (trends.length === 1 ? ' trend' : ' trends');

        if (!result.ok) {
          setVisible(false, false, true);
          return;
        }
        if (!trends.length) {
          trendGrid.innerHTML = '';
          setVisible(false, true, false);
          return;
        }

        trendGrid.innerHTML = trends.map(renderTrend).join('');
        setVisible(false, false, false);
      });
    }

    function updateUrl() {
      var params = new URLSearchParams();
      if (regionSelect.value) params.set('region', regionSelect.value);
      if (categorySelect.value) params.set('category', categorySelect.value);
      if (audienceSelect.value) params.set('audience', audienceSelect.value);
      if (searchInput.value.trim()) params.set('search', searchInput.value.trim());
      var nextUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
      window.history.replaceState({}, '', nextUrl);
    }

    function applyFilters() {
      updateUrl();
      loadTrends();
    }

    regionSelect.addEventListener('change', applyFilters);
    categorySelect.addEventListener('change', applyFilters);
    audienceSelect.addEventListener('change', applyFilters);
    searchInput.addEventListener('input', function () {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(applyFilters, 350);
    });
    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        window.clearTimeout(searchTimer);
        applyFilters();
      }
    });
    var searchSubmitButton = document.getElementById('searchSubmitBtn');
    if (searchSubmitButton) {
      searchSubmitButton.addEventListener('click', function () {
        window.clearTimeout(searchTimer);
        applyFilters();
      });
    }
    document.getElementById('resetFiltersBtn').addEventListener('click', function () {
      regionSelect.value = '';
      categorySelect.value = '';
      audienceSelect.value = '';
      searchInput.value = '';
      applyFilters();
    });
    document.getElementById('emptyResetBtn').addEventListener('click', function () {
      regionSelect.value = '';
      categorySelect.value = '';
      audienceSelect.value = '';
      searchInput.value = '';
      applyFilters();
    });
    document.getElementById('retryBtn').addEventListener('click', loadTrends);

    presetButton.addEventListener('click', function () {
      var current = filters();
      var labelParts = [
        current.region || 'All regions',
        current.category || 'All categories',
        current.audience || 'All audiences'
      ];
      common.savePreset({
        region: current.region,
        category: current.category,
        audience: current.audience,
        search: current.search,
        label: labelParts.join(' · ')
      });
      common.showToast('Filter combination saved', 'success');
    });

    loadTrends();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initExplore);
  } else {
    initExplore();
  }
})();
