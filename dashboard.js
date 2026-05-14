/* ═══════════════════════════════════════════════
   Portfolio Dashboard JS
   ═══════════════════════════════════════════════ */

let DATA = getPortfolioData();

/* ─── Sidebar Navigation ─────────────────────── */
document.querySelectorAll('.nav-item[data-panel]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const panel = btn.dataset.panel;
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    document.getElementById(`panel-${panel}`).classList.add('active');
    document.getElementById('topbar-title').textContent = btn.textContent.trim();
    renderPanel(panel);
  });
});

// Mobile sidebar
document.getElementById('sidebar-toggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

function renderPanel(name) {
  if (name === 'profile')        renderProfile();
  if (name === 'about')          renderAbout();
  if (name === 'skills')         renderSkills();
  if (name === 'projects')       renderProjects();
  if (name === 'certifications') renderCerts();
  if (name === 'journey')        renderJourney();
  if (name === 'contact')        renderContact();
}

// Initial render
renderPanel('profile');

/* ─── Save & Reset ───────────────────────────── */
document.getElementById('save-btn').addEventListener('click', () => {
  collectCurrentPanel();
  savePortfolioData(DATA);
  toast('✅', 'All changes saved!');
});

document.getElementById('reset-btn').addEventListener('click', () => {
  if (confirm('Reset ALL portfolio data to defaults? This cannot be undone.')) {
    DATA = resetPortfolioData();
    renderPanel(getActivePanel());
    toast('↩️', 'Reset to defaults');
  }
});

function getActivePanel() {
  const active = document.querySelector('.nav-item.active');
  return active ? active.dataset.panel : 'profile';
}

function collectCurrentPanel() {
  const p = getActivePanel();
  if (p === 'profile')        collectProfile();
  if (p === 'about')          collectAbout();
  if (p === 'contact')        collectContact();
  // skills/projects/certs/journey are saved inline via modals
}

/* ═══════════════════════════════════════════════
   PROFILE
   ═══════════════════════════════════════════════ */
function renderProfile() {
  document.getElementById('profile-name').value = DATA.profile.name || '';
  document.getElementById('profile-bio').value  = DATA.profile.bio  || '';

  // Avatar preview
  const previewImg = document.getElementById('avatar-preview-img');
  if (DATA.profile.avatar) {
    previewImg.src = DATA.profile.avatar;
  } else {
    previewImg.src = 'avatar.png';
  }

  // Taglines
  renderTaglines();
}

function collectProfile() {
  DATA.profile.name = document.getElementById('profile-name').value.trim();
  DATA.profile.bio  = document.getElementById('profile-bio').value.trim();
}

// Avatar upload
document.getElementById('avatar-file-input').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { toast('⚠️', 'File too large (max 5MB)'); return; }
  const reader = new FileReader();
  reader.onload = (ev) => {
    DATA.profile.avatar = ev.target.result;
    document.getElementById('avatar-preview-img').src = ev.target.result;
    savePortfolioData(DATA);
    toast('📷', 'Profile photo updated!');
  };
  reader.readAsDataURL(file);
});

document.getElementById('remove-avatar-btn').addEventListener('click', () => {
  DATA.profile.avatar = null;
  document.getElementById('avatar-preview-img').src = 'avatar.png';
  savePortfolioData(DATA);
  toast('🗑️', 'Photo removed');
});

// Taglines
function renderTaglines() {
  const list = document.getElementById('taglines-list');
  list.innerHTML = DATA.profile.taglines.map((t, i) => `
    <div class="list-item" data-idx="${i}">
      <div class="list-item-body">
        <input type="text" value="${esc(t)}" data-tagline-idx="${i}"
          style="background:var(--db-bg);border:1px solid var(--db-border);border-radius:8px;padding:8px 12px;width:100%;color:var(--db-text);font-family:inherit;font-size:14px;"/>
      </div>
      <div class="list-item-actions">
        <button class="btn btn-danger btn-sm btn-icon" onclick="removeTagline(${i})">🗑</button>
      </div>
    </div>`).join('');
  list.querySelectorAll('[data-tagline-idx]').forEach(inp => {
    inp.addEventListener('input', (e) => {
      DATA.profile.taglines[+e.target.dataset.taglineIdx] = e.target.value;
    });
  });
}

document.getElementById('add-tagline-btn').addEventListener('click', () => {
  DATA.profile.taglines.push('New Tagline');
  renderTaglines();
});

