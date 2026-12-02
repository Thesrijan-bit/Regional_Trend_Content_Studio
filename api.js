
(function () {
  'use strict';

  var MOCK_DELAY_MS = 150;

  var ALL_FILTERS = {
    all: true,
    'all categories': true,
    'all category': true,
    'all audiences': true,
    'all audience': true,
    'all regions': true,
    'all region': true
  };

  function wait(ms) {
    return new Promise(function (resolve) {
      window.setTimeout(resolve, ms);
    });
  }

  function isUnfiltered(value) {
    if (value == null) {
      return true;
    }
    var normalized = String(value).trim().toLowerCase();
    return normalized === '' || Object.prototype.hasOwnProperty.call(ALL_FILTERS, normalized);
  }

  function regionLabel(value) {
    var raw = String(value).trim().toLowerCase();
    var regions = (window.TrendConfig && window.TrendConfig.REGIONS) || [];
    var i;

    for (i = 0; i < regions.length; i += 1) {
      if (
        String(regions[i].id).trim().toLowerCase() === raw ||
        String(regions[i].label).trim().toLowerCase() === raw
      ) {
        return String(regions[i].label).trim().toLowerCase();
      }
    }

    return raw;
  }

  function regionMatches(trend, region) {
    if (isUnfiltered(region)) {
      return true;
    }
    return regionLabel(trend.region) === regionLabel(region);
  }

  function categoryMatches(trend, category) {
    if (isUnfiltered(category)) {
      return true;
    }
    return String(trend.category).trim().toLowerCase() === String(category).trim().toLowerCase();
  }

  function audienceMatches(trend, audience) {
    var needle;
    var list;
    var i;

    if (isUnfiltered(audience)) {
      return true;
    }

    needle = String(audience).trim().toLowerCase();
    list = trend.audience || [];

    for (i = 0; i < list.length; i += 1) {
      if (String(list[i]).trim().toLowerCase() === needle) {
        return true;
      }
    }

    return false;
  }

  function searchBlob(trend) {
    var parts = [trend.title || '', trend.why || ''];
    var ideas = trend.ideas || [];
    var i;

    for (i = 0; i < ideas.length; i += 1) {
      parts.push(ideas[i].hook || '');
    }

    return parts.join(' ').toLowerCase();
  }

  function searchMatches(trend, search) {
    var tokens;
    var blob;
    var i;

    if (search == null || String(search).trim() === '') {
      return true;
    }

    tokens = String(search).trim().toLowerCase().split(/\s+/);
    blob = searchBlob(trend);

    for (i = 0; i < tokens.length; i += 1) {
      if (blob.indexOf(tokens[i]) === -1) {
        return false;
      }
    }

    return true;
  }

  function matchesFilters(trend, filters) {
    return (
      regionMatches(trend, filters.region) &&
      categoryMatches(trend, filters.category) &&
      audienceMatches(trend, filters.audience) &&
      searchMatches(trend, filters.search)
    );
  }

  function cloneIdea(idea) {
    return {
      id: idea.id,
      angle: idea.angle,
      format: idea.format,
      hook: idea.hook,
      caption: idea.caption,
      hashtags: (idea.hashtags || []).slice()
    };
  }

  function cloneTrend(trend) {
    return {
      id: trend.id,
      region: trend.region,
      category: trend.category,
      audience: (trend.audience || []).slice(),
      momentum: trend.momentum,
      title: trend.title,
      why: trend.why,
      updatedHoursAgo: trend.updatedHoursAgo,
      ideas: (trend.ideas || []).map(cloneIdea)
    };
  }

  function applyFilters(trends, filters) {
    return trends.filter(function (trend) {
      return matchesFilters(trend, filters);
    }).map(cloneTrend);
  }

  function apiConfig() {
    return (window.TrendConfig && window.TrendConfig.API_CONFIG) || {
      mode: 'mock',
      baseUrl: '',
      endpoint: '/trends'
    };
  }

  async function fetchMock(filters) {
    var source = (window.TrendData && window.TrendData.MOCK_TRENDS) || [];

    await wait(MOCK_DELAY_MS);

    return {
      ok: true,
      trends: applyFilters(source, filters)
    };
  }

  function liveUrl(config, filters) {
    var base = String(config.baseUrl || '').replace(/\/$/, '');
    var endpoint = config.endpoint || '/trends';
    var params = new URLSearchParams();
    var query;

    if (!isUnfiltered(filters.region)) {
      params.set('region', String(filters.region).trim());
    }
    if (!isUnfiltered(filters.category)) {
      params.set('category', String(filters.category).trim());
    }
    if (!isUnfiltered(filters.audience)) {
      params.set('audience', String(filters.audience).trim());
    }
    if (filters.search != null && String(filters.search).trim() !== '') {
      params.set('search', String(filters.search).trim());
    }

    query = params.toString();
    return base + endpoint + (query ? '?' + query : '');
  }

  function trendsFromPayload(payload) {
    if (Array.isArray(payload)) {
      return payload;
    }
    if (payload && Array.isArray(payload.trends)) {
      return payload.trends;
    }
    return [];
  }

  async function fetchLive(filters, config) {
    var response;
    var payload;

    response = await fetch(liveUrl(config, filters), {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) {
      return {
        ok: false,
        trends: [],
        error: 'Request failed (' + response.status + ')'
      };
    }

    payload = await response.json();

    return {
      ok: true,
      trends: applyFilters(trendsFromPayload(payload), filters)
    };
  }

  async function fetchTrends(filters) {
    var config = apiConfig();
    var safeFilters = filters || {};

    try {
      if (config.mode === 'live') {
        return await fetchLive(safeFilters, config);
      }
      return await fetchMock(safeFilters);
    } catch (err) {
      return {
        ok: false,
        trends: [],
        error: err && err.message ? err.message : 'Unable to load trends'
      };
    }
  }

  window.TrendAPI = {
    fetchTrends: fetchTrends
  };
})();
