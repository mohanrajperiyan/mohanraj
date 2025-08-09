const state = {
  currentFolder: 'inbox',
  emails: {
    inbox: [],
    starred: [],
    sent: [],
    drafts: []
  }
};

const UI = {
  composeBtn: document.getElementById('composeBtn'),
  sendBtn: document.getElementById('sendBtn'),
  backBtn: document.getElementById('backBtn'),
  folderList: document.getElementById('folderList'),
  emailListEl: document.getElementById('emailList'),
  searchInput: document.getElementById('searchEmails'),
  composeTo: document.getElementById('composeTo'),
  composeSubject: document.getElementById('composeSubject'),
  composeBody: document.getElementById('composeBody'),
  detailSubject: document.getElementById('detailSubject'),
  detailBody: document.getElementById('detailBody'),
  composePane: document.getElementById('composePane'),
  listPane: document.getElementById('emailListPane'),
  detailPane: document.getElementById('emailDetailPane'),
};

function showPane(pane) {
  [UI.composePane, UI.listPane, UI.detailPane].forEach(p => p.classList.add('hidden'));
  pane.classList.remove('hidden');
}

function renderEmailList() {
  UI.emailListEl.innerHTML = '';
  const list = state.emails[state.currentFolder] || [];
  const filter = UI.searchInput.value.toLowerCase();
  list
    .filter(e => e.subject.toLowerCase().includes(filter))
    .forEach((email, idx) => {
      const li = document.createElement('li');
      li.textContent = email.subject;
      li.onclick = () => showEmailDetail(idx);
      UI.emailListEl.appendChild(li);
    });
}

function showEmailDetail(idx) {
  const email = state.emails[state.currentFolder][idx];
  UI.detailSubject.textContent = email.subject;
  UI.detailBody.textContent = email.body;
  showPane(UI.detailPane);
}

UI.folderList.addEventListener('click', e => {
  if (e.target.tagName === 'LI') {
    const activeItem = UI.folderList.querySelector('.active');
    if (activeItem) activeItem.classList.remove('active');
    e.target.classList.add('active');
    state.currentFolder = e.target.dataset.folder;
    showPane(UI.listPane);
    renderEmailList();
  }
});

UI.composeBtn.onclick = () => {
  UI.composeTo.value = '';
  UI.composeSubject.value = '';
  UI.composeBody.value = '';
  showPane(UI.composePane);
};

UI.sendBtn.onclick = () => {
  const email = {
    to: UI.composeTo.value,
    subject: UI.composeSubject.value,
    body: UI.composeBody.value
  };
  state.emails.sent.push(email);
  alert('Email sent!');
  const sentFolder = UI.folderList.querySelector('[data-folder="sent"]');
  if (sentFolder) sentFolder.click();
};

UI.backBtn.onclick = () => showPane(UI.listPane);

UI.searchInput.addEventListener('input', renderEmailList);

// Initialize
renderEmailList();