window.removeTagline = function(i) {
  DATA.profile.taglines.splice(i, 1);
  renderTaglines();
};

/* ═══════════════════════════════════════════════
   ABOUT
   ═══════════════════════════════════════════════ */
function renderAbout() {
  renderParas();
  renderCards();
}

function collectAbout() {
  DATA.about.paragraphs = [...document.querySelectorAll('.para-item textarea')]
    .map(el => el.value.trim()).filter(Boolean);
}

function renderParas() {
  const list = document.getElementById('para-list');
  list.innerHTML = DATA.about.paragraphs.map((p, i) => `
    <div class="para-item">
      <textarea data-para-idx="${i}" rows="3">${stripTags(p)}</textarea>
      <button class="btn btn-danger btn-sm btn-icon" onclick="removePara(${i})" style="margin-top:4px;">🗑</button>
    </div>`).join('');
  list.querySelectorAll('[data-para-idx]').forEach(ta => {
    ta.addEventListener('input', (e) => {
      DATA.about.paragraphs[+e.target.dataset.paraIdx] = e.target.value;
    });
  });
}

document.getElementById('add-para-btn').addEventListener('click', () => {
  DATA.about.paragraphs.push('New paragraph...');
  renderParas();
});

window.removePara = function(i) {
  DATA.about.paragraphs.splice(i, 1);
  renderParas();
};

function renderCards() {
  const list = document.getElementById('cards-list');
  list.innerHTML = DATA.about.cards.map((c, i) => `
    <div class="list-item">
      <div class="list-item-icon">${c.icon}</div>
      <div class="list-item-body">
        <div class="list-item-title">${esc(c.title)}</div>
        <div class="list-item-sub">${esc(c.value)}</div>
      </div>
      <div class="list-item-actions">
        <button class="btn btn-ghost btn-sm" onclick="editCard(${i})">✏️</button>
        <button class="btn btn-danger btn-sm btn-icon" onclick="removeCard(${i})">🗑</button>
      </div>
    </div>`).join('');
}

document.getElementById('add-card-btn').addEventListener('click', () => {
  DATA.about.cards.push({ icon: '⭐', title: 'New Card', value: 'Value' });
  editCard(DATA.about.cards.length - 1);
});

window.editCard = function(i) {
  const c = DATA.about.cards[i];
  document.getElementById('card-modal-idx').value = i;
  document.getElementById('card-icon').value  = c.icon;
  document.getElementById('card-title').value = c.title;
  document.getElementById('card-value').value = c.value;
  openModal('card-modal');
};

document.getElementById('card-modal-save').addEventListener('click', () => {
  const i = +document.getElementById('card-modal-idx').value;
  DATA.about.cards[i] = {
    icon:  document.getElementById('card-icon').value.trim()  || '⭐',
    title: document.getElementById('card-title').value.trim() || 'Card',
    value: document.getElementById('card-value').value.trim() || ''
  };
  renderCards();
  closeModal('card-modal');
  toast('✅', 'Card saved');
});

window.removeCard = function(i) {
  DATA.about.cards.splice(i, 1);
  renderCards();
};

/* ═══════════════════════════════════════════════
   SKILLS
   ═══════════════════════════════════════════════ */
function renderSkills() {
  const container = document.getElementById('skills-groups');
  container.innerHTML = DATA.skills.map((group, gi) => `
    <div class="db-card" id="skill-group-${gi}">
      <div class="db-card-header">
        <div style="display:flex;align-items:center;gap:8px;flex:1;">
          <input type="text" value="${esc(group.category)}" data-group-idx="${gi}"
            class="group-cat-input"
            style="background:transparent;border:none;outline:none;font-size:15px;font-weight:700;color:var(--db-text);font-family:inherit;flex:1;"/>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-ghost btn-sm" onclick="openAddSkill(${gi})">+ Add Skill</button>
          <button class="btn btn-danger btn-sm btn-icon" onclick="removeSkillGroup(${gi})">🗑</button>
        </div>
      </div>
      ${group.items.map((item, ii) => `
        <div class="list-item">
          <div class="list-item-body">
            <div class="list-item-title">${esc(item.name)}</div>
            <div style="margin-top:6px;display:flex;align-items:center;gap:8px;">
              <div style="flex:1;height:5px;background:rgba(255,255,255,0.08);border-radius:4px;overflow:hidden;">
                <div style="width:${item.level}%;height:100%;background:linear-gradient(135deg,#0071e3,#5ac8fa);border-radius:4px;"></div>
              </div>
              <span style="font-size:12px;color:var(--db-accent);font-weight:700;">${item.level}%</span>
            </div>
          </div>
          <div class="list-item-actions">
            <button class="btn btn-ghost btn-sm" onclick="openEditSkill(${gi},${ii})">✏️</button>
            <button class="btn btn-danger btn-sm btn-icon" onclick="removeSkillItem(${gi},${ii})">🗑</button>
          </div>
        </div>`).join('')}
    </div>`).join('');

  // bind category name changes
  container.querySelectorAll('.group-cat-input').forEach(inp => {
    inp.addEventListener('input', (e) => {
      DATA.skills[+e.target.dataset.groupIdx].category = e.target.value;
    });
  });
}

