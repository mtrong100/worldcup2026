// ── App State ──────────────────────────────────────────────────────────────
const STATE = {
  theme: localStorage.getItem('wc2026-theme') || 'system',
  lang: localStorage.getItem('wc2026-lang') || 'vi',
  activeNav: 'schedule',
  scheduleFilter: { round: 'all', group: 'all', venue: 'all' },
  activeGroup: 'A',
};

// ── Theme ──────────────────────────────────────────────────────────────────
function applyTheme(theme) {
  STATE.theme = theme;
  localStorage.setItem('wc2026-theme', theme);
  const root = document.documentElement;
  if (theme === 'dark') root.setAttribute('data-theme', 'dark');
  else if (theme === 'light') root.setAttribute('data-theme', 'light');
  else {
    root.removeAttribute('data-theme');
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    root.setAttribute('data-theme', mq.matches ? 'dark' : 'light');
  }
  document.querySelectorAll('[data-theme-btn]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.themeBtn === theme);
  });
}

// ── Navigation ─────────────────────────────────────────────────────────────
function navigate(section) {
  STATE.activeNav = section;
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  document.querySelectorAll(`[data-nav="${section}"]`).forEach(el => el.classList.add('active'));
  document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
  const pg = document.getElementById(`page-${section}`);
  if (pg) pg.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Save
  localStorage.setItem('wc2026-nav', section);
}

// ── Schedule Page ──────────────────────────────────────────────────────────
function getFilteredMatches() {
  const { round, group, venue } = STATE.scheduleFilter;
  return WC2026.matches.filter(m => {
    const roundMatch = round === 'all' || 
      (round === 'group' && typeof m.round === 'number') ||
      m.round === round;
    const groupMatch = group === 'all' || m.group === group;
    const venueMatch = venue === 'all' || m.venue === venue;
    return roundMatch && groupMatch && venueMatch;
  });
}

function formatDate(dateStr, lang) {
  const d = new Date(dateStr + 'T00:00:00');
  const opts = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
  return d.toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US', opts);
}

function groupMatchesByDate(matches) {
  const grouped = {};
  for (const m of matches) {
    if (!grouped[m.date]) grouped[m.date] = [];
    grouped[m.date].push(m);
  }
  return grouped;
}

function getRoundLabel(round) {
  return i18n.t(`rounds.${round}`) || round;
}

function renderTeamCard(teamId, score, side) {
  const team = getTeamById(teamId);
  if (!team) {
    return `<div class="match-team match-team--${side}">
      <div class="team-flag team-flag--placeholder"></div>
      <span class="team-name">${teamId}</span>
      ${score !== null ? `<span class="match-score">${score}</span>` : ''}
    </div>`;
  }
  return `<div class="match-team match-team--${side}">
    <div class="team-flag">${team.flag}</div>
    <span class="team-name">${team.name}</span>
    ${score !== null ? `<span class="match-score">${score}</span>` : ''}
  </div>`;
}

function renderMatchCard(match) {
  const venue = getVenueById(match.venue);
  const statusClass = match.status === 'live' ? 'status--live' : match.status === 'finished' ? 'status--finished' : 'status--scheduled';
  const statusLabel = i18n.t(`match.${match.status}`);
  const roundLabel = getRoundLabel(match.round);
  const groupLabel = match.group ? `${i18n.t('match.group')} ${match.group} · ` : '';

  const isScored = match.homeScore !== null;

  return `<div class="match-card" data-match-id="${match.id}">
    <div class="match-card__header">
      <span class="match-meta">${groupLabel}${roundLabel}</span>
      <span class="match-status ${statusClass}">${statusLabel}</span>
    </div>
    <div class="match-card__body">
      <div class="match-teams">
        ${renderTeamCard(match.home, match.homeScore, 'home')}
        <div class="match-center">
          ${isScored 
            ? `<div class="score-display"><span>${match.homeScore}</span><span class="score-sep">–</span><span>${match.awayScore}</span></div>`
            : `<div class="match-time"><span class="material-symbols-rounded">schedule</span>${match.time}</div>`
          }
        </div>
        ${renderTeamCard(match.away, match.awayScore, 'away')}
      </div>
    </div>
    <div class="match-card__footer">
      <span class="material-symbols-rounded">stadium</span>
      <span>${venue ? venue.stadium + ', ' + venue.city : match.venue}</span>
    </div>
  </div>`;
}

