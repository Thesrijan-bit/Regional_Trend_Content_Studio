
(function () {
  'use strict';

  var navWired = false;
  var actionsWired = false;
  var ideaCache = {};
  var toastEl = null;
  var toastTimer = 0;

  function keys() {
    var stored = window.TrendConfig && window.TrendConfig.STORAGE_KEYS;
    return {
      IDEAS: (stored && stored.IDEAS) || 'rtcs_saved_ideas_v1',
      PRESETS: (stored && stored.PRESETS) || 'rtcs_saved_presets_v1'
    };
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isAllLabel(value) {
    var normalized = String(value == null ? '' : value).trim().toLowerCase();
    return normalized === 'all' || normalized.indexOf('all ') === 0;
  }

  function readList(storageKey) {
    try {
      var raw = window.localStorage.getItem(storageKey);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function writeList(storageKey, list) {
    window.localStorage.setItem(storageKey, JSON.stringify(list));
  }

  function optionHtml(value, label) {
    return '<option value="' + escapeHtml(value) + '">' + escapeHtml(label) + '</option>';
  }

  function populateSelect(selectEl, items, includeAllLabel) {
    var list = Array.isArray(items) ? items : [];
    var html = '';
    var groups = [];
    var grouped = {};
    var hasGroups = false;
    var i;
    var item;
    var groupName;

    if (!selectEl) {
      return;
    }

    if (includeAllLabel) {
      html += optionHtml('', includeAllLabel);
    }

    for (i = 0; i < list.length; i += 1) {
      item = list[i];
      if (item && typeof item === 'object' && item.group) {
        hasGroups = true;
        break;
      }
    }

    if (hasGroups) {
      for (i = 0; i < list.length; i += 1) {
        item = list[i];
        if (!item || typeof item !== 'object') {
          continue;
        }
        groupName = item.group || 'Other';
        if (!grouped[groupName]) {
          grouped[groupName] = [];
          groups.push(groupName);
        }
        grouped[groupName].push(item);
      }

      for (i = 0; i < groups.length; i += 1) {
        groupName = groups[i];
        html += '<optgroup label="' + escapeHtml(groupName) + '">';
        grouped[groupName].forEach(function (region) {
          html += optionHtml(region.label, region.label);
        });
        html += '</optgroup>';
      }
    } else {
      list.forEach(function (entry) {
        var label;
        var value;

        if (typeof entry === 'string') {
          if (includeAllLabel && isAllLabel(entry)) {
            return;
          }
          label = entry;
          value = isAllLabel(entry) ? '' : entry;
        } else if (entry && typeof entry === 'object') {
          label = entry.label || entry.value || '';
          value = label;
        } else {
          return;
        }

        html += optionHtml(value, label);
      });
    }

    selectEl.innerHTML = html;
  }

  function getSavedIdeas() {
    return readList(keys().IDEAS);
  }

  function isIdeaSaved(ideaId) {
    var ideas;
    var i;

    if (ideaId == null) {
      return false;
    }

    ideas = getSavedIdeas();
    for (i = 0; i < ideas.length; i += 1) {
      if (String(ideas[i].id) === String(ideaId)) {
        return true;
      }
    }
    return false;
  }

  function saveIdea(ideaPayload) {
    var storageKey = keys().IDEAS;
    var ideas;
    var id;
    var existingIndex;
    var record;

    if (!ideaPayload) {
      return null;
    }

    id = ideaPayload.id != null ? ideaPayload.id : ideaPayload.ideaId;
    if (id == null || String(id).trim() === '') {
      return null;
    }

    ideas = readList(storageKey);
    existingIndex = -1;
    ideas.forEach(function (item, index) {
      if (existingIndex === -1 && String(item.id) === String(id)) {
        existingIndex = index;
      }
    });

    if (existingIndex !== -1) {
      record = ideas.splice(existingIndex, 1)[0];
      record.savedAt = new Date().toISOString();
      ideas.unshift(record);
      writeList(storageKey, ideas);
      updateSavedBadge();
      return record;
    }

    record = {
      id: String(id),
      angle: ideaPayload.angle || '',
      format: ideaPayload.format || '',
      hook: ideaPayload.hook || '',
      caption: ideaPayload.caption || '',
      hashtags: Array.isArray(ideaPayload.hashtags) ? ideaPayload.hashtags.slice() : [],
      trendId: ideaPayload.trendId != null ? ideaPayload.trendId : null,
      title: ideaPayload.title || '',
      region: ideaPayload.region || '',
      category: ideaPayload.category || '',
      momentum: ideaPayload.momentum || '',
      why: ideaPayload.why || '',
      audience: Array.isArray(ideaPayload.audience) ? ideaPayload.audience.slice() : [],
      savedAt: new Date().toISOString()
    };

    ideas.unshift(record);
    writeList(storageKey, ideas);
    updateSavedBadge();
    return record;
  }

  function removeSavedIdea(ideaId) {
    var storageKey = keys().IDEAS;
    var ideas = readList(storageKey);
    var next = ideas.filter(function (item) {
      return String(item.id) !== String(ideaId);
    });
    var removed = next.length !== ideas.length;

    if (removed) {
      writeList(storageKey, next);
    }
    updateSavedBadge();
    return removed;
  }

  function getSavedPresets() {
    return readList(keys().PRESETS);
  }

  function presetSignature(preset) {
    return [
      preset.region || '',
      preset.category || '',
      preset.audience || '',
      preset.search || ''
    ].join('|').toLowerCase();
  }

  function savePreset(presetObj) {
    var storageKey = keys().PRESETS;
    var presets;
    var preset;
    var signature;
    var existingIndex;

    if (!presetObj) {
      return null;
    }

    preset = {
      id: presetObj.id ? String(presetObj.id) : 'preset-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7),
      region: presetObj.region || '',
      category: presetObj.category || '',
      audience: presetObj.audience || '',
      search: presetObj.search || '',
      label: presetObj.label || '',
      savedAt: new Date().toISOString()
    };

    presets = readList(storageKey);
    signature = presetSignature(preset);
    existingIndex = -1;
    presets.forEach(function (item, index) {
      if (existingIndex === -1 && presetSignature(item) === signature) {
        existingIndex = index;
      }
    });

    if (existingIndex !== -1) {
      preset.id = presets[existingIndex].id;
      presets.splice(existingIndex, 1);
    }

    presets.unshift(preset);
    writeList(storageKey, presets);
    updateSavedBadge();
    return preset;
  }

  function deletePreset(presetId) {
    var storageKey = keys().PRESETS;
    var presets = readList(storageKey);
    var next = presets.filter(function (item) {
      return String(item.id) !== String(presetId);
    });
    var removed = next.length !== presets.length;

    if (removed) {
      writeList(storageKey, next);
    }
    updateSavedBadge();
    return removed;
  }

  function updateSavedBadge() {
    var badge = document.getElementById('savedCountBadge');
    if (!badge) {
      return;
    }
    badge.textContent = String(getSavedIdeas().length);
  }

  function formatIdeaText(idea) {
    var parts = [];
    var tags;

    if (!idea) {
      return '';
    }
    if (idea.hook) {
      parts.push(idea.hook);
    }
    if (idea.caption) {
      parts.push(idea.caption);
    }
    tags = Array.isArray(idea.hashtags) ? idea.hashtags.filter(Boolean) : [];
    if (tags.length) {
      parts.push(tags.join(' '));
    }
    return parts.join('\n\n');
  }

  function copyWithFallback(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () {
        return copyWithTextarea(text);
      });
    }
    return copyWithTextarea(text);
  }

  function copyWithTextarea(text) {
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      var ok = false;

      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '0';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.focus();
      area.select();

      try {
        ok = document.execCommand('copy');
      } catch (err) {
        ok = false;
      }

      document.body.removeChild(area);
      if (ok) {
        resolve();
      } else {
        reject(new Error('copy failed'));
      }
    });
  }

  function copyIdeaText(ideaObj) {
    var text = formatIdeaText(ideaObj);

    if (!text) {
      showToast('Nothing to copy', 'error');
      return Promise.reject(new Error('empty idea'));
    }

    return copyWithFallback(text).then(function () {
      showToast('Copied to clipboard', 'success');
      return text;
    }).catch(function (err) {
      showToast('Could not copy that idea', 'error');
      throw err;
    });
  }

  function showToast(message, type) {
    if (!document.body) {
      return;
    }

    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }

    toastEl.className = 'toast';
    if (type === 'success' || type === 'error') {
      toastEl.classList.add(type);
    }
    toastEl.textContent = message;

    window.requestAnimationFrame(function () {
      toastEl.classList.add('show');
    });

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      if (toastEl) {
        toastEl.classList.remove('show');
      }
    }, 2800);
  }

  function payloadFrom(idea, trendMeta) {
    var meta = trendMeta || {};
    var id = idea && idea.id != null ? idea.id : (meta.ideaId != null ? meta.ideaId : '');

    return {
      id: String(id),
      angle: (idea && idea.angle) || '',
      format: (idea && idea.format) || '',
      hook: (idea && idea.hook) || '',
      caption: (idea && idea.caption) || '',
      hashtags: idea && Array.isArray(idea.hashtags) ? idea.hashtags.slice() : [],
      trendId: meta.trendId != null ? meta.trendId : (meta.id != null ? meta.id : null),
      title: meta.title || '',
      region: meta.region || '',
      category: meta.category || '',
      momentum: meta.momentum || '',
      why: meta.why || '',
      audience: Array.isArray(meta.audience) ? meta.audience.slice() : []
    };
  }

  function rememberIdea(payload) {
    if (payload && payload.id) {
      ideaCache[payload.id] = payload;
    }
  }

  function lookupIdea(node) {
    var holder = node && node.closest ? node.closest('[data-idea-id]') : null;
    var id = holder ? holder.getAttribute('data-idea-id') : '';
    return id && ideaCache[id] ? ideaCache[id] : null;
  }

  function setSaveButtonState(button, saved) {
    button.classList.toggle('is-saved', saved);
    button.setAttribute('aria-pressed', saved ? 'true' : 'false');
    button.textContent = saved ? 'Saved' : 'Save';
  }

  function syncSaveButtons(ideaId) {
    var saved = isIdeaSaved(ideaId);
    var buttons = document.querySelectorAll('.save-btn[data-idea-id]');
    var i;

    for (i = 0; i < buttons.length; i += 1) {
      if (buttons[i].getAttribute('data-idea-id') === String(ideaId)) {
        setSaveButtonState(buttons[i], saved);
      }
    }
  }

  function markCopied(button) {
    button.classList.add('is-copied');
    button.textContent = 'Copied';
    window.setTimeout(function () {
      button.classList.remove('is-copied');
      button.textContent = 'Copy idea';
    }, 1600);
  }

  function renderIdeaBlock(idea, trendMeta) {
    var payload = payloadFrom(idea || {}, trendMeta || {});
    var saved = isIdeaSaved(payload.id);
    var tags = payload.hashtags.map(function (tag) {
      return '<span>' + escapeHtml(tag) + '</span>';
    }).join('');

    rememberIdea(payload);

    return (
      '<div class="idea" data-idea-id="' + escapeHtml(payload.id) + '">' +
        '<div class="idea-head">' +
          '<span class="angle">' + escapeHtml(payload.angle) + '</span>' +
          '<span class="format">' + escapeHtml(payload.format) + '</span>' +
        '</div>' +
        '<p class="hook">' + escapeHtml(payload.hook) + '</p>' +
        '<p class="caption">' + escapeHtml(payload.caption) + '</p>' +
        '<div class="hashtags">' + tags + '</div>' +
        '<div class="idea-actions">' +
          '<button type="button" class="copy-btn" data-idea-id="' + escapeHtml(payload.id) + '">Copy idea</button>' +
          '<button type="button" class="save-btn' + (saved ? ' is-saved' : '') + '" data-idea-id="' + escapeHtml(payload.id) + '" aria-pressed="' + (saved ? 'true' : 'false') + '">' +
            (saved ? 'Saved' : 'Save') +
          '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function onIdeaAction(event) {
    var copyBtn = event.target.closest ? event.target.closest('.copy-btn') : null;
    var saveBtn = event.target.closest ? event.target.closest('.save-btn') : null;
    var idea;

    if (copyBtn) {
      idea = lookupIdea(copyBtn);
      if (!idea) {
        return;
      }
      copyIdeaText(idea).then(function () {
        markCopied(copyBtn);
      }).catch(function () {
        return null;
      });
      return;
    }

    if (!saveBtn) {
      return;
    }

    idea = lookupIdea(saveBtn);
    if (!idea) {
      return;
    }

    if (isIdeaSaved(idea.id)) {
      removeSavedIdea(idea.id);
      syncSaveButtons(idea.id);
      showToast('Removed from saved ideas', 'success');
      return;
    }

    saveIdea(idea);
    syncSaveButtons(idea.id);
    showToast('Saved to your vault', 'success');
  }

  function wireIdeaActions() {
    if (actionsWired) {
      return;
    }
    actionsWired = true;
    document.addEventListener('click', onIdeaAction);
  }

  function setNavOpen(open) {
    var toggle = document.getElementById('navToggle');
    var links = document.getElementById('navLinks');

    if (!toggle || !links) {
      return;
    }

    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    links.classList.toggle('is-open', open);
  }

  function wireNav() {
    var toggle = document.getElementById('navToggle');
    var links = document.getElementById('navLinks');

    if (navWired || !toggle || !links) {
      return;
    }
    navWired = true;

    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      setNavOpen(!open);
    });

    links.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('a')) {
        setNavOpen(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        setNavOpen(false);
      }
    });

    document.addEventListener('click', function (event) {
      if (!event.target.closest || !event.target.closest('.navbar')) {
        setNavOpen(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 840) {
        setNavOpen(false);
      }
    });
  }

  function init() {
    wireNav();
    wireIdeaActions();
    updateSavedBadge();
  }

  window.TrendCommon = {
    populateSelect: populateSelect,
    getSavedIdeas: getSavedIdeas,
    saveIdea: saveIdea,
    removeSavedIdea: removeSavedIdea,
    isIdeaSaved: isIdeaSaved,
    getSavedPresets: getSavedPresets,
    savePreset: savePreset,
    deletePreset: deletePreset,
    updateSavedBadge: updateSavedBadge,
    copyIdeaText: copyIdeaText,
    showToast: showToast,
    renderIdeaBlock: renderIdeaBlock,
    closeNav: function () {
      setNavOpen(false);
    },
    init: init
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