document.getElementById('add-skill-group-btn').addEventListener('click', () => {
  DATA.skills.push({ category: '🆕 New Category', items: [] });
  renderSkills();
});

window.removeSkillGroup = function(gi) {
  DATA.skills.splice(gi, 1);
  renderSkills();
};

window.openAddSkill = function(gi) {
  document.getElementById('skill-modal-title').textContent = 'Add Skill';
  document.getElementById('skill-modal-group-idx').value = gi;
  document.getElementById('skill-modal-item-idx').value  = -1;
  document.getElementById('skill-name-input').value      = '';
  document.getElementById('skill-level-input').value     = 70;
  document.getElementById('skill-level-display').textContent = '70%';
  openModal('skill-modal');
};

window.openEditSkill = function(gi, ii) {
  const item = DATA.skills[gi].items[ii];
  document.getElementById('skill-modal-title').textContent = 'Edit Skill';
  document.getElementById('skill-modal-group-idx').value   = gi;
  document.getElementById('skill-modal-item-idx').value    = ii;
  document.getElementById('skill-name-input').value        = item.name;
  document.getElementById('skill-level-input').value       = item.level;
  document.getElementById('skill-level-display').textContent = item.level + '%';
  openModal('skill-modal');
};

document.getElementById('skill-level-input').addEventListener('input', (e) => {
  document.getElementById('skill-level-display').textContent = e.target.value + '%';
});

document.getElementById('skill-modal-save').addEventListener('click', () => {
  const gi   = +document.getElementById('skill-modal-group-idx').value;
  const ii   = +document.getElementById('skill-modal-item-idx').value;
  const name = document.getElementById('skill-name-input').value.trim();
  const lvl  = +document.getElementById('skill-level-input').value;
  if (!name) { toast('⚠️', 'Skill name required'); return; }
  if (ii === -1) DATA.skills[gi].items.push({ name, level: lvl });
  else           DATA.skills[gi].items[ii] = { name, level: lvl };
  savePortfolioData(DATA);
  renderSkills();
  closeModal('skill-modal');
  toast('✅', 'Skill saved');
});

window.removeSkillItem = function(gi, ii) {
  DATA.skills[gi].items.splice(ii, 1);
  renderSkills();
};

/* ═══════════════════════════════════════════════
   PROJECTS
   ═══════════════════════════════════════════════ */
function renderProjects() {
  const list = document.getElementById('projects-list');
  list.innerHTML = DATA.projects.map((p, i) => `
    <div class="list-item">
      <div class="list-item-icon">${p.icon || '📁'}</div>
      <div class="list-item-body">
        <div class="list-item-title">${esc(p.title)}</div>
        <div style="display:flex;gap:8px;margin-top:4px;flex-wrap:wrap;">
          <span class="status-badge ${p.status}">${p.status === 'live' ? 'Live' : 'Coming Soon'}</span>
          ${p.tags.map(t => `<span style="font-size:11px;color:var(--db-muted);">${esc(t)}</span>`).join(' · ')}
        </div>
      </div>
      <div class="list-item-actions">
        <button class="btn btn-ghost btn-sm" onclick="editProject(${i})">✏️ Edit</button>
        <button class="btn btn-danger btn-sm btn-icon" onclick="removeProject(${i})">🗑</button>
      </div>
    </div>`).join('');
}

document.getElementById('add-project-btn').addEventListener('click', () => {
  openProjectModal(-1, { icon:'📁', title:'', description:'', tags:[], github:'', status:'coming-soon' });
});

window.editProject = function(i) {
  openProjectModal(i, DATA.projects[i]);
};