function renderSchedule() {
  const container = document.getElementById('schedule-list');
  if (!container) return;

  // Show skeleton first
  container.innerHTML = renderSkeletonList(6);

  setTimeout(() => {
    const matches = getFilteredMatches();
    if (!matches.length) {
      container.innerHTML = `<div class="empty-state">
        <span class="material-symbols-rounded">sports_soccer</span>
        <p>${i18n.t('match.noMatches')}</p>
      </div>`;
      return;
    }

    const byDate = groupMatchesByDate(matches);
    let html = '';
    for (const [date, dayMatches] of Object.entries(byDate).sort()) {
      html += `<div class="date-group">
        <div class="date-label">
          <span class="material-symbols-rounded">calendar_today</span>
          ${formatDate(date, i18n.lang)}
        </div>
        <div class="matches-grid">
          ${dayMatches.map(renderMatchCard).join('')}
        </div>
      </div>`;
    }
    container.innerHTML = html;
  }, 400);
}

// ── Groups Page ────────────────────────────────────────────────────────────
function renderGroupTabs() {
  const tabs = document.getElementById('group-tabs');
  if (!tabs) return;
  tabs.innerHTML = WC2026.groups.map(g => `
    <button class="group-tab ${g.id === STATE.activeGroup ? 'active' : ''}" data-group="${g.id}">
      ${g.name[i18n.lang]}
    </button>`).join('');
  tabs.querySelectorAll('.group-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      STATE.activeGroup = btn.dataset.group;
      renderGroupTabs();
      renderGroupContent();
    });
  });
}

