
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

  function formatSavedTime(value) {
    var date = value ? new Date(value) : null;
    if (!date || isNaN(date.getTime())) {
      return 'Recently saved';
    }
    var difference = Math.max(0, Date.now() - date.getTime());
    var minutes = Math.floor(difference / 60000);
    if (minutes < 1) return 'Saved just now';
    if (minutes < 60) return 'Saved ' + minutes + ' minute' + (minutes === 1 ? '' : 's') + ' ago';
    var hours = Math.floor(minutes / 60);
    if (hours < 24) return 'Saved ' + hours + ' hour' + (hours === 1 ? '' : 's') + ' ago';
    var days = Math.floor(hours / 24);
    return 'Saved ' + days + ' day' + (days === 1 ? '' : 's') + ' ago';
  }

  function initSaved() {
    var common = window.TrendCommon;
    if (!common) {
      return;
    }

    common.init();

    var ideasPanel = document.getElementById('ideasPanel');
    var presetsPanel = document.getElementById('presetsPanel');
    var tabIdeas = document.getElementById('tabIdeas');
    var tabPresets = document.getElementById('tabPresets');
    var ideasGrid = document.getElementById('savedIdeasGrid');
    var presetsGrid = document.getElementById('savedPresetsGrid');
    var regionFilter = document.getElementById('savedRegionFilter');
    var categoryFilter = document.getElementById('savedCategoryFilter');
    var searchFilter = document.getElementById('savedSearchInput');

    function uniqueValues(items, field) {
      var values = [];
      items.forEach(function (item) {
        var value = item[field];
        if (value && values.indexOf(value) === -1) values.push(value);
      });
      return values.sort();
    }

    function populateSavedFilters() {
      var ideas = common.getSavedIdeas();
      var regions = uniqueValues(ideas, 'region');
      var categories = uniqueValues(ideas, 'category');
      regionFilter.innerHTML = '<option value="">All regions</option>' +
        regions.map(function (value) {
          return '<option value="' + escapeHtml(value) + '">' + escapeHtml(value) + '</option>';
        }).join('');
      categoryFilter.innerHTML = '<option value="">All categories</option>' +
        categories.map(function (value) {
          return '<option value="' + escapeHtml(value) + '">' + escapeHtml(value) + '</option>';
        }).join('');
    }

    function switchTab(showIdeas) {
      tabIdeas.classList.toggle('active', showIdeas);
      tabPresets.classList.toggle('active', !showIdeas);
      tabIdeas.setAttribute('aria-selected', showIdeas ? 'true' : 'false');
      tabPresets.setAttribute('aria-selected', showIdeas ? 'false' : 'true');
      ideasPanel.classList.toggle('hidden', !showIdeas);
      presetsPanel.classList.toggle('hidden', showIdeas);
    }

    function renderIdeas() {
      var ideas = common.getSavedIdeas();
      var region = regionFilter.value;
      var category = categoryFilter.value;
      var search = searchFilter.value.trim().toLowerCase();

      var filtered = ideas.filter(function (idea) {
        var matchesRegion = !region || idea.region === region;
        var matchesCategory = !category || idea.category === category;
        var text = [
          idea.title, idea.region, idea.category, idea.hook,
          idea.caption, (idea.hashtags || []).join(' ')
        ].join(' ').toLowerCase();
        return matchesRegion && matchesCategory && (!search || text.indexOf(search) !== -1);
      });

      document.getElementById('ideasCount').textContent = String(ideas.length);
      document.getElementById('emptyIdeasState').classList.toggle('hidden', filtered.length !== 0);

      ideasGrid.innerHTML = filtered.map(function (idea) {
        var tags = (idea.hashtags || []).map(function (tag) {
          return '<span>' + escapeHtml(tag) + '</span>';
        }).join('');
        return (
          '<article class="trend-card">' +
            '<div class="card-top">' +
              '<span class="tag">' + escapeHtml(idea.region || 'No region') + '</span>' +
              '<span class="tag">' + escapeHtml(idea.category || 'No category') + '</span>' +
            '</div>' +
            '<h3>' + escapeHtml(idea.title || 'Saved trend') + '</h3>' +
            '<div class="idea" data-idea-id="' + escapeHtml(idea.id) + '">' +
              '<div class="idea-head">' +
                '<span class="angle">' + escapeHtml(idea.angle) + '</span>' +
                '<span class="format">' + escapeHtml(idea.format) + '</span>' +
              '</div>' +
              '<p class="hook">' + escapeHtml(idea.hook) + '</p>' +
              '<p class="caption">' + escapeHtml(idea.caption) + '</p>' +
              '<div class="hashtags">' + tags + '</div>' +
              '<div class="idea-actions">' +
                '<button type="button" class="copy-btn" data-saved-idea-id="' + escapeHtml(idea.id) + '">Copy idea</button>' +
                '<button type="button" class="remove-btn" data-saved-idea-id="' + escapeHtml(idea.id) + '">Remove</button>' +
              '</div>' +
            '</div>' +
            '<span class="saved-time">' + escapeHtml(formatSavedTime(idea.savedAt)) + '</span>' +
          '</article>'
        );
      }).join('');
    }

    function renderPresets() {
      var presets = common.getSavedPresets();
      document.getElementById('presetsCount').textContent = String(presets.length);
      document.getElementById('emptyPresetsState').classList.toggle('hidden', presets.length !== 0);

      presetsGrid.innerHTML = presets.map(function (preset) {
        var params = new URLSearchParams();
        if (preset.region) params.set('region', preset.region);
        if (preset.category) params.set('category', preset.category);
        if (preset.audience) params.set('audience', preset.audience);
        if (preset.search) params.set('search', preset.search);
        var label = preset.label || [
          preset.region || 'All regions',
          preset.category || 'All categories',
          preset.audience || 'All audiences'
        ].join(' · ');

        return (
          '<article class="preset-card">' +
            '<h3 class="preset-label">' + escapeHtml(label) + '</h3>' +
            '<div class="chips">' +
              '<span class="chip">' + escapeHtml(preset.region || 'All regions') + '</span>' +
              '<span class="chip">' + escapeHtml(preset.category || 'All categories') + '</span>' +
              '<span class="chip">' + escapeHtml(preset.audience || 'All audiences') + '</span>' +
            '</div>' +
            '<span class="saved-time">' + escapeHtml(formatSavedTime(preset.savedAt)) + '</span>' +
            '<div class="preset-actions">' +
              '<a href="explore.html' + (params.toString() ? '?' + params.toString() : '') + '" class="btn btn-primary">Open</a>' +
              '<button type="button" class="remove-btn" data-preset-id="' + escapeHtml(preset.id) + '">Delete</button>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }

    function refresh() {
      populateSavedFilters();
      renderIdeas();
      renderPresets();
      common.updateSavedBadge();
    }

    tabIdeas.addEventListener('click', function () { switchTab(true); });
    tabPresets.addEventListener('click', function () { switchTab(false); });
    regionFilter.addEventListener('change', renderIdeas);
    categoryFilter.addEventListener('change', renderIdeas);
    searchFilter.addEventListener('input', renderIdeas);

    document.getElementById('clearAllIdeasBtn').addEventListener('click', function () {
      var ideas = common.getSavedIdeas();
      if (!ideas.length) {
        common.showToast('No saved ideas to clear', 'error');
        return;
      }
      if (!window.confirm('Clear all saved ideas?')) {
        return;
      }
      ideas.forEach(function (idea) {
        common.removeSavedIdea(idea.id);
      });
      refresh();
      common.showToast('Saved ideas cleared', 'success');
    });

    document.getElementById('downloadTxtBtn').addEventListener('click', function () {
      var ideas = common.getSavedIdeas();
      if (!ideas.length) {
        common.showToast('No saved ideas to download', 'error');
        return;
      }
      var text = ideas.map(function (idea) {
        return [
          idea.title || 'Saved trend',
          idea.region || '',
          idea.category || '',
          idea.hook || '',
          idea.caption || '',
          (idea.hashtags || []).join(' ')
        ].filter(Boolean).join('\n');
      }).join('\n\n---\n\n');
      var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = 'regional-trend-studio-saved-ideas.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });

    document.addEventListener('click', function (event) {
      var copyButton = event.target.closest ? event.target.closest('.copy-btn[data-saved-idea-id]') : null;
      var removeButton = event.target.closest ? event.target.closest('.remove-btn[data-saved-idea-id]') : null;
      var deletePresetButton = event.target.closest ? event.target.closest('.remove-btn[data-preset-id]') : null;

      if (copyButton) {
        var idea = common.getSavedIdeas().filter(function (item) {
          return String(item.id) === copyButton.getAttribute('data-saved-idea-id');
        })[0];
        if (idea) common.copyIdeaText(idea);
      } else if (removeButton) {
        common.removeSavedIdea(removeButton.getAttribute('data-saved-idea-id'));
        refresh();
        common.showToast('Removed from saved ideas', 'success');
      } else if (deletePresetButton) {
        common.deletePreset(deletePresetButton.getAttribute('data-preset-id'));
        renderPresets();
        common.showToast('Saved preset deleted', 'success');
      }
    });

    switchTab(true);
    refresh();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSaved);
  } else {
    initSaved();
  }
})();
