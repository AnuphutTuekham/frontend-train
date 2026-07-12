const projects = [
  {
    title: 'Smart Inventory Platform',
    code: 'PRJ-2026-014',
    owner: 'Dr. Somchai Rakrian',
    department: 'Computer Science',
    status: 'In Progress',
    priority: 'High',
    progress: 65,
    nextReview: '2026-07-24',
    milestone: 'Prototype ready for review',
    summary: 'Warehouse workflows, API contracts, and offline sync are in active implementation.',
    icon: 'inventory_2',
    accent: 'pill-success'
  },
  {
    title: 'Academic Attendance Suite',
    code: 'PRJ-2026-018',
    owner: 'Ms. Areerat Wong',
    department: 'Information Systems',
    status: 'Review',
    priority: 'Medium',
    progress: 82,
    nextReview: '2026-07-18',
    milestone: 'Deploy beta to pilot classes',
    summary: 'Student check-in, audit logs, and reporting dashboards are under final review.',
    icon: 'fact_check',
    accent: 'pill-muted'
  },
  {
    title: 'Research Portal Revamp',
    code: 'PRJ-2026-021',
    owner: 'Faculty Dev Team',
    department: 'Digital Services',
    status: 'Planning',
    priority: 'Medium',
    progress: 28,
    nextReview: '2026-07-29',
    milestone: 'Design freeze and backlog sizing',
    summary: 'Information architecture, navigation rules, and content migration are being defined.',
    icon: 'design_services',
    accent: 'pill'
  }
];

const activityFeed = [
  {
    icon: 'schedule',
    title: 'Weekly review completed',
    detail: 'Smart Inventory passed its 65% milestone and moved to code freeze prep.'
  },
  {
    icon: 'groups',
    title: 'Team assignment updated',
    detail: 'Two new developers were assigned to the attendance suite integration track.'
  },
  {
    icon: 'auto_awesome',
    title: 'AI summary generated',
    detail: 'Weekly progress notes were summarized into a release-ready status report.'
  }
];

const state = {
  selectedProject: projects[0],
  currentView: 'overview'
};

const body = document.body;
const sidebar = document.querySelector('[data-sidebar]');
const overlay = document.querySelector('[data-sidebar-overlay]');
const sidebarToggle = document.querySelector('[data-sidebar-toggle]');
const navButtons = document.querySelectorAll('[data-view]');
const panels = document.querySelectorAll('[data-view-panel]');
const projectGrid = document.getElementById('projectGrid');
const activityList = document.getElementById('activityList');
const searchInput = document.getElementById('searchInput');
const projectTemplate = document.getElementById('projectCardTemplate');

const editFields = {
  title: document.getElementById('editTitle'),
  status: document.getElementById('editStatus'),
  owner: document.getElementById('editOwner'),
  progress: document.getElementById('editProgress'),
  progressLabel: document.getElementById('editProgressLabel'),
  summary: document.getElementById('editSummary'),
  reviewDate: document.getElementById('editReviewDate'),
  priority: document.getElementById('editPriority'),
  milestone: document.getElementById('editMilestone'),
  selectedTitle: document.getElementById('selectedProjectTitle'),
  selectedCode: document.getElementById('selectedProjectCode')
};

function renderProjectCards(list) {
  projectGrid.innerHTML = '';

  list.forEach((project, index) => {
    const node = projectTemplate.content.firstElementChild.cloneNode(true);
    const title = node.querySelector('h4');
    const code = node.querySelector('.project-code');
    const owner = node.querySelector('.project-owner');
    const summary = node.querySelector('.project-summary');
    const progress = node.querySelector('.project-progress');
    const review = node.querySelector('.project-review');
    const pill = node.querySelector('.pill');
    const icon = node.querySelector('.project-icon .material-symbols-outlined');
    const meter = node.querySelector('.meter span');
    const action = node.querySelector('.compact-btn');

    title.textContent = project.title;
    code.textContent = project.code;
    owner.textContent = `${project.owner} · ${project.department}`;
    summary.textContent = project.summary;
    progress.textContent = `${project.progress}%`;
    review.textContent = formatDate(project.nextReview);
    pill.textContent = project.status;
    pill.className = `pill ${project.accent}`;
    icon.textContent = project.icon;
    meter.style.width = `${project.progress}%`;

    action.textContent = index === 0 ? 'Review' : 'Select';
    action.addEventListener('click', () => {
      state.selectedProject = project;
      populateEditForm(project);
      setView('edit');
    });

    node.addEventListener('click', () => {
      state.selectedProject = project;
      populateEditForm(project);
    });

    projectGrid.appendChild(node);
  });
}