let _projTags = [];
function openProjectModal(idx, proj) {
  document.getElementById('project-modal-title').textContent = idx === -1 ? 'Add Project' : 'Edit Project';
  document.getElementById('project-modal-idx').value   = idx;
  document.getElementById('proj-icon').value    = proj.icon    || '';
  document.getElementById('proj-title').value   = proj.title   || '';
  document.getElementById('proj-desc').value    = proj.description || '';
  document.getElementById('proj-github').value  = proj.github  || '';
  document.getElementById('proj-status').value  = proj.status  || 'coming-soon';
  _projTags = [...(proj.tags || [])];
  renderTagChips();
  openModal('project-modal');
}

function renderTagChips() {
  const wrap = document.getElementById('proj-tags-wrap');
  wrap.querySelectorAll('.tag-chip').forEach(c => c.remove());
  _projTags.forEach((tag, i) => {
    const chip = document.createElement('span');
    chip.className = 'tag-chip';
    chip.innerHTML = `${esc(tag)}<button type="button" onclick="removeTag(${i})">×</button>`;
    wrap.insertBefore(chip, document.getElementById('proj-tags-input'));
  });
}

window.removeTag = function(i) { _projTags.splice(i, 1); renderTagChips(); };

document.getElementById('proj-tags-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault();
    const val = e.target.value.trim().replace(/,$/, '');
    if (val && !_projTags.includes(val)) { _projTags.push(val); renderTagChips(); }
    e.target.value = '';
  }
});

document.getElementById('project-modal-save').addEventListener('click', () => {
  const idx = +document.getElementById('project-modal-idx').value;
  const proj = {
    icon:        document.getElementById('proj-icon').value.trim()  || '📁',
    title:       document.getElementById('proj-title').value.trim(),
    description: document.getElementById('proj-desc').value.trim(),
    tags:        _projTags,
    github:      document.getElementById('proj-github').value.trim(),
    status:      document.getElementById('proj-status').value
  };
  if (!proj.title) { toast('⚠️', 'Title required'); return; }
  if (idx === -1) DATA.projects.push(proj);
  else            DATA.projects[idx] = proj;
  savePortfolioData(DATA);
  renderProjects();
  closeModal('project-modal');
  toast('✅', 'Project saved');
});

window.removeProject = function(i) {
  if (confirm('Remove this project?')) {
    DATA.projects.splice(i, 1);
    savePortfolioData(DATA);
    renderProjects();
    toast('🗑️', 'Project removed');
  }
};

/* ═══════════════════════════════════════════════
   CERTIFICATIONS
   ═══════════════════════════════════════════════ */
function renderCerts() {
  const list = document.getElementById('cert-list');
  list.innerHTML = DATA.certifications.map((c, i) => `
    <div class="list-item">
      <div class="list-item-icon">${c.icon}</div>
      <div class="list-item-body">
        <div class="list-item-title">${esc(c.title)}</div>
        <div style="display:flex;gap:8px;margin-top:4px;align-items:center;">
          <span class="status-badge ${c.status}">${c.status === 'active' ? 'In Progress' : 'Planned'}</span>
          <span class="list-item-sub">${esc(c.description)}</span>
        </div>
      </div>
      <div class="list-item-actions">
        <button class="btn btn-ghost btn-sm" onclick="editCert(${i})">✏️</button>
        <button class="btn btn-danger btn-sm btn-icon" onclick="removeCert(${i})">🗑</button>
      </div>
    </div>`).join('');
}

document.getElementById('add-cert-btn').addEventListener('click', () => {
  const idx = DATA.certifications.length;
  DATA.certifications.push({ icon: '📜', title: '', description: '', status: 'planned' });
  editCert(idx);
});

window.editCert = function(i) {
  const c = DATA.certifications[i];
  document.getElementById('cert-modal-title').textContent = 'Edit Certification';
  document.getElementById('cert-modal-idx').value    = i;
  document.getElementById('cert-icon').value    = c.icon;
  document.getElementById('cert-title').value   = c.title;
  document.getElementById('cert-desc').value    = c.description;
  document.getElementById('cert-status').value  = c.status;
  openModal('cert-modal');
};

document.getElementById('cert-modal-save').addEventListener('click', () => {
  const i = +document.getElementById('cert-modal-idx').value;
  DATA.certifications[i] = {
    icon:        document.getElementById('cert-icon').value.trim()  || '📜',
    title:       document.getElementById('cert-title').value.trim(),
    description: document.getElementById('cert-desc').value.trim(),
    status:      document.getElementById('cert-status').value
  };
  if (!DATA.certifications[i].title) { toast('⚠️', 'Title required'); return; }
  savePortfolioData(DATA);
  renderCerts();
  closeModal('cert-modal');
  toast('✅', 'Certification saved');
});

