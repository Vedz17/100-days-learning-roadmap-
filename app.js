(() => {
  'use strict';

  const STORAGE_KEY = 'roadmap_tracker_v1';
  const CUSTOM_EXTRA_PHASE_ID = 'custom-extra';

  // Ephemeral UI state (filters, search, open note drawers)
  const uiState = {
    filter: 'all', // 'all' | 'pending' | 'completed' | 'revision' | 'custom'
    search: '',
    openNotes: {} // { topicId: true }
  };

  /**
   * Build a fresh default persistent state object.
   */
  function createDefaultState() {
    return {
      activeTrack: 'systemDesign',
      theme: 'dark',
      completed: {
        systemDesign: {},
        pythonAi: {}
      },
      notes: {
        systemDesign: {},
        pythonAi: {}
      },
      customTopics: {
        systemDesign: [],
        pythonAi: []
      },
      expandedPhases: {
        systemDesign: { 'sd-p1': true },
        pythonAi: { 'py-p1': true }
      }
    };
  }

  /**
   * Load and normalize state from localStorage.
   */
  function loadState() {
    const defaults = createDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch {
      return defaults;
    }
  }

  /**
   * Ensure any loaded or restored state object has all required keys.
   */
  function normalizeState(raw) {
    const defaults = createDefaultState();
    if (!raw || typeof raw !== 'object') return defaults;

    return {
      activeTrack: raw.activeTrack === 'pythonAi' ? 'pythonAi' : 'systemDesign',
      theme: raw.theme === 'light' ? 'light' : 'dark',
      completed: {
        systemDesign: isPlainObject(raw.completed?.systemDesign) ? { ...raw.completed.systemDesign } : {},
        pythonAi: isPlainObject(raw.completed?.pythonAi) ? { ...raw.completed.pythonAi } : {}
      },
      notes: {
        systemDesign: isPlainObject(raw.notes?.systemDesign) ? { ...raw.notes.systemDesign } : {},
        pythonAi: isPlainObject(raw.notes?.pythonAi) ? { ...raw.notes.pythonAi } : {}
      },
      customTopics: {
        systemDesign: Array.isArray(raw.customTopics?.systemDesign) ? raw.customTopics.systemDesign : [],
        pythonAi: Array.isArray(raw.customTopics?.pythonAi) ? raw.customTopics.pythonAi : []
      },
      expandedPhases: {
        systemDesign: isPlainObject(raw.expandedPhases?.systemDesign)
          ? { ...raw.expandedPhases.systemDesign }
          : { 'sd-p1': true },
        pythonAi: isPlainObject(raw.expandedPhases?.pythonAi)
          ? { ...raw.expandedPhases.pythonAi }
          : { 'py-p1': true }
      }
    };
  }

  function isPlainObject(val) {
    return val !== null && typeof val === 'object' && !Array.isArray(val);
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      showToast('Could not save to localStorage (storage quota may be full).', 'error');
    }
  }

  // =========================================================================
  // DOM References
  // =========================================================================
  const els = {
    trackSubtitle: document.getElementById('trackSubtitle'),
    tabSystemDesign: document.getElementById('tabSystemDesign'),
    tabPythonAi: document.getElementById('tabPythonAi'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    openAddModalHeaderBtn: document.getElementById('openAddModalHeaderBtn'),

    dashboardTrackLabel: document.getElementById('dashboardTrackLabel'),
    overallPercent: document.getElementById('overallPercent'),
    overallProgressBarWrap: document.getElementById('overallProgressBarWrap'),
    overallProgressFill: document.getElementById('overallProgressFill'),
    statCompletedTotal: document.getElementById('statCompletedTotal'),
    statStreak: document.getElementById('statStreak'),
    statPhaseProgress: document.getElementById('statPhaseProgress'),
    statCustomCount: document.getElementById('statCustomCount'),

    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    filterPills: document.querySelectorAll('.filter-pill'),
    expandAllBtn: document.getElementById('expandAllBtn'),
    collapseAllBtn: document.getElementById('collapseAllBtn'),

    phasesContainer: document.getElementById('phasesContainer'),

    copyBackupBtn: document.getElementById('copyBackupBtn'),
    openRestoreBtn: document.getElementById('openRestoreBtn'),
    exportJsonBtn: document.getElementById('exportJsonBtn'),
    exportCsvBtn: document.getElementById('exportCsvBtn'),
    openResetBtn: document.getElementById('openResetBtn'),

    // Modals
    customTopicModal: document.getElementById('customTopicModal'),
    customModalTitle: document.getElementById('customModalTitle'),
    customTopicForm: document.getElementById('customTopicForm'),
    customEditId: document.getElementById('customEditId'),
    customTitleInput: document.getElementById('customTitleInput'),
    customTrackSelect: document.getElementById('customTrackSelect'),
    customPhaseSelect: document.getElementById('customPhaseSelect'),
    customSourceInput: document.getElementById('customSourceInput'),
    customTaskInput: document.getElementById('customTaskInput'),
    customNotesInput: document.getElementById('customNotesInput'),
    customCompletedCheck: document.getElementById('customCompletedCheck'),
    customSubmitBtn: document.getElementById('customSubmitBtn'),

    restoreModal: document.getElementById('restoreModal'),
    restoreForm: document.getElementById('restoreForm'),
    restoreCodeInput: document.getElementById('restoreCodeInput'),
    restoreError: document.getElementById('restoreError'),

    resetModal: document.getElementById('resetModal'),
    confirmResetBtn: document.getElementById('confirmResetBtn'),

    beginnerBanner: document.getElementById('beginnerBanner'),
    openBeginnerModalBtn: document.getElementById('openBeginnerModalBtn'),
    beginnerModal: document.getElementById('beginnerModal'),
    addBeginnerStepsBtn: document.getElementById('addBeginnerStepsBtn'),

    toastContainer: document.getElementById('toastContainer')
  };

  // =========================================================================
  // Data Helpers (Dynamic Totals — Never Hardcoded)
  // =========================================================================
  function getPhasesForTrack(trackId) {
    const track = ROADMAP_DATA[trackId];
    const phases = track.phases.map((phase) => ({
      id: phase.id,
      title: phase.title,
      subtitle: phase.subtitle,
      resourceUrl: phase.resourceUrl || null,
      resourceLabel: phase.resourceLabel || null,
      topics: phase.topics.map((t) => ({ ...t, isCustom: false }))
    }));

    const customs = state.customTopics[trackId] || [];
    const extraCustoms = [];

    customs.forEach((ct) => {
      const targetPhase = phases.find((p) => p.id === ct.phaseId);
      const customObj = { ...ct, isCustom: true };
      if (targetPhase) {
        targetPhase.topics.push(customObj);
      } else {
        extraCustoms.push(customObj);
      }
    });

    if (extraCustoms.length > 0) {
      phases.push({
        id: CUSTOM_EXTRA_PHASE_ID,
        title: 'Custom / Extra Practice',
        subtitle: 'User-added topics and daily study logs outside default phases',
        topics: extraCustoms
      });
    }

    return phases;
  }

  function getAllTopicsForTrack(trackId) {
    return getPhasesForTrack(trackId).flatMap((p) => p.topics);
  }

  function computeTrackStats(trackId) {
    const phases = getPhasesForTrack(trackId);
    const allTopics = phases.flatMap((p) => p.topics);
    const completedMap = state.completed[trackId] || {};

    const totalCount = allTopics.length;
    const completedCount = allTopics.filter((t) => Boolean(completedMap[t.id])).length;
    const percentage = totalCount === 0 ? 0 : (completedCount / totalCount) * 100;

    // Current streak: consecutive completed topics ending at the latest completed topic
    let currentStreak = 0;
    let lastCompletedIndex = -1;
    for (let i = allTopics.length - 1; i >= 0; i--) {
      if (completedMap[allTopics[i].id]) {
        lastCompletedIndex = i;
        break;
      }
    }
    if (lastCompletedIndex !== -1) {
      for (let i = lastCompletedIndex; i >= 0; i--) {
        if (completedMap[allTopics[i].id]) {
          currentStreak++;
        } else {
          break;
        }
      }
    }

    // Phase progress: phases with > 0 topics that are 100% completed
    const activePhases = phases.filter((p) => p.topics.length > 0);
    const completedPhases = activePhases.filter((p) =>
      p.topics.every((t) => Boolean(completedMap[t.id]))
    ).length;

    const customCount = (state.customTopics[trackId] || []).length;

    return {
      phases,
      totalCount,
      completedCount,
      percentage,
      currentStreak,
      completedPhases,
      totalPhases: activePhases.length,
      customCount
    };
  }

  // =========================================================================
  // Theme & Track Switching
  // =========================================================================
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
  }

  function switchTrack(trackId) {
    if (state.activeTrack === trackId) return;
    state.activeTrack = trackId;
    saveState();
    renderAll();
  }

  // =========================================================================
  // Rendering
  // =========================================================================
  function renderAll() {
    const trackId = state.activeTrack;
    const trackMeta = ROADMAP_DATA[trackId];

    // Update active pill tab
    const isSD = trackId === 'systemDesign';
    els.tabSystemDesign.classList.toggle('active', isSD);
    els.tabSystemDesign.setAttribute('aria-selected', String(isSD));
    els.tabPythonAi.classList.toggle('active', !isSD);
    els.tabPythonAi.setAttribute('aria-selected', String(!isSD));

    if (els.beginnerBanner) {
      els.beginnerBanner.classList.toggle('hidden', isSD);
    }

    els.trackSubtitle.textContent = trackMeta.subtitle;

    const stats = computeTrackStats(trackId);
    renderDashboard(trackMeta, stats);
    renderPhases(trackId, stats.phases);
  }

  function renderDashboard(trackMeta, stats) {
    els.dashboardTrackLabel.textContent = `${trackMeta.label} Progress`;
    const pctText = `${stats.percentage.toFixed(1)}%`;
    els.overallPercent.textContent = pctText;
    els.overallProgressFill.style.width = `${Math.min(100, stats.percentage)}%`;
    els.overallProgressBarWrap.setAttribute('aria-valuenow', stats.percentage.toFixed(1));

    els.statCompletedTotal.textContent = `${stats.completedCount} / ${stats.totalCount}`;
    els.statStreak.textContent = `${stats.currentStreak} ${stats.currentStreak === 1 ? 'day' : 'days'}`;
    els.statPhaseProgress.textContent = `${stats.completedPhases} / ${stats.totalPhases} phases`;
    els.statCustomCount.textContent = String(stats.customCount);
  }

  function matchesFilterAndSearch(topic, trackId) {
    const isCompleted = Boolean(state.completed[trackId]?.[topic.id]);
    const noteText = (state.notes[trackId]?.[topic.id] || '').toLowerCase();

    if (uiState.filter === 'pending' && isCompleted) return false;
    if (uiState.filter === 'completed' && !isCompleted) return false;
    if (uiState.filter === 'revision' && !topic.isRevision) return false;
    if (uiState.filter === 'custom' && !topic.isCustom) return false;

    const q = uiState.search.trim().toLowerCase();
    if (!q) return true;

    const haystack = [
      topic.title,
      topic.task || '',
      topic.source || '',
      topic.week || '',
      `day ${topic.day || ''}`,
      noteText
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  }

  function renderPhases(trackId, phases) {
    els.phasesContainer.innerHTML = '';

    const completedMap = state.completed[trackId] || {};
    const expandedMap = state.expandedPhases[trackId] || {};
    const isFiltering = uiState.filter !== 'all' || uiState.search.trim() !== '';
    let renderedAnyTopic = false;

    phases.forEach((phase) => {
      const visibleTopics = phase.topics.filter((t) => matchesFilterAndSearch(t, trackId));

      // Hide empty phases when a search/filter is active
      if (isFiltering && visibleTopics.length === 0) {
        return;
      }

      if (visibleTopics.length > 0) {
        renderedAnyTopic = true;
      }

      const phaseTotal = phase.topics.length;
      const phaseDone = phase.topics.filter((t) => Boolean(completedMap[t.id])).length;
      const phasePct = phaseTotal === 0 ? 0 : (phaseDone / phaseTotal) * 100;
      const isExpanded = isFiltering ? true : Boolean(expandedMap[phase.id]);

      const phaseCard = document.createElement('section');
      phaseCard.className = `phase-card${isExpanded ? ' expanded' : ''}`;
      phaseCard.dataset.phaseId = phase.id;

      const courseLinkHtml = phase.resourceUrl
        ? `<a href="${escapeHtml(phase.resourceUrl)}" target="_blank" rel="noopener noreferrer" class="phase-course-link">${escapeHtml(phase.resourceLabel || 'Course Link ↗')}</a>`
        : '';

      // Phase Header
      const headerBtn = document.createElement('button');
      headerBtn.type = 'button';
      headerBtn.className = 'phase-header';
      headerBtn.setAttribute('aria-expanded', String(isExpanded));
      headerBtn.innerHTML = `
        <div class="phase-header-left">
          <svg class="phase-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
          <div class="phase-titles">
            <div class="phase-title-row">
              <h3 class="phase-title">${escapeHtml(phase.title)}</h3>
              ${courseLinkHtml}
            </div>
            <p class="phase-subtitle">${escapeHtml(phase.subtitle)}</p>
          </div>
        </div>
        <div class="phase-header-right">
          <div class="phase-mini-progress">
            <span class="phase-count">${phaseDone} / ${phaseTotal}</span>
            <div class="phase-mini-track">
              <div class="phase-mini-fill" style="width: ${phasePct}%"></div>
            </div>
          </div>
        </div>
      `;

      const courseLinkEl = headerBtn.querySelector('.phase-course-link');
      if (courseLinkEl) {
        courseLinkEl.addEventListener('click', (e) => {
          e.stopPropagation();
        });
      }

      headerBtn.addEventListener('click', () => {
        const nextExpanded = !phaseCard.classList.contains('expanded');
        phaseCard.classList.toggle('expanded', nextExpanded);
        headerBtn.setAttribute('aria-expanded', String(nextExpanded));
        if (!state.expandedPhases[trackId]) state.expandedPhases[trackId] = {};
        state.expandedPhases[trackId][phase.id] = nextExpanded;
        saveState();
      });

      // Phase Body
      const bodyDiv = document.createElement('div');
      bodyDiv.className = 'phase-body';

      visibleTopics.forEach((topic) => {
        bodyDiv.appendChild(createTopicCard(trackId, topic));
      });

      // Add Custom Topic button inside each phase card
      const footerBar = document.createElement('div');
      footerBar.className = 'phase-footer-bar';
      const addInPhaseBtn = document.createElement('button');
      addInPhaseBtn.type = 'button';
      addInPhaseBtn.className = 'btn btn-ghost btn-sm';
      addInPhaseBtn.textContent = '+ Add Custom Topic to Phase';
      addInPhaseBtn.addEventListener('click', () => {
        openCustomModal({ trackId, phaseId: phase.id });
      });
      footerBar.appendChild(addInPhaseBtn);
      bodyDiv.appendChild(footerBar);

      phaseCard.appendChild(headerBtn);
      phaseCard.appendChild(bodyDiv);
      els.phasesContainer.appendChild(phaseCard);
    });

    if (!renderedAnyTopic) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = `
        <h3>No matching topics found</h3>
        <p>Try clearing your search query or switching the status filter back to <strong>All</strong>.</p>
      `;
      els.phasesContainer.appendChild(empty);
    }
  }

  function getSourceBadgeClass(topic) {
    if (topic.isCustom) return 'badge-source custom';
    if (topic.isRevision) return 'badge-source revision';
    const src = (topic.source || '').toLowerCase();
    if (src.includes('ai') || src.includes('kaggle') || src.includes('andrew')) {
      return 'badge-source ai';
    }
    return 'badge-source';
  }

  function createTopicCard(trackId, topic) {
    const isCompleted = Boolean(state.completed[trackId]?.[topic.id]);
    const noteText = state.notes[trackId]?.[topic.id] || '';
    const isNotesOpen = Boolean(uiState.openNotes[topic.id]);

    const card = document.createElement('article');
    card.className = `topic-card${isCompleted ? ' completed' : ''}${topic.isRevision ? ' is-revision' : ''}`;
    card.dataset.topicId = topic.id;

    const mainRow = document.createElement('div');
    mainRow.className = 'topic-main-row';

    // Checkbox
    const checkWrap = document.createElement('label');
    checkWrap.className = 'topic-check-wrap';
    checkWrap.setAttribute('aria-label', `Mark "${topic.title}" as completed`);
    checkWrap.innerHTML = `
      <input type="checkbox" class="topic-checkbox" ${isCompleted ? 'checked' : ''} />
      <span class="topic-check-visual">
        <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </span>
    `;
    const checkbox = checkWrap.querySelector('.topic-checkbox');
    checkbox.addEventListener('change', () => {
      if (!state.completed[trackId]) state.completed[trackId] = {};
      if (checkbox.checked) {
        state.completed[trackId][topic.id] = true;
      } else {
        delete state.completed[trackId][topic.id];
      }
      saveState();
      renderAll();
    });

    // Content
    const contentDiv = document.createElement('div');
    contentDiv.className = 'topic-content';

    const dayBadge = topic.day ? `<span class="badge badge-day">Day ${escapeHtml(String(topic.day))}</span>` : '';
    const weekBadge = topic.week ? `<span class="badge badge-week">${escapeHtml(topic.week)}</span>` : '';
    const sourceBadge = `<span class="badge ${getSourceBadgeClass(topic)}">${escapeHtml(topic.source || 'Custom')}</span>`;

    contentDiv.innerHTML = `
      <div class="topic-meta-row">
        ${dayBadge}
        ${weekBadge}
        ${sourceBadge}
      </div>
      <h4 class="topic-title">${escapeHtml(topic.title)}</h4>
      ${topic.task ? `<p class="topic-task">${escapeHtml(topic.task)}</p>` : ''}
    `;

    // Actions (Notes + Edit/Delete for custom)
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'topic-actions';

    const notesBtn = document.createElement('button');
    notesBtn.type = 'button';
    notesBtn.className = `topic-action-btn${noteText.trim() ? ' has-notes' : ''}`;
    notesBtn.textContent = noteText.trim() ? 'Notes •' : 'Notes';
    notesBtn.addEventListener('click', () => {
      uiState.openNotes[topic.id] = !uiState.openNotes[topic.id];
      notesPanel.classList.toggle('hidden', !uiState.openNotes[topic.id]);
      if (uiState.openNotes[topic.id]) {
        notesTextarea.focus();
      }
    });
    actionsDiv.appendChild(notesBtn);

    if (topic.isCustom) {
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'topic-action-btn';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => {
        openCustomModal({ trackId, editTopic: topic });
      });

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'topic-action-btn delete';
      deleteBtn.textContent = 'Delete';
      deleteBtn.addEventListener('click', () => {
        deleteCustomTopic(trackId, topic.id);
      });

      actionsDiv.appendChild(editBtn);
      actionsDiv.appendChild(deleteBtn);
    }

    mainRow.appendChild(checkWrap);
    mainRow.appendChild(contentDiv);
    mainRow.appendChild(actionsDiv);
    card.appendChild(mainRow);

    // Expandable Notes Panel
    const notesPanel = document.createElement('div');
    notesPanel.className = `topic-notes-panel${isNotesOpen ? '' : ' hidden'}`;

    const notesLabelRow = document.createElement('div');
    notesLabelRow.className = 'topic-notes-label';
    notesLabelRow.innerHTML = `
      <span>Notes &amp; What I Did</span>
      <span class="notes-saved-hint">Saved</span>
    `;
    const savedHint = notesLabelRow.querySelector('.notes-saved-hint');

    const notesTextarea = document.createElement('textarea');
    notesTextarea.className = 'topic-notes-textarea';
    notesTextarea.placeholder = 'Write key takeaways, diagram links, or what you practiced...';
    notesTextarea.value = noteText;

    let savedTimer = null;
    notesTextarea.addEventListener('input', () => {
      if (!state.notes[trackId]) state.notes[trackId] = {};
      const val = notesTextarea.value;
      if (val.trim()) {
        state.notes[trackId][topic.id] = val;
        notesBtn.classList.add('has-notes');
        notesBtn.textContent = 'Notes •';
      } else {
        delete state.notes[trackId][topic.id];
        notesBtn.classList.remove('has-notes');
        notesBtn.textContent = 'Notes';
      }
      saveState();

      savedHint.classList.add('visible');
      clearTimeout(savedTimer);
      savedTimer = setTimeout(() => savedHint.classList.remove('visible'), 1100);
    });

    notesPanel.appendChild(notesLabelRow);
    notesPanel.appendChild(notesTextarea);
    card.appendChild(notesPanel);

    return card;
  }

  // =========================================================================
  // Custom Topic Modal (Add / Edit / Delete)
  // =========================================================================
  function populatePhaseSelect(trackId, selectedPhaseId) {
    const phases = ROADMAP_DATA[trackId].phases;
    els.customPhaseSelect.innerHTML = '';

    phases.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.title;
      els.customPhaseSelect.appendChild(opt);
    });

    const extraOpt = document.createElement('option');
    extraOpt.value = CUSTOM_EXTRA_PHASE_ID;
    extraOpt.textContent = 'Custom / Extra Practice';
    els.customPhaseSelect.appendChild(extraOpt);

    if (selectedPhaseId) {
      els.customPhaseSelect.value = selectedPhaseId;
    }
  }

  function openCustomModal({ trackId = state.activeTrack, phaseId = null, editTopic = null } = {}) {
    els.customTrackSelect.value = trackId;
    populatePhaseSelect(trackId, editTopic ? editTopic.phaseId : phaseId || ROADMAP_DATA[trackId].phases[0].id);

    if (editTopic) {
      els.customModalTitle.textContent = 'Edit Custom Topic';
      els.customSubmitBtn.textContent = 'Update Topic';
      els.customEditId.value = editTopic.id;
      els.customTrackSelect.disabled = true;
      els.customTitleInput.value = editTopic.title;
      els.customSourceInput.value = editTopic.source || 'Custom';
      els.customTaskInput.value = editTopic.task || '';
      els.customNotesInput.value = state.notes[trackId]?.[editTopic.id] || '';
      els.customCompletedCheck.checked = Boolean(state.completed[trackId]?.[editTopic.id]);
    } else {
      els.customModalTitle.textContent = 'Add Custom Topic / Daily Log';
      els.customSubmitBtn.textContent = 'Add Topic';
      els.customEditId.value = '';
      els.customTrackSelect.disabled = false;
      els.customTitleInput.value = '';
      els.customSourceInput.value = 'Custom';
      els.customTaskInput.value = '';
      els.customNotesInput.value = '';
      els.customCompletedCheck.checked = false;
    }

    els.customTopicModal.classList.remove('hidden');
    els.customTitleInput.focus();
  }

  function deleteCustomTopic(trackId, topicId) {
    state.customTopics[trackId] = (state.customTopics[trackId] || []).filter((t) => t.id !== topicId);
    delete state.completed[trackId]?.[topicId];
    delete state.notes[trackId]?.[topicId];
    delete uiState.openNotes[topicId];
    saveState();
    renderAll();
    showToast('Custom topic deleted.', 'success');
  }

  els.customTrackSelect.addEventListener('change', () => {
    populatePhaseSelect(els.customTrackSelect.value);
  });

  els.customTopicForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = els.customTitleInput.value.trim();
    if (!title) return;

    const trackId = els.customTrackSelect.value;
    const phaseId = els.customPhaseSelect.value;
    const source = els.customSourceInput.value.trim() || 'Custom';
    const task = els.customTaskInput.value.trim();
    const notes = els.customNotesInput.value.trim();
    const markCompleted = els.customCompletedCheck.checked;
    const editId = els.customEditId.value;

    if (editId) {
      const list = state.customTopics[trackId] || [];
      const idx = list.findIndex((t) => t.id === editId);
      if (idx !== -1) {
        list[idx] = {
          ...list[idx],
          phaseId,
          title,
          source,
          task
        };
      }
      if (markCompleted) {
        state.completed[trackId][editId] = true;
      } else {
        delete state.completed[trackId][editId];
      }
      if (notes) {
        state.notes[trackId][editId] = notes;
      } else {
        delete state.notes[trackId][editId];
      }
      showToast('Custom topic updated!', 'success');
    } else {
      const newId = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const existingTopics = getAllTopicsForTrack(trackId);
      const nextDay = existingTopics.length + 1;

      state.customTopics[trackId].push({
        id: newId,
        day: nextDay,
        week: 'Custom',
        phaseId,
        title,
        task,
        source,
        isRevision: false
      });

      if (markCompleted) {
        state.completed[trackId][newId] = true;
      }
      if (notes) {
        state.notes[trackId][newId] = notes;
      }
      // Auto-expand the target phase so the new card is immediately visible
      if (!state.expandedPhases[trackId]) state.expandedPhases[trackId] = {};
      state.expandedPhases[trackId][phaseId] = true;

      showToast('Custom topic added!', 'success');
    }

    saveState();
    closeModal('customTopicModal');
    renderAll();
  });

  // =========================================================================
  // Backup, Restore, Export & Reset
  // =========================================================================
  function encodeBackupCode(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function decodeBackupCode(code) {
    const binary = atob(code.trim());
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  els.copyBackupBtn.addEventListener('click', async () => {
    try {
      const code = encodeBackupCode(state);
      await copyToClipboard(code);
      showToast('Backup code copied to clipboard!', 'success');
    } catch {
      showToast('Failed to copy backup code.', 'error');
    }
  });

  els.openRestoreBtn.addEventListener('click', () => {
    els.restoreCodeInput.value = '';
    els.restoreError.classList.add('hidden');
    els.restoreModal.classList.remove('hidden');
    els.restoreCodeInput.focus();
  });

  els.restoreForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const rawCode = els.restoreCodeInput.value.trim();
    try {
      const decoded = decodeBackupCode(rawCode);
      if (!decoded || typeof decoded !== 'object' || !decoded.completed) {
        throw new Error('Invalid backup structure');
      }
      state = normalizeState(decoded);
      saveState();
      applyTheme();
      closeModal('restoreModal');
      renderAll();
      showToast('Progress restored successfully!', 'success');
    } catch {
      els.restoreError.textContent = 'Invalid backup code. Please check that you pasted the full base64 string.';
      els.restoreError.classList.remove('hidden');
    }
  });

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  els.exportJsonBtn.addEventListener('click', () => {
    const dateStr = new Date().toISOString().slice(0, 10);
    downloadFile(`roadmap-backup-${dateStr}.json`, JSON.stringify(state, null, 2), 'application/json');
    showToast('JSON backup downloaded.', 'success');
  });

  function csvEscape(val) {
    const str = String(val ?? '');
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  els.exportCsvBtn.addEventListener('click', () => {
    const rows = [
      ['Track', 'Phase', 'Day', 'Week', 'Source', 'Title', 'Task', 'Completed', 'IsCustom', 'Notes']
    ];

    ['systemDesign', 'pythonAi'].forEach((trackId) => {
      const trackLabel = ROADMAP_DATA[trackId].label;
      const phases = getPhasesForTrack(trackId);
      phases.forEach((phase) => {
        phase.topics.forEach((topic) => {
          const isCompleted = Boolean(state.completed[trackId]?.[topic.id]);
          const note = state.notes[trackId]?.[topic.id] || '';
          rows.push([
            trackLabel,
            phase.title,
            topic.day || '',
            topic.week || '',
            topic.source || '',
            topic.title,
            topic.task || '',
            isCompleted ? 'Yes' : 'No',
            topic.isCustom ? 'Yes' : 'No',
            note
          ]);
        });
      });
    });

    const csvContent = rows.map((r) => r.map(csvEscape).join(',')).join('\n');
    const dateStr = new Date().toISOString().slice(0, 10);
    downloadFile(`roadmap-export-${dateStr}.csv`, csvContent, 'text/csv;charset=utf-8;');
    showToast('CSV exported.', 'success');
  });

  els.openResetBtn.addEventListener('click', () => {
    els.resetModal.classList.remove('hidden');
  });

  els.confirmResetBtn.addEventListener('click', () => {
    const currentTheme = state.theme;
    state = createDefaultState();
    state.theme = currentTheme;
    uiState.openNotes = {};
    saveState();
    closeModal('resetModal');
    renderAll();
    showToast('All progress has been reset.', 'success');
  });

  // =========================================================================
  // Modal & Utility Helpers
  // =========================================================================
  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('hidden');
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.add('hidden');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach((m) => m.classList.add('hidden'));
    }
  });

  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // =========================================================================
  // Event Listeners (Tabs, Theme, Search, Filters, Bulk Expand/Collapse)
  // =========================================================================
  els.tabSystemDesign.addEventListener('click', () => switchTrack('systemDesign'));
  els.tabPythonAi.addEventListener('click', () => switchTrack('pythonAi'));

  els.themeToggleBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    saveState();
  });

  els.openAddModalHeaderBtn.addEventListener('click', () => {
    openCustomModal({ trackId: state.activeTrack });
  });

  const BEGINNER_PREREQ_STEPS = [
    {
      id: 'beginner-py-1',
      week: 'Pre-W1',
      title: 'Python Basics: Variables, Types, Conditionals & Loops',
      task: 'Practice if/elif/else, for/while loops, and basic input/output drills.',
      source: 'Beginner Python'
    },
    {
      id: 'beginner-py-2',
      week: 'Pre-W1',
      title: 'Python Functions, Scope & String Formatting (f-strings)',
      task: 'Write reusable functions with default args and clean prompt-template f-strings.',
      source: 'Beginner Python'
    },
    {
      id: 'beginner-py-3',
      week: 'Pre-W1',
      title: 'Core Data Structures: Lists, Tuples, Sets & Dictionaries',
      task: 'Master list/dict comprehensions and nested dictionary lookups for JSON payloads.',
      source: 'Beginner Python'
    },
    {
      id: 'beginner-py-4',
      week: 'Pre-W2',
      title: 'File I/O, JSON Parsing & Error Handling (try/except)',
      task: 'Read/write .txt and .json files with context managers and safe .get() extraction.',
      source: 'Beginner Python'
    },
    {
      id: 'beginner-py-5',
      week: 'Pre-W2',
      title: 'Virtual Environments (venv), pip & .env Secrets',
      task: 'Create an isolated venv, manage requirements.txt, and load API keys via python-dotenv.',
      source: 'Beginner Python'
    },
    {
      id: 'beginner-py-6',
      week: 'Pre-W2',
      title: 'LLM-Ready Python: REST APIs, Type Hints, Pydantic & Async Basics',
      task: 'Call an HTTP API with requests/httpx, validate responses with Pydantic, and test async/await.',
      source: 'Beginner Python'
    },
    {
      id: 'beginner-py-7',
      week: 'Pre-W3',
      title: 'CampusX LangChain (Part 1): Models, Prompts, Structured Output & Chains',
      task: 'Watch CampusX "Generative AI using LangChain" foundations and build runnable chains.',
      source: 'CampusX LangChain'
    },
    {
      id: 'beginner-py-8',
      week: 'Pre-W3',
      title: 'CampusX LangChain (Part 2): Document Loaders, Splitters & Embeddings',
      task: 'Load PDFs/text, split chunks with RecursiveCharacterTextSplitter, and generate embeddings.',
      source: 'CampusX LangChain'
    },
    {
      id: 'beginner-py-9',
      week: 'Pre-W3',
      title: 'CampusX LangChain (Part 3): Vector Stores (FAISS/Chroma), Retrievers & RAG',
      task: 'Build an end-to-end RAG chatbot from the CampusX LangChain playlist.',
      source: 'CampusX LangChain'
    },
    {
      id: 'beginner-py-10',
      week: 'Pre-W4',
      title: 'CampusX LangGraph (Part 1): StateGraph, Sequential & Conditional Workflows',
      task: 'Watch CampusX "Agentic AI using LangGraph" and build stateful graph flows.',
      source: 'CampusX LangGraph'
    },
    {
      id: 'beginner-py-11',
      week: 'Pre-W4',
      title: 'CampusX LangGraph (Part 2): Persistence, Memory, Tool Calling & HITL',
      task: 'Add checkpoint persistence, tool nodes, and human-in-the-loop interrupts.',
      source: 'CampusX LangGraph'
    },
    {
      id: 'beginner-py-12',
      week: 'Pre-W4',
      title: 'Beginner Capstone Project: PDF RAG Assistant or Multi-Step Agent',
      task: 'Combine LangChain RAG + Vector DB + LangGraph into a mini project and push to GitHub.',
      source: 'Beginner Project'
    }
  ];

  if (els.openBeginnerModalBtn) {
    els.openBeginnerModalBtn.addEventListener('click', () => {
      els.beginnerModal.classList.remove('hidden');
    });
  }

  if (els.addBeginnerStepsBtn) {
    els.addBeginnerStepsBtn.addEventListener('click', () => {
      const trackId = 'pythonAi';
      if (!state.customTopics[trackId]) state.customTopics[trackId] = [];
      const existingIds = new Set(state.customTopics[trackId].map((t) => t.id));

      let addedCount = 0;
      BEGINNER_PREREQ_STEPS.forEach((step, idx) => {
        if (!existingIds.has(step.id)) {
          state.customTopics[trackId].push({
            id: step.id,
            day: `B${idx + 1}`,
            week: step.week,
            phaseId: CUSTOM_EXTRA_PHASE_ID,
            title: step.title,
            task: step.task,
            source: step.source,
            isRevision: false
          });
          addedCount++;
        }
      });

      if (!state.expandedPhases[trackId]) state.expandedPhases[trackId] = {};
      state.expandedPhases[trackId][CUSTOM_EXTRA_PHASE_ID] = true;

      saveState();
      closeModal('beginnerModal');
      renderAll();

      if (addedCount > 0) {
        showToast(`Added ${addedCount} beginner steps to your tracker!`, 'success');
      } else {
        showToast('Beginner steps are already in your tracker.', 'info');
      }
    });
  }

  els.searchInput.addEventListener('input', () => {
    uiState.search = els.searchInput.value;
    els.clearSearchBtn.classList.toggle('hidden', !uiState.search);
    renderPhases(state.activeTrack, getPhasesForTrack(state.activeTrack));
  });

  els.clearSearchBtn.addEventListener('click', () => {
    uiState.search = '';
    els.searchInput.value = '';
    els.clearSearchBtn.classList.add('hidden');
    renderPhases(state.activeTrack, getPhasesForTrack(state.activeTrack));
    els.searchInput.focus();
  });

  els.filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      uiState.filter = pill.dataset.filter;
      els.filterPills.forEach((p) => p.classList.toggle('active', p === pill));
      renderPhases(state.activeTrack, getPhasesForTrack(state.activeTrack));
    });
  });

  els.expandAllBtn.addEventListener('click', () => {
    const trackId = state.activeTrack;
    const phases = getPhasesForTrack(trackId);
    if (!state.expandedPhases[trackId]) state.expandedPhases[trackId] = {};
    phases.forEach((p) => {
      state.expandedPhases[trackId][p.id] = true;
    });
    saveState();
    renderPhases(trackId, phases);
  });

  els.collapseAllBtn.addEventListener('click', () => {
    const trackId = state.activeTrack;
    const phases = getPhasesForTrack(trackId);
    state.expandedPhases[trackId] = {};
    saveState();
    renderPhases(trackId, phases);
  });

  // =========================================================================
  // Initialize App
  // =========================================================================
  applyTheme();
  renderAll();
})();