function renderActivityFeed() {
  activityList.innerHTML = '';

  activityFeed.forEach((item) => {
    const row = document.createElement('article');
    row.className = 'activity-item';
    row.innerHTML = `
      <div class="badge"><span class="material-symbols-outlined">${item.icon}</span></div>
      <div>
        <strong>${item.title}</strong>
        <p>${item.detail}</p>
      </div>
    `;
    activityList.appendChild(row);
  });
}

function populateEditForm(project) {
  editFields.selectedTitle.textContent = project.title;
  editFields.selectedCode.textContent = project.code;
  editFields.title.value = project.title;
  editFields.status.value = project.status;
  editFields.owner.value = project.owner;
  editFields.progress.value = project.progress;
  editFields.progressLabel.textContent = `${project.progress}%`;
  editFields.summary.value = project.summary;
  editFields.reviewDate.value = project.nextReview;
  editFields.priority.value = project.priority;
  editFields.milestone.value = project.milestone;
}

function setView(view) {
  state.currentView = view;
  panels.forEach((panel) => {
    panel.classList.toggle('is-active', panel.dataset.viewPanel === view);
  });

  navButtons.forEach((button) => {
    const matches = button.dataset.view === view && !button.dataset.focusPanel;
    button.classList.toggle('is-active', matches);
  });

  if (window.innerWidth < 901) {
    body.classList.remove('sidebar-open');
  }

  history.replaceState(null, '', `#${view}`);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

function filterProjects(query) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    renderProjectCards(projects);
    return;
  }

  const filtered = projects.filter((project) => {
    return [project.title, project.code, project.owner, project.department, project.status, project.milestone, project.summary]
      .join(' ')
      .toLowerCase()
      .includes(normalized);
  });

  renderProjectCards(filtered);
}

navButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const view = button.dataset.view;
    if (view) {
      setView(view);
    }

    const panel = button.dataset.focusPanel;
    if (panel) {
      const target = document.querySelector(`[data-panel="${panel}"]`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

sidebarToggle?.addEventListener('click', () => {
  body.classList.add('sidebar-open');
});

overlay?.addEventListener('click', () => {
  body.classList.remove('sidebar-open');
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    body.classList.remove('sidebar-open');
  }
});

searchInput.addEventListener('input', (event) => {
  filterProjects(event.target.value);
});

document.getElementById('createForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const newProject = {
    title: form.get('title')?.toString() || 'Untitled Project',
    code: form.get('code')?.toString() || 'PRJ-NEW',
    owner: form.get('owner')?.toString() || 'Project Owner',
    department: form.get('department')?.toString() || 'Department',
    status: form.get('status')?.toString() || 'Planning',
    priority: form.get('priority')?.toString() || 'Medium',
    progress: 10,
    nextReview: form.get('dueDate')?.toString() || new Date().toISOString().slice(0, 10),
    milestone: form.get('milestone')?.toString() || 'Initial planning',
    summary: form.get('description')?.toString() || 'A newly created project entry.',
    icon: 'rocket_launch',
    accent: 'pill'
  };

  projects.unshift(newProject);
  state.selectedProject = newProject;
  renderProjectCards(projects);
  populateEditForm(newProject);
  setView('overview');
  event.currentTarget.reset();
});

document.getElementById('editForm').addEventListener('submit', (event) => {
  event.preventDefault();

  state.selectedProject.title = editFields.title.value;
  state.selectedProject.status = editFields.status.value;
  state.selectedProject.owner = editFields.owner.value;
  state.selectedProject.progress = Number(editFields.progress.value);
  state.selectedProject.summary = editFields.summary.value;
  state.selectedProject.nextReview = editFields.reviewDate.value;
  state.selectedProject.priority = editFields.priority.value;
  state.selectedProject.milestone = editFields.milestone.value;

  editFields.progressLabel.textContent = `${state.selectedProject.progress}%`;
  renderProjectCards(projects);
  setView('overview');
});

editFields.progress.addEventListener('input', (event) => {
  editFields.progressLabel.textContent = `${event.target.value}%`;
});

if (location.hash) {
  const initialView = location.hash.replace('#', '');
  if (['overview', 'create', 'edit'].includes(initialView)) {
    state.currentView = initialView;
  }
}

renderProjectCards(projects);
renderActivityFeed();
populateEditForm(state.selectedProject);
setView(state.currentView);