window.removeCert = function(i) {
  DATA.certifications.splice(i, 1);
  savePortfolioData(DATA);
  renderCerts();
  toast('🗑️', 'Removed');
};

/* ═══════════════════════════════════════════════
   JOURNEY
   ═══════════════════════════════════════════════ */
function renderJourney() {
  const list = document.getElementById('journey-list');
  list.innerHTML = DATA.journey.map((j, i) => `
    <div class="list-item">
      <div class="list-item-icon" style="font-weight:900;font-size:18px;width:36px;height:36px;background:linear-gradient(135deg,#0071e3,#5ac8fa);border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:13px;">${j.number}</div>
      <div class="list-item-body">
        <div class="list-item-title">${esc(j.title)}</div>
        <div style="display:flex;gap:6px;margin-top:4px;">
          <span class="phase-badge">${esc(j.phase)}</span>
          ${j.active ? '<span class="status-badge active">Current</span>' : ''}
        </div>
      </div>
      <div class="list-item-actions">
        <button class="btn btn-ghost btn-sm" onclick="editJourney(${i})">✏️</button>
        <button class="btn btn-danger btn-sm btn-icon" onclick="removeJourney(${i})">🗑</button>
      </div>
    </div>`).join('');
}

document.getElementById('add-journey-btn').addEventListener('click', () => {
  const idx = DATA.journey.length;
  DATA.journey.push({ phase:'Goal', number: String(idx+1).padStart(2,'0'), title:'', description:'', active:false });
  editJourney(idx);
});

window.editJourney = function(i) {
  const j = DATA.journey[i];
  document.getElementById('journey-modal-title').textContent = 'Edit Milestone';
  document.getElementById('journey-modal-idx').value  = i;
  document.getElementById('journey-phase').value      = j.phase;
  document.getElementById('journey-number').value     = j.number;
  document.getElementById('journey-title').value      = j.title;
  document.getElementById('journey-desc').value       = j.description;
  document.getElementById('journey-active').value     = String(j.active);
  openModal('journey-modal');
};

document.getElementById('journey-modal-save').addEventListener('click', () => {
  const i = +document.getElementById('journey-modal-idx').value;
  DATA.journey[i] = {
    phase:       document.getElementById('journey-phase').value.trim(),
    number:      document.getElementById('journey-number').value.trim(),
    title:       document.getElementById('journey-title').value.trim(),
    description: document.getElementById('journey-desc').value.trim(),
    active:      document.getElementById('journey-active').value === 'true'
  };
  if (!DATA.journey[i].title) { toast('⚠️', 'Title required'); return; }
  savePortfolioData(DATA);
  renderJourney();
  closeModal('journey-modal');
  toast('✅', 'Milestone saved');
});

window.removeJourney = function(i) {
  DATA.journey.splice(i, 1);
  savePortfolioData(DATA);
  renderJourney();
  toast('🗑️', 'Removed');
};

/* ═══════════════════════════════════════════════
   CONTACT
   ═══════════════════════════════════════════════ */
function renderContact() {
  document.getElementById('contact-github').value   = DATA.contact.github   || '';
  document.getElementById('contact-linkedin').value = DATA.contact.linkedin || '';
  document.getElementById('contact-email').value    = DATA.contact.email    || '';
}

function collectContact() {
  DATA.contact.github   = document.getElementById('contact-github').value.trim();
  DATA.contact.linkedin = document.getElementById('contact-linkedin').value.trim();
  DATA.contact.email    = document.getElementById('contact-email').value.trim();
}

/* ═══════════════════════════════════════════════
   MODAL HELPERS
   ═══════════════════════════════════════════════ */
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

document.querySelectorAll('[data-close]').forEach(btn => {
  btn.addEventListener('click', () => closeModal(btn.dataset.close));
});

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

/* ─── Toast ──────────────────────────────────── */
let toastTimer;
function toast(icon, msg) {
  clearTimeout(toastTimer);
  document.getElementById('toast-icon').textContent = icon;
  document.getElementById('toast-msg').textContent  = msg;
  document.getElementById('toast').classList.add('show');
  toastTimer = setTimeout(() => document.getElementById('toast').classList.remove('show'), 2800);
}

/* ─── Helpers ────────────────────────────────── */
function esc(str) {
  return String(str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function stripTags(str) {
  return String(str || '').replace(/<[^>]*>/g, '');
}