function renderGroupContent() {
  const container = document.getElementById('group-content');
  if (!container) return;
  container.innerHTML = renderSkeletonGroup();

  setTimeout(() => {
    const group = WC2026.groups.find(g => g.id === STATE.activeGroup);
    const standings = getGroupStandings(STATE.activeGroup);
    const groupMatches = WC2026.matches.filter(m => m.group === STATE.activeGroup);

    const html = `
      <div class="group-view">
        <div class="standings-table-wrap">
          <table class="standings-table">
            <thead>
              <tr>
                <th>#</th>
                <th>${i18n.t('standings.team')}</th>
                <th title="${i18n.t('standings.mp')}">${i18n.t('standings.mp')}</th>
                <th title="${i18n.t('standings.w')}">${i18n.t('standings.w')}</th>
                <th title="${i18n.t('standings.d')}">${i18n.t('standings.d')}</th>
                <th title="${i18n.t('standings.l')}">${i18n.t('standings.l')}</th>
                <th title="${i18n.t('standings.gf')}">${i18n.t('standings.gf')}</th>
                <th title="${i18n.t('standings.ga')}">${i18n.t('standings.ga')}</th>
                <th title="${i18n.t('standings.gd')}">${i18n.t('standings.gd')}</th>
                <th title="${i18n.t('standings.pts')}">${i18n.t('standings.pts')}</th>
              </tr>
            </thead>
            <tbody>
              ${standings.map((t, i) => `
                <tr class="${i < 2 ? 'qualify-direct' : i < 4 ? '' : ''}">
                  <td class="pos-cell">${i + 1}</td>
                  <td class="team-cell">
                    <span class="flag-sm">${t.flag}</span>
                    <span>${t.name}</span>
                  </td>
                  <td>${t.MP}</td>
                  <td>${t.W}</td>
                  <td>${t.D}</td>
                  <td>${t.L}</td>
                  <td>${t.GF}</td>
                  <td>${t.GA}</td>
                  <td>${t.GD >= 0 ? '+' + t.GD : t.GD}</td>
                  <td class="pts-cell"><strong>${t.Pts}</strong></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="group-matches">
          ${groupMatches.map(renderMatchCard).join('')}
        </div>
      </div>`;
    container.innerHTML = html;
  }, 300);
}

// ── Teams Page ─────────────────────────────────────────────────────────────
function renderTeams() {
  const container = document.getElementById('teams-grid');
  if (!container) return;
  container.innerHTML = renderSkeletonGrid(12);

  setTimeout(() => {
    const confColors = {
      UEFA: '#1a73e8', CONMEBOL: '#0d9c52', CONCACAF: '#e8710a',
      AFC: '#d32f2f', CAF: '#f9a825', OFC: '#6a1b9a'
    };

    let html = '';
    for (const group of WC2026.groups) {
      for (const team of group.teams) {
        const color = confColors[team.confederation] || '#666';
        html += `<div class="team-card">
          <div class="team-card__flag">${team.flag}</div>
          <div class="team-card__info">
            <div class="team-card__name">${team.name}</div>
            <div class="team-card__code">${team.code}</div>
            <div class="team-card__meta">
              <span class="conf-badge" style="--conf-color:${color}">${team.confederation}</span>
              <span class="group-badge">${i18n.t('standings.team')} ${i18n.t('teams.group')} ${group.id}</span>
            </div>
          </div>
        </div>`;
      }
    }
    container.innerHTML = html;
  }, 400);
}

// ── Venues Page ────────────────────────────────────────────────────────────
function renderVenues() {
  const container = document.getElementById('venues-grid');
  if (!container) return;
  container.innerHTML = renderSkeletonGrid(8);

  const countryFlags = { USA: '🇺🇸', CAN: '🇨🇦', MEX: '🇲🇽' };
  const countryNames = { USA: 'United States', CAN: 'Canada', MEX: 'Mexico' };

  setTimeout(() => {
    container.innerHTML = WC2026.venues.map(v => `
      <div class="venue-card">
        <div class="venue-card__flag">${countryFlags[v.country]}</div>
        <div class="venue-card__info">
          <div class="venue-card__stadium">${v.stadium}</div>
          <div class="venue-card__city">${v.city}</div>
          <div class="venue-card__meta">
            <span><span class="material-symbols-rounded">flag</span>${countryNames[v.country]}</span>
            <span><span class="material-symbols-rounded">people</span>${v.capacity.toLocaleString()}</span>
          </div>
        </div>
      </div>`).join('');
  }, 350);
}

// ── Skeletons ──────────────────────────────────────────────────────────────
function renderSkeletonList(n) {
  return Array(n).fill(0).map(() => `
    <div class="skeleton-card">
      <div class="skeleton skeleton--text short"></div>
      <div class="skeleton-match">
        <div class="skeleton skeleton--circle"></div>
        <div class="skeleton skeleton--text med"></div>
        <div class="skeleton skeleton--text short"></div>
        <div class="skeleton skeleton--text med"></div>
        <div class="skeleton skeleton--circle"></div>
      </div>
      <div class="skeleton skeleton--text long"></div>
    </div>`).join('');
}

function renderSkeletonGrid(n) {
  return Array(n).fill(0).map(() => `
    <div class="skeleton-card">
      <div class="skeleton skeleton--circle lg"></div>
      <div class="skeleton skeleton--text med"></div>
      <div class="skeleton skeleton--text short"></div>
    </div>`).join('');
}

function renderSkeletonGroup() {
  return `<div class="skeleton-card">
    <div class="skeleton skeleton--text full"></div>
    <div class="skeleton skeleton--text full"></div>
    <div class="skeleton skeleton--text full"></div>
    <div class="skeleton skeleton--text full"></div>
  </div>`;
}

// ── Filters ────────────────────────────────────────────────────────────────
function renderFilters() {
  const roundFilter = document.getElementById('round-filter');
  const groupFilter = document.getElementById('group-filter');
  if (!roundFilter || !groupFilter) return;

  const rounds = ['all', 'group', 'r32', 'r16', 'qf', 'sf', 'final'];
  roundFilter.innerHTML = rounds.map(r => `
    <button class="filter-chip ${STATE.scheduleFilter.round === r ? 'active' : ''}" data-round="${r}">
      ${i18n.t(`tabs.${r}`)}
    </button>`).join('');

  roundFilter.querySelectorAll('.filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      STATE.scheduleFilter.round = btn.dataset.round;
      roundFilter.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSchedule();
    });
  });

  groupFilter.innerHTML = `<option value="all">${i18n.t('filter.allGroups')}</option>` +
    WC2026.groups.map(g => `<option value="${g.id}" ${STATE.scheduleFilter.group === g.id ? 'selected' : ''}>${g.name[i18n.lang]}</option>`).join('');

  groupFilter.addEventListener('change', () => {
    STATE.scheduleFilter.group = groupFilter.value;
    renderSchedule();
  });
}

// ── Hero Stats ─────────────────────────────────────────────────────────────
function renderHero() {
  const el = document.getElementById('hero-section');
  if (!el) return;
  el.innerHTML = `
    <div class="hero-bg">
      <div class="hero-content">
        <div class="hero-eyebrow">
          <span class="material-symbols-rounded">public</span>
          FIFA
        </div>
        <h1 class="hero-title">
          <span>${i18n.t('hero.title')}</span>
          <span class="hero-year">${i18n.t('hero.year')}</span>
        </h1>
        <p class="hero-hosts">${i18n.t('hero.subtitle')}</p>
        <p class="hero-dates">
          <span class="material-symbols-rounded">calendar_month</span>
          ${i18n.t('hero.dates')}
        </p>
        <div class="hero-stats">
          <div class="hero-stat">
            <span class="stat-value">48</span>
            <span class="stat-label">${i18n.t('hero.teams')}</span>
          </div>
          <div class="hero-stat">
            <span class="stat-value">104</span>
            <span class="stat-label">${i18n.t('hero.matches')}</span>
          </div>
          <div class="hero-stat">
            <span class="stat-value">16</span>
            <span class="stat-label">${i18n.t('hero.venues')}</span>
          </div>
        </div>
      </div>
      <div class="hero-ball" aria-hidden="true">
        <span class="material-symbols-rounded">sports_soccer</span>
      </div>
    </div>`;
}

// ── Update UI text ─────────────────────────────────────────────────────────
function updateAllText() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = i18n.t(key);
  });
  renderHero();
  renderFilters();
  if (STATE.activeNav === 'schedule') renderSchedule();
  if (STATE.activeNav === 'groups') { renderGroupTabs(); renderGroupContent(); }
  if (STATE.activeNav === 'teams') renderTeams();
  if (STATE.activeNav === 'venues') renderVenues();
}

// ── Init ───────────────────────────────────────────────────────────────────
function init() {
  // Theme
  applyTheme(STATE.theme);
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (STATE.theme === 'system') applyTheme('system');
  });

  // Theme buttons
  document.querySelectorAll('[data-theme-btn]').forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeBtn));
  });

  // Nav
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.nav));
  });

  // Lang toggle
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
      i18n.setLang(btn.dataset.lang);
      document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === i18n.lang));
      updateAllText();
    });
    btn.classList.toggle('active', btn.dataset.lang === i18n.lang);
  });

  document.addEventListener('langchange', updateAllText);

  // Initial nav
  const savedNav = localStorage.getItem('wc2026-nav') || 'schedule';
  navigate(savedNav);

  // Render pages
  renderHero();
  renderFilters();
  renderSchedule();
  renderGroupTabs();
  renderGroupContent();
  renderTeams();
  renderVenues();
}

document.addEventListener('DOMContentLoaded', init);
