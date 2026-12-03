/**
 * ProCondominios - Sistema Web de Gestão Condominial
 * Layout de Site Normal (Sem moldura de celular), com:
 * 1) Portal de Login Inicial (Escolha Gestor ou Inquilino)
 * 2) Menu Lateral + Topo + Área de Conteúdo Responsiva
 * 3) Banco de Dados Limpo para preenchimento manual nos testes locais
 */

const AppState = {
  db: window.CondoData.loadDB(),
  viewMode: 'resident', // 'resident' | 'admin'

  // Telas atuais
  residentScreen: 'res-home', // 'res-home','res-boletos','res-pendencias','res-novo-chamado','res-meus-chamados','res-documentos','res-reservas'
  adminScreen: 'adm-dashboard', // 'adm-dashboard','adm-condominios','adm-agenda','adm-vistoria','adm-pendencias','adm-chamados','adm-relatorio'

  // Abas internas
  boletosTab: 'Todos',
  finPendingsTab: 'Em aberto',
  myTicketsTab: 'Todos',
  docsTab: 'Todos',
  reservasTab: 'Reservas',

  condosTab: 'Todos',
  condosSearch: '',
  condominosTab: 'Lista', // 'Lista' | 'Importar'
  condominosSearch: '',
  condominosCondoFilter: 'Todos',
  importCondoId: '',
  importPasteText: '',
  importPreviewRows: [],
  importInProgress: false,
  importProgressText: '',
  activeInspectionId: null,
  vistoriaTab: 'Checklist',
  admPendingsTab: 'Todas',
  admTicketsTab: 'Todos',
  admTicketsSearch: '',
  relatorioTab: 'Resumo',

  authLoading: false,
  publicView: 'landing', // 'landing' | 'login'
  draftPhotos: [],
  activeModal: null
};

const Icons = {
  buildingLogo: `<svg width="32" height="32" viewBox="0 0 48 48" fill="none">
    <path d="M8 40V18L22 10V40" stroke="white" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M22 40V14L38 20V40" stroke="#93c5fd" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M4 40H44" stroke="white" stroke-width="3.2" stroke-linecap="round"/>
  </svg>`,
  back: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
  logout: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  home: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V9.5z"/></svg>`,
  barcode: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 5v14M7 5v14M11 5v14M15 5v14M19 5v14M21 5v14"/></svg>`,
  calendar: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  wrench: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  doc: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  megaphone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
  pool: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 16c2-1 4-1 6 0s4 1 6 0 4-1 6 0"/><path d="M2 20c2-1 4-1 6 0s4 1 6 0 4-1 6 0"/><path d="M7 12V4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v8"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  camera: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  chevronRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  clipboard: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>`,
  building: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><line x1="9" y1="14" x2="9" y2="14.01"/><line x1="15" y1="14" x2="15" y2="14.01"/><path d="M9 22v-4h6v4"/></svg>`,
  users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
};

function showToast(msg) {
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  const el = document.createElement('div');
  el.className = 'toast-notification';
  el.innerHTML = `<span>✓</span> <span>${msg}</span>`;
  document.body.appendChild(el);
  setTimeout(() => {
    if (el.parentNode) el.remove();
  }, 3200);
}

function formatBRL(val) {
  return Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function todayFormatted() {
  return new Date().toLocaleDateString('pt-BR');
}

/* ==========================================================================
   Autenticação e Controle de Sessão
   ========================================================================== */
function selectLoginRole(role) {
  AppState.db.session.loginChoiceRole = role;
  if (role === 'resident') {
    AppState.db.session.authMode = 'login';
  }
  window.CondoData.saveDB(AppState.db);
  renderAll();
}

function setAuthMode(mode) {
  AppState.db.session.authMode = mode;
  window.CondoData.saveDB(AppState.db);
  renderAll();
}

function formatCPFMask(input) {
  let v = input.value.replace(/\D/g, '').slice(0, 11);
  if (v.length > 9) {
    v = v.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, '$1.$2.$3-$4');
  } else if (v.length > 6) {
    v = v.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
  } else if (v.length > 3) {
    v = v.replace(/(\d{3})(\d{1,3})/, '$1.$2');
  }
  input.value = v;
}

function getTodayLabel() {
  return new Date().toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
}

async function handleSyndicSignupSubmit(e) {
  e.preventDefault();
  const fullName = document.getElementById('signupNameInput')?.value.trim() || '';
  const cpf = document.getElementById('signupCpfInput')?.value.trim() || '';
  const email = document.getElementById('signupEmailInput')?.value.trim().toLowerCase() || '';
  const phone = document.getElementById('signupPhoneInput')?.value.trim() || '';
  const password = document.getElementById('signupPassInput')?.value || '';

  if (!fullName || !cpf || !email || password.length < 6) {
    showToast('Preencha nome, CPF, e-mail e senha (mín. 6 caracteres).');
    return;
  }

  if (window.CondoCloud && window.CondoCloud.isCloudEnabled()) {
    AppState.authLoading = true;
    renderAll();

    const res = await window.CondoCloud.signupSyndicCloud({ fullName, cpf, email, phone, password });
    AppState.authLoading = false;

    if (!res.ok) {
      showToast('Erro ao criar conta: ' + res.error);
      renderAll();
      return;
    }

    if (res.needsEmailConfirm) {
      AppState.db.session.authMode = 'login';
      window.CondoData.saveDB(AppState.db);
      showToast('Conta criada! Confirme seu e-mail e faça login.');
      renderAll();
      return;
    }

    AppState.db.currentUser.admin = {
      id: res.userId,
      name: fullName.split(' ')[0],
      fullName,
      cpf,
      role: 'Síndico / Gestor',
      email,
      phone,
      dateLabel: getTodayLabel()
    };
    AppState.db.session.isLoggedIn = true;
    AppState.db.session.activeRole = 'admin';
    AppState.db.session.residentAuth = null;
    AppState.viewMode = 'admin';
    AppState.adminScreen = 'adm-dashboard';
    window.CondoData.saveDB(AppState.db);

    showToast('Conta de Síndico criada com sucesso!');
    renderAll();
    return;
  }

  // Fallback local (caso Supabase ainda não esteja configurado)
  const exists = (AppState.db.syndicAccounts || []).some(a => a.email === email || a.cpf === cpf);
  if (exists) {
    showToast('Já existe uma conta local com este e-mail ou CPF.');
    return;
  }

  const newAcc = {
    id: 'syn-' + Date.now(),
    fullName,
    cpf,
    email,
    phone,
    password
  };
  AppState.db.syndicAccounts.push(newAcc);
  AppState.db.currentUser.admin = {
    id: newAcc.id,
    name: fullName.split(' ')[0],
    fullName,
    cpf,
    role: 'Síndico / Gestor',
    email,
    phone,
    dateLabel: getTodayLabel()
  };
  AppState.db.session.isLoggedIn = true;
  AppState.db.session.activeRole = 'admin';
  AppState.viewMode = 'admin';
  AppState.adminScreen = 'adm-dashboard';
  window.CondoData.saveDB(AppState.db);

  showToast('Conta de Síndico criada (modo local)!');
  renderAll();
}

async function handleUnifiedLoginSubmit(e) {
  e.preventDefault();
  const role = AppState.db.session.loginChoiceRole || 'resident';
  const cloudOn = window.CondoCloud && window.CondoCloud.isCloudEnabled();

  if (role === 'admin') {
    const email = document.getElementById('loginEmailInput')?.value.trim().toLowerCase() || '';
    const password = document.getElementById('loginPassInput')?.value || '';
    if (!email || !password) {
      showToast('Informe seu e-mail e senha.');
      return;
    }

    if (cloudOn) {
      AppState.authLoading = true;
      renderAll();

      const res = await window.CondoCloud.loginSyndicCloud({ email, password });
      if (!res.ok) {
        AppState.authLoading = false;
        showToast('Erro no login: ' + res.error);
        renderAll();
        return;
      }

      const prof = res.profile;
      const workspace = await window.CondoCloud.fetchSyndicWorkspaceCloud(prof.id);
      AppState.authLoading = false;

      if (workspace) {
        AppState.db.condos = workspace.condos;
        AppState.db.residents = workspace.residents;
        AppState.db.boletos = workspace.boletos;
        AppState.db.tickets = workspace.tickets;
        AppState.db.inspections = workspace.inspections;
        AppState.db.pendings = workspace.pendings;
        AppState.db.documents = workspace.documents;
        AppState.db.spaces = workspace.spaces;
        AppState.db.notices = workspace.notices;
      }

      AppState.db.currentUser.admin = {
        id: prof.id,
        name: (prof.full_name || 'Gestor').split(' ')[0],
        fullName: prof.full_name || email,
        cpf: prof.cpf || '',
        role: 'Síndico / Gestor',
        email: prof.email || email,
        phone: prof.phone || '',
        dateLabel: getTodayLabel()
      };
      AppState.db.session.isLoggedIn = true;
      AppState.db.session.activeRole = 'admin';
      AppState.db.session.residentAuth = null;
      AppState.viewMode = 'admin';
      AppState.adminScreen = 'adm-dashboard';
      window.CondoData.saveDB(AppState.db);

      showToast(`Bem-vindo, ${AppState.db.currentUser.admin.name}!`);
      renderAll();
      return;
    }

    // Modo local
    const acc = (AppState.db.syndicAccounts || []).find(a =>
      (a.email === email || a.cpf === email) && a.password === password
    );
    if ((AppState.db.syndicAccounts || []).length > 0 && !acc) {
      showToast('E-mail ou senha incorretos.');
      return;
    }

    AppState.db.currentUser.admin = {
      id: acc?.id || 'syn-local',
      name: acc ? acc.fullName.split(' ')[0] : 'Gestor',
      fullName: acc ? acc.fullName : email,
      cpf: acc?.cpf || '',
      role: 'Síndico / Gestor',
      email,
      phone: acc?.phone || '',
      dateLabel: getTodayLabel()
    };
    AppState.db.session.isLoggedIn = true;
    AppState.db.session.activeRole = 'admin';
    AppState.viewMode = 'admin';
    AppState.adminScreen = 'adm-dashboard';
    window.CondoData.saveDB(AppState.db);

    showToast(`Acesso liberado!`);
    renderAll();
    return;
  }

  // Login do Condômino / Inquilino (CPF + Senha)
  const cpf = document.getElementById('loginCpfInput')?.value.trim() || '';
  const password = document.getElementById('loginPassInput')?.value || '';
  if (!cpf || !password) {
    showToast('Informe seu CPF e senha.');
    return;
  }

  if (cloudOn) {
    AppState.authLoading = true;
    renderAll();

    const res = await window.CondoCloud.loginResidentCloud({ cpf, password });
    AppState.authLoading = false;

    if (!res.ok) {
      showToast(res.error || 'CPF ou senha inválidos.');
      renderAll();
      return;
    }

    AppState.db.currentUser.resident = res.resident;
    AppState.db.condos = res.condos || [];
    AppState.db.boletos = res.boletos || [];
    AppState.db.tickets = res.tickets || [];
    AppState.db.documents = res.documents || [];
    AppState.db.spaces = res.spaces || [];
    AppState.db.notices = res.notices || [];
    AppState.db.session.isLoggedIn = true;
    AppState.db.session.activeRole = 'resident';
    AppState.db.session.residentAuth = { cpf, password };
    AppState.viewMode = 'resident';
    AppState.residentScreen = 'res-home';
    window.CondoData.saveDB(AppState.db);

    showToast(`Bem-vindo, ${res.resident.name || 'Condômino'}!`);
    renderAll();
    return;
  }

  // Modo local: valida contra condôminos cadastrados pelo síndico
  const cleanCpf = cpf.replace(/\D/g, '');
  const resident = (AppState.db.residents || []).find(r =>
    r.cpf.replace(/\D/g, '') === cleanCpf && r.password === password
  );

  if (!resident) {
    showToast('CPF ou senha não encontrados. Cadastre o condômino no painel do Síndico primeiro.');
    return;
  }

  AppState.db.currentUser.resident = {
    id: resident.id,
    name: resident.fullName.split(' ')[0],
    fullName: resident.fullName,
    cpf: resident.cpf,
    email: resident.email || '',
    unit: resident.unit,
    condoId: resident.condoId,
    condoName: resident.condoName
  };
  AppState.db.session.isLoggedIn = true;
  AppState.db.session.activeRole = 'resident';
  AppState.viewMode = 'resident';
  AppState.residentScreen = 'res-home';
  window.CondoData.saveDB(AppState.db);

  showToast(`Bem-vindo, ${AppState.db.currentUser.resident.name}!`);
  renderAll();
}

function logoutSession() {
  if (window.CondoCloud) {
    window.CondoCloud.logoutCloud();
    if (window.CondoCloud.isCloudEnabled()) {
      AppState.db.condos = [];
      AppState.db.residents = [];
      AppState.db.boletos = [];
      AppState.db.tickets = [];
      AppState.db.inspections = [];
      AppState.db.pendings = [];
      AppState.db.documents = [];
      AppState.db.spaces = [];
      AppState.db.notices = [];
    }
  }
  AppState.db.session.isLoggedIn = false;
  AppState.db.session.activeRole = null;
  AppState.db.session.residentAuth = null;
  AppState.draftTicket = null;
  AppState.draftPhotos = [];
  AppState.activeModal = null;
  window.CondoData.saveDB(AppState.db);
  showToast('Você saiu da conta.');
  renderAll();
}

function switchProfileRole(role) {
  AppState.db.session.activeRole = role;
  AppState.viewMode = role;
  window.CondoData.saveDB(AppState.db);
  renderAll();
}

function navigateResident(screen) {
  AppState.viewMode = 'resident';
  AppState.residentScreen = screen;
  AppState.activeModal = null;
  renderAll();
}

function navigateAdmin(screen) {
  AppState.viewMode = 'admin';
  AppState.adminScreen = screen;
  AppState.activeModal = null;
  renderAll();
}

function openCloudConfigModal() {
  const cfg = window.CondoCloud ? window.CondoCloud.getCloudConfig() : { url: '', anonKey: '' };
  AppState.activeModal = {
    title: 'Configurar Banco na Nuvem (Supabase)',
    html: `
      <p style="font-size:13px;color:#475569;line-height:1.5;margin-bottom:14px;">
        Conecte seu projeto gratuito do <strong>Supabase</strong> para que o Síndico cadastre condomínios e moradores no computador e os condôminos acessem pelo celular.
      </p>
      <div class="form-group">
        <label class="form-label">Supabase Project URL</label>
        <input type="url" id="sbUrlInput" class="form-control" placeholder="https://seu-projeto.supabase.co" value="${cfg.url}" />
      </div>
      <div class="form-group">
        <label class="form-label">Supabase Anon Public Key</label>
        <input type="text" id="sbKeyInput" class="form-control" placeholder="eyJhbGciOi..." value="${cfg.anonKey}" />
      </div>
      <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:10px 12px;font-size:12px;color:#1e40af;margin-bottom:14px;">
        Lembre-se de executar o arquivo <strong>supabase_schema.sql</strong> no SQL Editor do Supabase antes de testar.
      </div>
      <button class="btn-primary-blue" onclick="saveCloudConfigFromModal()">Salvar Conexão Supabase</button>
    `
  };
  renderAll();
}

function saveCloudConfigFromModal() {
  const url = document.getElementById('sbUrlInput')?.value.trim() || '';
  const key = document.getElementById('sbKeyInput')?.value.trim() || '';
  if (!url || !key) {
    showToast('Informe a URL e a Anon Key do Supabase.');
    return;
  }
  window.CondoCloud.saveCloudConfig(url, key);
  closeModal();
  showToast('Conexão Supabase salva! Agora você pode criar sua conta de Síndico.');
}

function clearAllData() {
  if (!confirm('Deseja apagar todos os registros locais cadastrados e zerar o sistema?')) {
    return;
  }
  const currentRole = AppState.viewMode;
  const savedUser = JSON.parse(JSON.stringify(AppState.db.currentUser));
  AppState.db = window.CondoData.resetDB();
  AppState.db.currentUser = savedUser;
  AppState.db.currentUser.resident.condoId = null;
  AppState.db.currentUser.resident.condoName = '';
  AppState.db.session.isLoggedIn = true;
  AppState.db.session.activeRole = currentRole;
  window.CondoData.saveDB(AppState.db);

  AppState.activeInspectionId = null;
  AppState.draftPhotos = [];
  AppState.condosSearch = '';
  AppState.condominosSearch = '';
  AppState.admTicketsSearch = '';
  AppState.activeModal = null;
  showToast('Dados locais limpos!');
  renderAll();
}

/* ==========================================================================
   Renderizador Principal do Site Web
   ========================================================================== */
function renderAll() {
  const root = document.getElementById('appRoot');
  const activeEl = document.activeElement;
  const preserveFocusId = activeEl && activeEl.id && (
    activeEl.id === 'condosSearchInput' ||
    activeEl.id === 'admTicketsSearchInput' ||
    activeEl.id === 'condominosSearchInput'
  ) ? activeEl.id : null;
  const selectionStart = preserveFocusId ? activeEl.selectionStart : null;
  const selectionEnd = preserveFocusId ? activeEl.selectionEnd : null;

  const isLoggedIn = AppState.db.session && AppState.db.session.isLoggedIn;

  // 1) Se não estiver logado -> Mostra Landing Page ou Tela de Login
  if (!isLoggedIn) {
    const showLanding = AppState.publicView !== 'login' && typeof renderLandingPage === 'function';
    root.innerHTML = `
      ${showLanding ? renderLandingPage() : renderWebLoginPage()}
      ${AppState.activeModal ? renderModal(AppState.activeModal) : ''}
    `;
    return;
  }

  // 2) Se estiver logado -> Mostra o Sistema Web Normal (Sidebar + Header + Conteúdo)
  const isRes = AppState.viewMode === 'resident';
  const currentUser = isRes ? AppState.db.currentUser.resident : AppState.db.currentUser.admin;
  const residentSubtitle = [currentUser.unit, currentUser.condoName || AppState.db.condos[0]?.name]
    .filter(Boolean)
    .join(' · ') || 'Portal do Condômino';

  root.innerHTML = `
    <div class="web-app-layout">
      <!-- Menu Lateral (Sidebar) -->
      <aside class="web-sidebar">
        <div>
          <div class="sidebar-brand">
            <div class="sidebar-brand-logo">${Icons.buildingLogo}</div>
            <div>
              <h2>ProCondominios</h2>
              <span>${isRes ? 'Portal do Condômino' : 'Painel da Administradora'}</span>
            </div>
          </div>

          <nav class="sidebar-nav">
            ${isRes ? renderResidentSidebarLinks() : renderAdminSidebarLinks()}
          </nav>
        </div>

        <div class="sidebar-footer">
          <div class="sidebar-user-box">
            <strong>${currentUser.fullName || currentUser.name || 'Usuário'}</strong>
            <span>${isRes ? residentSubtitle : currentUser.role}</span>
          </div>

          ${!isRes ? `
            <button class="sidebar-link" onclick="clearAllData()" style="color:#fca5a5;">
              🗑️ Limpar Dados Locais
            </button>
          ` : ''}

          <button class="sidebar-link" onclick="logoutSession()">
            ${Icons.logout} Sair / Trocar Perfil
          </button>
        </div>
      </aside>

      <!-- Área Principal do Site -->
      <div class="web-main-area">
        <header class="web-topbar">
          <div class="web-topbar-left">
            <h1>${isRes ? getResidentPageHeading() : getAdminPageHeading()}</h1>
            <p>${isRes
              ? `${currentUser.fullName || 'Condômino'}`
              : `Gestão Condominial — ${currentUser.dateLabel || todayFormatted()}`
            }</p>
          </div>

          <div class="web-topbar-right">
            <button class="btn-outline-sm" onclick="logoutSession()">
              ${Icons.logout} Sair
            </button>
          </div>
        </header>

        <main class="web-content-container">
          ${isRes ? renderResidentViewport() : renderAdminViewport()}
        </main>
      </div>

      <!-- Navegação Inferior apenas quando aberto em telas pequenas de smartphone -->
      <nav class="mobile-bottom-nav">
        ${isRes ? renderResidentMobileNav() : renderAdminMobileNav()}
      </nav>
    </div>

    ${AppState.activeModal ? renderModal(AppState.activeModal) : ''}
  `;

  if (preserveFocusId) {
    const input = document.getElementById(preserveFocusId);
    if (input) {
      input.focus();
      if (selectionStart !== null && selectionEnd !== null) {
        input.setSelectionRange(selectionStart, selectionEnd);
      }
    }
  }
}

function renderResidentSidebarLinks() {
  const s = AppState.residentScreen;
  const items = [
    ['res-home', Icons.home, 'Página Inicial'],
    ['res-boletos', Icons.barcode, 'Meus Boletos'],
    ['res-pendencias', Icons.barcode, 'Pendências Financeiras'],
    ['res-novo-chamado', Icons.wrench, 'Abrir Chamado'],
    ['res-meus-chamados', Icons.clipboard, 'Meus Chamados'],
    ['res-documentos', Icons.doc, 'Documentos'],
    ['res-reservas', Icons.calendar, 'Reservas e Comunicados']
  ];
  return `
    <div class="sidebar-section-label">Menu do Condômino</div>
    ${items.map(([id, icon, label]) => `
      <button class="sidebar-link res-theme ${s === id ? 'active' : ''}" onclick="navigateResident('${id}')">
        ${icon} <span>${label}</span>
      </button>
    `).join('')}
  `;
}

function renderAdminSidebarLinks() {
  const s = AppState.adminScreen;
  const items = [
    ['adm-dashboard', Icons.home, 'Dashboard Geral'],
    ['adm-condominios', Icons.building, 'Condomínios'],
    ['adm-condominos', Icons.users, 'Condôminos'],
    ['adm-agenda', Icons.calendar, 'Agenda de Vistorias'],
    ['adm-vistoria', Icons.clipboard, 'Executar Vistoria'],
    ['adm-pendencias', Icons.wrench, 'Pendências'],
    ['adm-chamados', Icons.megaphone, 'Chamados de Moradores'],
    ['adm-relatorio', Icons.doc, 'Relatórios em PDF']
  ];
  return `
    <div class="sidebar-section-label">Menu da Gestão</div>
    ${items.map(([id, icon, label]) => `
      <button class="sidebar-link ${s === id ? 'active' : ''}" onclick="navigateAdmin('${id}')">
        ${icon} <span>${label}</span>
      </button>
    `).join('')}
  `;
}

function renderResidentMobileNav() {
  const s = AppState.residentScreen;
  return `
    <button class="mobile-nav-btn ${s === 'res-home' ? 'active' : ''}" onclick="navigateResident('res-home')">${Icons.home}<span>Início</span></button>
    <button class="mobile-nav-btn ${s === 'res-boletos' || s === 'res-pendencias' ? 'active' : ''}" onclick="navigateResident('res-boletos')">${Icons.barcode}<span>Boletos</span></button>
    <button class="mobile-nav-btn ${s === 'res-reservas' ? 'active' : ''}" onclick="navigateResident('res-reservas')">${Icons.calendar}<span>Reservas</span></button>
    <button class="mobile-nav-btn ${s === 'res-meus-chamados' || s === 'res-novo-chamado' ? 'active' : ''}" onclick="navigateResident('res-meus-chamados')">${Icons.wrench}<span>Chamados</span></button>
    <button class="mobile-nav-btn ${s === 'res-documentos' ? 'active' : ''}" onclick="navigateResident('res-documentos')">${Icons.doc}<span>Docs</span></button>
  `;
}

function renderAdminMobileNav() {
  const s = AppState.adminScreen;
  return `
    <button class="mobile-nav-btn ${s === 'adm-dashboard' ? 'active' : ''}" onclick="navigateAdmin('adm-dashboard')">${Icons.home}<span>Painel</span></button>
    <button class="mobile-nav-btn ${s === 'adm-condominios' ? 'active' : ''}" onclick="navigateAdmin('adm-condominios')">${Icons.building}<span>Prédios</span></button>
    <button class="mobile-nav-btn ${s === 'adm-condominos' ? 'active' : ''}" onclick="navigateAdmin('adm-condominos')">${Icons.users}<span>Moradores</span></button>
    <button class="mobile-nav-btn ${s === 'adm-agenda' || s === 'adm-vistoria' ? 'active' : ''}" onclick="navigateAdmin('adm-agenda')">${Icons.clipboard}<span>Vistorias</span></button>
    <button class="mobile-nav-btn ${s === 'adm-chamados' || s === 'adm-pendencias' ? 'active' : ''}" onclick="navigateAdmin('adm-chamados')">${Icons.megaphone}<span>Chamados</span></button>
  `;
}

function getResidentPageHeading() {
  const map = {
    'res-home': 'Área do Condômino',
    'res-boletos': 'Meus Boletos e Faturas',
    'res-pendencias': 'Minhas Pendências Financeiras',
    'res-novo-chamado': 'Abrir Novo Chamado',
    'res-meus-chamados': 'Meus Chamados e Solicitações',
    'res-documentos': 'Documentos do Condomínio',
    'res-reservas': 'Reservas de Espaços e Comunicados'
  };
  return map[AppState.residentScreen] || 'Portal do Condômino';
}

function getAdminPageHeading() {
  const map = {
    'adm-dashboard': 'Painel Executivo da Gestão',
    'adm-condominios': 'Condomínios Administrados',
    'adm-condominos': 'Condôminos e Moradores',
    'adm-agenda': 'Agenda de Vistorias',
    'adm-vistoria': 'Execução de Vistoria e Checklist',
    'adm-pendencias': 'Controle de Pendências e Não-Conformidades',
    'adm-chamados': 'Central de Chamados dos Moradores',
    'adm-relatorio': 'Relatório Consolidado de Vistoria'
  };
  return map[AppState.adminScreen] || 'Painel da Administradora';
}

/* ==========================================================================
   PÁGINA DE LOGIN E CADASTRO DO SÍNDICO
   ========================================================================== */
function renderWebLoginPage() {
  const role = AppState.db.session.loginChoiceRole || 'resident';
  const isRes = role === 'resident';
  const authMode = !isRes && AppState.db.session.authMode === 'signup' ? 'signup' : 'login';
  const cloudOn = window.CondoCloud && window.CondoCloud.isCloudEnabled();

  return `
    <div class="web-login-wrapper">
      <!-- Coluna Institucional Esquerda -->
      <div class="web-login-hero">
        <div class="hero-brand">
          <div class="hero-brand-icon">${Icons.buildingLogo}</div>
          <div>
            <h1>ProCondominios</h1>
            <p>Condomínios mais simples.</p>
          </div>
        </div>

        <div class="hero-middle">
          <h2>Uma plataforma, duas experiências integradas.</h2>
          <p>
            O Síndico cria sua conta, cadastra seus condomínios e libera o acesso dos condôminos com CPF e senha. Cada morador acompanha boletos, comunicados, reservas e chamados direto do celular.
          </p>

          <div class="hero-pillars">
            <div class="hero-pillar-card">
              <h4>🏢 Para o Síndico / Gestor</h4>
              <p>Crie sua conta, cadastre seus condomínios, gerencie condôminos, vistorias, pendências e relatórios em PDF.</p>
            </div>
            <div class="hero-pillar-card">
              <h4>🏠 Para o Condômino</h4>
              <p>Acesse com o CPF e senha cadastrados pelo síndico para ver boletos, reservar áreas e abrir chamados.</p>
            </div>
          </div>
        </div>

        <div style="font-size:12.5px;color:#64748b;">
          © ProCondominios — Plataforma Web de Gestão Condominial
        </div>
      </div>

      <!-- Coluna Direita: Formulário de Acesso / Criação de Conta -->
      <div class="web-login-form-side">
        <div class="web-login-card">
          ${typeof renderLandingPage === 'function' ? `
            <div style="margin-bottom:12px;">
              <button type="button" onclick="backToLandingPage()" style="background:transparent;border:none;color:#93c5fd;font-size:12.5px;font-weight:600;cursor:pointer;padding:0;">
                ← Voltar para o site
              </button>
            </div>
          ` : ''}
          <div style="text-align:center;margin-bottom:18px;">
            <h2 style="font-size:22px;font-weight:800;">
              ${authMode === 'signup' ? 'Criar conta de Síndico' : 'Acesse sua conta'}
            </h2>
            <p style="font-size:13px;color:#94a3b8;margin-top:4px;">
              ${isRes
                ? 'Informe o CPF e senha cadastrados pelo seu síndico'
                : (authMode === 'signup'
                  ? 'Cadastre-se para gerenciar seus condomínios e moradores'
                  : 'Entre com seu e-mail e senha de síndico/gestor')}
            </p>
          </div>

          <div class="role-choice-grid">
            <div class="role-choice-card resident ${isRes ? 'selected' : ''}" onclick="selectLoginRole('resident')">
              <div class="role-emoji">🏠</div>
              <div class="role-title">Sou Inquilino</div>
              <div class="role-sub">Morador / Condômino</div>
            </div>

            <div class="role-choice-card admin ${!isRes ? 'selected' : ''}" onclick="selectLoginRole('admin')">
              <div class="role-emoji">🏢</div>
              <div class="role-title">Sou Gestor</div>
              <div class="role-sub">Administradora / Síndico</div>
            </div>
          </div>

          ${!isRes ? `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px;background:rgba(255,255,255,0.06);padding:4px;border-radius:10px;">
              <button type="button" onclick="setAuthMode('login')" style="border:none;border-radius:8px;padding:8px;font-size:12.5px;font-weight:700;cursor:pointer;background:${authMode === 'login' ? '#2563eb' : 'transparent'};color:#fff;">
                Já tenho conta
              </button>
              <button type="button" onclick="setAuthMode('signup')" style="border:none;border-radius:8px;padding:8px;font-size:12.5px;font-weight:700;cursor:pointer;background:${authMode === 'signup' ? '#2563eb' : 'transparent'};color:#fff;">
                Criar conta
              </button>
            </div>
          ` : ''}

          ${isRes ? `
            <form class="login-form-box" onsubmit="handleUnifiedLoginSubmit(event)">
              <div class="input-with-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <input
                  type="text"
                  id="loginCpfInput"
                  placeholder="CPF (000.000.000-00)"
                  maxlength="14"
                  oninput="formatCPFMask(this)"
                  required
                />
              </div>

              <div class="input-with-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <input type="password" id="loginPassInput" placeholder="Senha de acesso" required />
              </div>

              <button type="submit" class="btn-primary-blue" ${AppState.authLoading ? 'disabled' : ''} style="margin-top:6px;background:linear-gradient(180deg,#10b981,#059669)">
                ${AppState.authLoading ? 'Entrando...' : 'Entrar como Condômino'}
              </button>
            </form>
          ` : authMode === 'login' ? `
            <form class="login-form-box" onsubmit="handleUnifiedLoginSubmit(event)">
              <div class="input-with-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <input type="email" id="loginEmailInput" placeholder="E-mail do Síndico / Gestor" required />
              </div>

              <div class="input-with-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <input type="password" id="loginPassInput" placeholder="Senha" required />
              </div>

              <button type="submit" class="btn-primary-blue" ${AppState.authLoading ? 'disabled' : ''} style="margin-top:6px;background:linear-gradient(180deg,#2563eb,#1d4ed8)">
                ${AppState.authLoading ? 'Entrando...' : 'Entrar como Gestor'}
              </button>
            </form>
          ` : `
            <form class="login-form-box" onsubmit="handleSyndicSignupSubmit(event)">
              <div class="input-with-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <input type="text" id="signupNameInput" placeholder="Nome completo do Síndico" required />
              </div>

              <div class="input-with-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="6" y1="10" x2="18" y2="10"/></svg>
                <input type="text" id="signupCpfInput" placeholder="CPF (000.000.000-00)" maxlength="14" oninput="formatCPFMask(this)" required />
              </div>

              <div class="input-with-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <input type="email" id="signupEmailInput" placeholder="Seu melhor e-mail" required />
              </div>

              <div class="input-with-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <input type="tel" id="signupPhoneInput" placeholder="Telefone / WhatsApp (opcional)" />
              </div>

              <div class="input-with-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <input type="password" id="signupPassInput" placeholder="Crie uma senha (mín. 6 caracteres)" minlength="6" required />
              </div>

              <button type="submit" class="btn-primary-blue" ${AppState.authLoading ? 'disabled' : ''} style="margin-top:6px;background:linear-gradient(180deg,#2563eb,#1d4ed8)">
                ${AppState.authLoading ? 'Criando conta...' : 'Criar Conta de Síndico'}
              </button>
            </form>
          `}
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   VISÃO DO INQUILINO / CONDÔMINO
   ========================================================================== */
function renderResidentViewport() {
  switch (AppState.residentScreen) {
    case 'res-home': return renderResHome();
    case 'res-boletos': return renderResBoletos();
    case 'res-pendencias': return renderResPendencias();
    case 'res-novo-chamado': return renderResNovoChamado();
    case 'res-meus-chamados': return renderResMeusChamados();
    case 'res-documentos': return renderResDocumentos();
    case 'res-reservas': return renderResReservas();
    default: return renderResHome();
  }
}

function renderResHome() {
  const openBoletos = AppState.db.boletos.filter(b => b.status !== 'Pago');

  return `
    ${openBoletos.length > 0 ? `
      <div class="app-card clickable" style="background:linear-gradient(135deg,#eff6ff,#dbeafe);border-color:#bfdbfe;margin-bottom:22px;" onclick="navigateResident('res-pendencias')">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <span style="font-size:11.5px;font-weight:700;color:#1d4ed8;text-transform:uppercase;">Aviso Financeiro</span>
            <h4 style="font-size:16px;font-weight:800;color:#0f172a;margin-top:2px;">Você possui ${openBoletos.length} boleto(s) em aberto</h4>
            <p style="font-size:13px;color:#334155;">Clique aqui para visualizar o código de barras ou regularizar.</p>
          </div>
          <span class="status-badge overdue">Ver faturas</span>
        </div>
      </div>
    ` : ''}

    <div class="section-header-row">
      <h3>Serviços do Condomínio</h3>
      <button class="btn-solid-sm" onclick="navigateResident('res-novo-chamado')">
        + Abrir novo chamado / ocorrência
      </button>
    </div>

    <div class="shortcut-grid">
      <div class="shortcut-card" onclick="navigateResident('res-boletos')">
        <div class="shortcut-icon blue">${Icons.barcode}</div>
        <span>Boletos</span>
      </div>
      <div class="shortcut-card" onclick="AppState.reservasTab='Reservas'; navigateResident('res-reservas')">
        <div class="shortcut-icon green">${Icons.calendar}</div>
        <span>Reservas</span>
      </div>
      <div class="shortcut-card" onclick="navigateResident('res-meus-chamados')">
        <div class="shortcut-icon amber">${Icons.wrench}</div>
        <span>Meus Chamados</span>
      </div>
      <div class="shortcut-card" onclick="navigateResident('res-documentos')">
        <div class="shortcut-icon purple">${Icons.doc}</div>
        <span>Documentos</span>
      </div>
      <div class="shortcut-card" onclick="AppState.reservasTab='Comunicados'; navigateResident('res-reservas')">
        <div class="shortcut-icon red">${Icons.megaphone}</div>
        <span>Comunicados</span>
      </div>
      <div class="shortcut-card" onclick="navigateResident('res-pendencias')">
        <div class="shortcut-icon teal">${Icons.pool}</div>
        <span>Pendências Fin.</span>
      </div>
    </div>

    <div class="section-header-row">
      <h3>Comunicados recentes</h3>
      <button class="link-btn" onclick="AppState.reservasTab='Comunicados'; navigateResident('res-reservas')">Ver todos os comunicados</button>
    </div>

    ${AppState.db.notices.length === 0 ? `
      <div class="empty-state-box">
        <div class="empty-icon">📢</div>
        <h4>Nenhum comunicado publicado</h4>
        <p>Os avisos publicados pela administração aparecerão aqui.</p>
      </div>
    ` : `
      <div class="cards-grid-list">
        ${AppState.db.notices.map(n => `
          <div class="app-card clickable" onclick="openNoticeModal('${n.id}')">
            <div class="notice-item">
              <div class="notice-left">
                <div class="notice-icon-box" style="background:#dbeafe;color:#1d4ed8">📢</div>
                <div class="notice-info">
                  <h4>${n.title}</h4>
                  <p>${n.category} · ${n.dateLabel}</p>
                </div>
              </div>
              ${Icons.chevronRight}
            </div>
          </div>
        `).join('')}
      </div>
    `}
  `;
}

function renderResBoletos() {
  const tabs = ['Todos', 'Em aberto', 'Pagos'];
  const filtered = AppState.db.boletos.filter(b => {
    if (AppState.boletosTab === 'Em aberto') return b.status !== 'Pago';
    if (AppState.boletosTab === 'Pagos') return b.status === 'Pago';
    return true;
  });

  return `
    <div class="section-header-row">
      <div class="filter-tabs" style="margin-bottom:0;">
        ${tabs.map(t => `
          <button class="filter-pill ${AppState.boletosTab === t ? 'active' : ''}" onclick="AppState.boletosTab='${t}'; renderAll();">${t}</button>
        `).join('')}
      </div>
      <div style="display:flex;gap:10px;">
        <button class="btn-outline-sm" onclick="navigateResident('res-pendencias')">Ver Pendências em Atraso</button>
        <button class="btn-solid-sm" onclick="openNewBoletoModal()">+ Lançar Boleto</button>
      </div>
    </div>

    ${filtered.length === 0 ? `
      <div class="empty-state-box">
        <div class="empty-icon">📄</div>
        <h4>Nenhum boleto cadastrado</h4>
        <p>Adicione uma cobrança de condomínio ou aluguel para testar a consulta e pagamento.</p>
        <button class="btn-solid-sm" onclick="openNewBoletoModal()">+ Adicionar Boleto</button>
      </div>
    ` : `
      <div class="cards-grid-list">
        ${filtered.map(b => {
          const isPaid = b.status === 'Pago';
          return `
            <div class="app-card">
              <div class="boleto-header-row">
                <div>
                  <div class="boleto-month">${b.month}</div>
                  <div class="boleto-due">Vencimento: ${b.dueDate}</div>
                </div>
                <span class="status-badge ${isPaid ? 'paid' : 'open'}">
                  ${isPaid ? '✓ Pago' : '● ' + b.status}
                </span>
              </div>

              <div class="boleto-amount-row">
                <div class="boleto-price">${formatBRL(b.amount)}</div>
                <button class="link-btn" onclick="openBoletoDetailModal('${b.id}')">Ver detalhes</button>
              </div>

              ${!isPaid ? `
                <div class="boleto-actions-row">
                  <button class="btn-outline-sm" onclick="copyBarcode('${b.barcode}')">
                    ${Icons.copy} Copiar código
                  </button>
                  <button class="btn-solid-sm" onclick="openBoletoDetailModal('${b.id}')">
                    Pagar
                  </button>
                </div>
              ` : `
                <div style="margin-top:12px;padding-top:10px;border-top:1px dashed #e2e8f0;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#059669;">
                  <span>Pago em ${b.paidDate}</span>
                  <button class="link-btn" onclick="openBoletoDetailModal('${b.id}')">Ver Comprovante</button>
                </div>
              `}
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;
}

function renderResPendencias() {
  const overdueList = AppState.db.boletos.filter(b => b.status !== 'Pago');
  const paidList = AppState.db.boletos.filter(b => b.status === 'Pago');
  const totalOverdue = overdueList.reduce((acc, item) => acc + Number(item.amount || 0), 0);
  const listToRender = AppState.finPendingsTab === 'Em aberto' ? overdueList : paidList;

  return `
    <div class="overdue-alert-banner">
      <div>
        <div class="label">Total em aberto / atraso</div>
        <div class="big-total">
          <span>${formatBRL(totalOverdue)}</span>
          ${totalOverdue > 0 ? '<span>⚠️</span>' : ''}
        </div>
        <div class="sub-count">
          ${overdueList.length > 0 ? `${overdueList.length} boleto(s) pendente(s) de pagamento` : 'Nenhuma pendência financeira!'}
        </div>
      </div>

      ${overdueList.length > 0 ? `
        <button class="btn-primary-blue" style="width:auto;" onclick="payAllOverdueBoletos()">
          Quitar Tudo Agora (${formatBRL(totalOverdue)})
        </button>
      ` : ''}
    </div>

    <div class="section-header-row">
      <div class="filter-tabs" style="margin-bottom:0;">
        <button class="filter-pill ${AppState.finPendingsTab === 'Em aberto' ? 'active' : ''}" onclick="AppState.finPendingsTab='Em aberto'; renderAll();">
          Em aberto (${overdueList.length})
        </button>
        <button class="filter-pill ${AppState.finPendingsTab === 'Pagos' ? 'active' : ''}" onclick="AppState.finPendingsTab='Pagos'; renderAll();">
          Pagos (${paidList.length})
        </button>
      </div>
      <button class="btn-outline-sm" onclick="openNewBoletoModal()">+ Lançar Boleto</button>
    </div>

    ${listToRender.length === 0 ? `
      <div class="empty-state-box">
        <div class="empty-icon">✅</div>
        <h4>Nenhum registro nesta aba</h4>
        <p>Todas as cobranças estão em dia ou ainda não foram lançadas.</p>
      </div>
    ` : `
      <div class="cards-grid-list">
        ${listToRender.map(b => `
          <div class="app-card clickable" onclick="openBoletoDetailModal('${b.id}')">
            <div class="boleto-header-row">
              <div>
                <div class="boleto-month">${b.month}</div>
                <div class="boleto-due">Vencimento: ${b.dueDate}</div>
              </div>
              <span class="status-badge ${b.status === 'Pago' ? 'paid' : 'overdue'}">
                ${b.status === 'Pago' ? '✓ Pago' : '🔔 ' + b.status}
              </span>
            </div>
            <div class="boleto-amount-row">
              <div class="boleto-price">${formatBRL(b.amount)}</div>
              ${Icons.chevronRight}
            </div>
          </div>
        `).join('')}
      </div>
    `}

    <div class="tip-card-green">
      <div style="font-size:26px;">🛡️</div>
      <div>
        <h5>Mantenha seus pagamentos em dia</h5>
        <p>Evite juros e multas e contribua para um condomínio melhor para todos.</p>
      </div>
    </div>
  `;
}

function updateTicketDraftField(field, val) {
  if (!AppState.draftTicket) AppState.draftTicket = {};
  AppState.draftTicket[field] = val;
}

function escapeAttr(val) {
  return String(val || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderResNovoChamado() {
  const user = AppState.db.currentUser.resident || {};
  const draft = AppState.draftTicket || {};
  const hasCondos = AppState.db.condos.length > 0;
  const selectedCondo = draft.condo || user.condoName || AppState.db.condos[0]?.name || '';
  const unitValue = draft.unit !== undefined ? draft.unit : (user.unit || '');
  const selectedCategory = draft.category || '';
  const titleValue = draft.title || '';
  const descValue = draft.desc || '';

  const categories = [
    'Hidráulica / Infiltração',
    'Elevadores',
    'Iluminação / Elétrica',
    'Segurança / Portaria',
    'Limpeza e Conservação',
    'Barulho / Convivência',
    'Outros'
  ];

  return `
    <div class="form-card-container">
      <form onsubmit="submitNewResidentTicket(event)">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div class="form-group">
            <label class="form-label">Condomínio</label>
            ${hasCondos ? `
              <select id="newTicketCondo" class="form-control" onchange="updateTicketDraftField('condo', this.value)">
                ${AppState.db.condos.map(c => `<option value="${escapeAttr(c.name)}" ${c.name === selectedCondo ? 'selected' : ''}>${c.name}</option>`).join('')}
              </select>
            ` : `
              <input type="text" id="newTicketCondo" class="form-control" placeholder="Nome do condomínio" value="${escapeAttr(selectedCondo)}" oninput="updateTicketDraftField('condo', this.value)" />
            `}
          </div>

          <div class="form-group">
            <label class="form-label">Unidade / Local</label>
            <input type="text" id="newTicketUnit" class="form-control" placeholder="Ex: Apto. 101 - Bloco A" value="${escapeAttr(unitValue)}" oninput="updateTicketDraftField('unit', this.value)" />
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Categoria da Solicitação</label>
          <select id="newTicketCategory" class="form-control" required onchange="updateTicketDraftField('category', this.value)">
            <option value="">Selecione uma categoria</option>
            ${categories.map(cat => `<option value="${cat}" ${cat === selectedCategory ? 'selected' : ''}>${cat}</option>`).join('')}
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Título do Problema</label>
          <input type="text" id="newTicketTitle" class="form-control" placeholder="Ex: Vazamento na garagem" value="${escapeAttr(titleValue)}" oninput="updateTicketDraftField('title', this.value)" required />
        </div>

        <div class="form-group">
          <label class="form-label">Descrição Detalhada</label>
          <textarea id="newTicketDesc" class="form-control" placeholder="Descreva o problema e a localização exata..." oninput="updateTicketDraftField('desc', this.value)" required>${descValue}</textarea>
        </div>

        <div class="form-group">
          <label class="form-label">Fotografias (opcional)</label>
          <div class="photo-upload-dropzone" onclick="document.getElementById('realPhotoInput').click()">
            <div style="color:#64748b;margin-bottom:6px;">${Icons.camera}</div>
            <div style="font-size:13.5px;font-weight:600;color:#334155;">Clique para anexar fotos</div>
            <div style="font-size:12px;color:#94a3b8;margin-top:2px;">Selecione imagens do seu computador ou celular</div>
          </div>
          <input type="file" id="realPhotoInput" accept="image/*" style="display:none;" onchange="handleFilePhotoSelect(event)" />

          ${AppState.draftPhotos.length > 0 ? `
            <div class="photo-preview-strip">
              ${AppState.draftPhotos.map((p, idx) => `
                <div class="photo-thumb-item" onclick="removeDraftPhoto(${idx})" title="Clique para remover">
                  📷 ${p.caption} ✕
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:12px 14px;margin-bottom:18px;font-size:12.5px;color:#1e40af;">
          <strong>🔄 Integração Automática:</strong> Ao registrar este chamado, uma Pendência é criada automaticamente para o Gestor acompanhar até a conclusão.
        </div>

        <button type="submit" class="btn-primary-blue">
          Enviar chamado para a Administradora
        </button>
      </form>
    </div>
  `;
}

function snapshotTicketDraft() {
  AppState.draftTicket = {
    condo: document.getElementById('newTicketCondo')?.value || AppState.draftTicket?.condo || '',
    unit: document.getElementById('newTicketUnit')?.value ?? AppState.draftTicket?.unit ?? '',
    category: document.getElementById('newTicketCategory')?.value || AppState.draftTicket?.category || '',
    title: document.getElementById('newTicketTitle')?.value || AppState.draftTicket?.title || '',
    desc: document.getElementById('newTicketDesc')?.value || AppState.draftTicket?.desc || ''
  };
}

function handleFilePhotoSelect(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  snapshotTicketDraft();
  const name = file.name.slice(0, 22);
  const reader = new FileReader();
  reader.onload = function(ev) {
    const img = new Image();
    img.onload = function() {
      const maxDim = 800;
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      AppState.draftPhotos.push({ caption: name, imageData: canvas.toDataURL('image/jpeg', 0.75) });
      showToast('Foto anexada!');
      renderAll();
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function removeDraftPhoto(idx) {
  snapshotTicketDraft();
  AppState.draftPhotos.splice(idx, 1);
  renderAll();
}

async function submitNewResidentTicket(e) {
  e.preventDefault();
  const condoEl = document.getElementById('newTicketCondo');
  const unitEl = document.getElementById('newTicketUnit');
  const category = document.getElementById('newTicketCategory')?.value || '';
  const title = document.getElementById('newTicketTitle')?.value.trim() || '';
  const description = document.getElementById('newTicketDesc')?.value.trim() || '';
  if (!title) {
    showToast('Informe o título do problema.');
    return;
  }

  const user = AppState.db.currentUser.resident;
  const condoName = (condoEl ? condoEl.value.trim() : '') || user.condoName || AppState.db.condos[0]?.name || 'Condomínio';
  const unit = (unitEl ? unitEl.value.trim() : '') || user.unit || 'Unidade não informada';

  if (unitEl && unitEl.value.trim()) user.unit = unitEl.value.trim();
  if (condoEl && condoEl.value.trim()) user.condoName = condoEl.value.trim();

  const num = 1000 + AppState.db.tickets.length + 1;
  const newTicketId = `#CH-${num}`;
  const newPendingId = `pend-${Date.now()}`;
  const today = todayFormatted();

  const newTicket = {
    id: newTicketId,
    title,
    category: category || 'Manutenção Geral',
    description,
    date: today,
    shortDate: today.slice(0, 5),
    status: 'Aberto',
    priority: category === 'Elevadores' || category === 'Hidráulica / Infiltração' ? 'Alta' : 'Média',
    condoName,
    unit,
    author: user.fullName || 'Condômino',
    residentCpf: user.cpf || '',
    visibleToResident: true,
    linkedPendingId: newPendingId,
    photos: [...AppState.draftPhotos],
    history: [
      { date: today, text: 'Chamado aberto pelo condômino e convertido em Pendência para a gestão.' }
    ]
  };

  const newPending = {
    id: newPendingId,
    title,
    subtitle: description.slice(0, 70),
    condoName,
    date: today.slice(0, 5),
    priority: newTicket.priority === 'Alta' ? 'Urgente' : 'Média',
    status: 'Em análise',
    origin: `Chamado ${newTicketId}`,
    linkedTicketId: newTicketId
  };

  AppState.db.tickets.unshift(newTicket);
  AppState.db.pendings.unshift(newPending);
  window.CondoData.saveDB(AppState.db);

  if (window.CondoCloud && window.CondoCloud.isCloudEnabled()) {
    const resAuth = AppState.db.session.residentAuth;
    const sb = window.CondoCloud.getSupabaseClient();
    if (resAuth && sb) {
      try {
        const { error } = await sb.rpc('resident_create_ticket', {
          p_cpf: resAuth.cpf,
          p_password: resAuth.password,
          p_ticket_id: newTicket.id,
          p_pending_id: newPending.id,
          p_title: newTicket.title,
          p_category: newTicket.category,
          p_description: newTicket.description,
          p_priority: newTicket.priority,
          p_condo_name: newTicket.condoName,
          p_unit: newTicket.unit,
          p_author: newTicket.author,
          p_date: newTicket.date,
          p_short_date: newTicket.shortDate,
          p_photos: newTicket.photos
        });
        if (error) console.error('Erro RPC resident_create_ticket:', error);
      } catch (err) {
        console.error('Erro ao enviar chamado para nuvem:', err);
      }
    } else {
      syncAdminRow('tickets', {
        id: newTicket.id,
        title: newTicket.title,
        category: newTicket.category,
        description: newTicket.description,
        date: newTicket.date,
        short_date: newTicket.shortDate,
        status: newTicket.status,
        priority: newTicket.priority,
        condo_name: newTicket.condoName,
        unit: newTicket.unit,
        author: newTicket.author,
        resident_cpf: newTicket.residentCpf,
        visible_to_resident: newTicket.visibleToResident,
        linked_pending_id: newTicket.linkedPendingId,
        photos: newTicket.photos,
        history: newTicket.history
      });
      syncAdminRow('pendings', {
        id: newPending.id,
        title: newPending.title,
        subtitle: newPending.subtitle,
        condo_name: newPending.condoName,
        date: newPending.date,
        priority: newPending.priority,
        status: newPending.status,
        origin: newPending.origin,
        linked_ticket_id: newPending.linkedTicketId
      });
    }
  }

  AppState.draftPhotos = [];
  AppState.draftTicket = null;
  AppState.residentScreen = 'res-meus-chamados';
  showToast(`Chamado ${newTicketId} enviado com sucesso!`);
  renderAll();
}

function renderResMeusChamados() {
  const user = AppState.db.currentUser.resident || {};
  const userCpfDigits = String(user.cpf || '').replace(/\D/g, '');
  const myTickets = (AppState.db.tickets || []).filter(t => {
    if (!userCpfDigits) return true;
    const tCpfDigits = String(t.residentCpf || '').replace(/\D/g, '');
    if (tCpfDigits) return tCpfDigits === userCpfDigits;
    return t.author === user.fullName;
  });
  const openCount = myTickets.filter(t => t.status !== 'Concluído').length;

  const filtered = myTickets.filter(t => {
    if (AppState.myTicketsTab === 'Em aberto') return t.status !== 'Concluído';
    if (AppState.myTicketsTab === 'Concluídos') return t.status === 'Concluído';
    return true;
  });

  return `
    <div class="section-header-row">
      <div class="filter-tabs" style="margin-bottom:0;">
        <button class="filter-pill ${AppState.myTicketsTab === 'Todos' ? 'active' : ''}" onclick="AppState.myTicketsTab='Todos'; renderAll();">
          Todos (${myTickets.length})
        </button>
        <button class="filter-pill ${AppState.myTicketsTab === 'Em aberto' ? 'active' : ''}" onclick="AppState.myTicketsTab='Em aberto'; renderAll();">
          Em aberto (${openCount})
        </button>
        <button class="filter-pill ${AppState.myTicketsTab === 'Concluídos' ? 'active' : ''}" onclick="AppState.myTicketsTab='Concluídos'; renderAll();">
          Concluídos
        </button>
      </div>
      <button class="btn-solid-sm" onclick="navigateResident('res-novo-chamado')">+ Novo Chamado</button>
    </div>

    ${filtered.length === 0 ? `
      <div class="empty-state-box">
        <div class="empty-icon">🔧</div>
        <h4>Nenhum chamado registrado</h4>
        <p>Abra um chamado para reportar problemas ou solicitar manutenção no condomínio.</p>
        <button class="btn-solid-sm" onclick="navigateResident('res-novo-chamado')">+ Abrir Chamado</button>
      </div>
    ` : `
      <div class="cards-grid-list">
        ${filtered.map(t => {
          let badgeClass = 'info';
          let badgeIcon = '⏳';
          if (t.status === 'Em andamento') { badgeClass = 'open'; badgeIcon = '🔔'; }
          if (t.status === 'Concluído') { badgeClass = 'paid'; badgeIcon = '✓'; }

          return `
            <div class="app-card clickable" onclick="openTicketModal('resident', '${t.id}')">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <span style="font-size:12.5px;font-weight:700;color:#64748b;">${t.id}</span>
                <span class="status-badge ${badgeClass}">${badgeIcon} ${t.status}</span>
              </div>
              <h4 style="font-size:15px;font-weight:700;color:#0f172a;">${t.title}</h4>
              <p style="font-size:13px;color:#475569;margin-top:4px;">${t.description.slice(0, 80)}${t.description.length > 80 ? '...' : ''}</p>
              <div style="margin-top:12px;padding-top:10px;border-top:1px solid #f1f5f9;display:flex;justify-content:space-between;font-size:12px;color:#64748b;">
                <span>${t.category}</span>
                <span>Aberto em ${t.date}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;
}

function renderResDocumentos() {
  const tabs = ['Todos', 'Regulamentos', 'Atas'];
  const filtered = AppState.db.documents.filter(d => {
    if (AppState.docsTab === 'Todos') return true;
    return d.category === AppState.docsTab;
  });

  return `
    <div class="section-header-row">
      <div class="filter-tabs" style="margin-bottom:0;">
        ${tabs.map(t => `
          <button class="filter-pill ${AppState.docsTab === t ? 'active' : ''}" onclick="AppState.docsTab='${t}'; renderAll();">${t}</button>
        `).join('')}
      </div>
      <button class="btn-solid-sm" onclick="openNewDocumentModal()">+ Adicionar Documento</button>
    </div>

    ${filtered.length === 0 ? `
      <div class="empty-state-box">
        <div class="empty-icon">📁</div>
        <h4>Nenhum documento cadastrado</h4>
        <p>Adicione regulamentos internos, atas de assembleia ou prestações de contas.</p>
        <button class="btn-solid-sm" onclick="openNewDocumentModal()">+ Cadastrar Documento</button>
      </div>
    ` : `
      <div class="cards-grid-list">
        ${filtered.map(doc => `
          <div class="app-card clickable" onclick="openDocumentModal('${doc.id}')">
            <div class="notice-item">
              <div class="notice-left">
                <div class="notice-icon-box" style="background:#dbeafe;color:#1d4ed8">
                  ${Icons.doc}
                </div>
                <div class="notice-info">
                  <h4>${doc.title}</h4>
                  <p>${doc.category} · ${doc.size} · ${doc.updatedAt}</p>
                </div>
              </div>
              ${Icons.chevronRight}
            </div>
          </div>
        `).join('')}
      </div>
    `}
  `;
}

function renderResReservas() {
  return `
    <div class="section-header-row">
      <div class="filter-tabs" style="margin-bottom:0;">
        <button class="filter-pill ${AppState.reservasTab === 'Reservas' ? 'active' : ''}" onclick="AppState.reservasTab='Reservas'; renderAll();">
          Áreas Comuns e Reservas (${AppState.db.spaces.length})
        </button>
        <button class="filter-pill ${AppState.reservasTab === 'Comunicados' ? 'active' : ''}" onclick="AppState.reservasTab='Comunicados'; renderAll();">
          Mural de Comunicados (${AppState.db.notices.length})
        </button>
      </div>

      ${AppState.reservasTab === 'Reservas' ? `
        <button class="btn-solid-sm" onclick="openNewSpaceModal()">+ Cadastrar Área Comum</button>
      ` : `
        <button class="btn-solid-sm" onclick="openNewNoticeModal()">+ Publicar Comunicado</button>
      `}
    </div>

    ${AppState.reservasTab === 'Reservas' ? (
      AppState.db.spaces.length === 0 ? `
        <div class="empty-state-box">
          <div class="empty-icon">📅</div>
          <h4>Nenhuma área comum cadastrada</h4>
          <p>Cadastre espaços como Salão de Festas, Churrasqueira ou Quadra para agendar reservas.</p>
          <button class="btn-solid-sm" onclick="openNewSpaceModal()">+ Cadastrar Área Comum</button>
        </div>
      ` : `
        <div class="cards-grid-list">
          ${AppState.db.spaces.map(sp => `
            <div class="app-card" style="display:flex;gap:16px;align-items:center;">
              <div style="width:72px;height:72px;border-radius:12px;background:linear-gradient(135deg,#2563eb,#1d4ed8);display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0;color:#fff;">
                🏛️
              </div>
              <div style="flex:1;">
                <h4 style="font-size:15px;font-weight:700;color:#0f172a;">${sp.name}</h4>
                <p style="font-size:12.5px;color:#64748b;margin:3px 0 6px;">${sp.subtitle} · ${sp.fee}</p>
                <p style="font-size:12px;color:#059669;margin-bottom:10px;">${sp.reservations.length} reserva(s) agendada(s)</p>
                <button class="btn-solid-sm" onclick="openSpaceReserveModal('${sp.id}')">
                  Agendar Reserva
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      `
    ) : (
      AppState.db.notices.length === 0 ? `
        <div class="empty-state-box">
          <div class="empty-icon">📢</div>
          <h4>Nenhum comunicado publicado</h4>
          <p>Publique avisos de manutenção, assembleias ou eventos para os moradores.</p>
          <button class="btn-solid-sm" onclick="openNewNoticeModal()">+ Novo Comunicado</button>
        </div>
      ` : `
        <div class="cards-grid-list">
          ${AppState.db.notices.map(n => `
            <div class="app-card clickable" onclick="openNoticeModal('${n.id}')">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span class="status-badge info">${n.category}</span>
                <span style="font-size:12px;color:#64748b;">${n.dateLabel}</span>
              </div>
              <h4 style="font-size:15px;font-weight:700;color:#0f172a;margin-bottom:6px;">${n.title}</h4>
              <p style="font-size:13px;color:#475569;line-height:1.5;">${n.content}</p>
            </div>
          `).join('')}
        </div>
      `
    )}
  `;
}

/* ==========================================================================
   VISÃO DO GESTOR / ADMINISTRADORA
   ========================================================================== */
function renderAdminViewport() {
  switch (AppState.adminScreen) {
    case 'adm-dashboard': return renderAdmDashboard();
    case 'adm-condominios': return renderAdmCondominios();
    case 'adm-condominos': return renderAdmCondominos();
    case 'adm-agenda': return renderAdmAgenda();
    case 'adm-vistoria': return renderAdmVistoria();
    case 'adm-pendencias': return renderAdmPendencias();
    case 'adm-chamados': return renderAdmChamados();
    case 'adm-relatorio': return renderAdmRelatorio();
    default: return renderAdmDashboard();
  }
}

function renderAdmDashboard() {
  const totalCondos = AppState.db.condos.length;
  const totalResidents = (AppState.db.residents || []).length;
  const totalUnits = AppState.db.condos.reduce((acc, c) => acc + Number(c.units || 0), 0);
  const totalInspections = AppState.db.inspections.length;
  const doneInspections = AppState.db.inspections.filter(i => i.status === 'Concluída').length;
  const pendInspections = totalInspections - doneInspections;

  const activeTickets = AppState.db.tickets.filter(t => t.status !== 'Concluído').length;
  const openBoletos = AppState.db.boletos.filter(b => b.status !== 'Pago').length;
  const totalBoletos = AppState.db.boletos.length;
  const defaultRate = totalBoletos > 0 ? Math.round((openBoletos / totalBoletos) * 100) + '%' : '0%';
  const activePendings = AppState.db.pendings.filter(p => p.status !== 'Resolvida').length;

  return `
    <div class="kpi-grid-2x3">
      <div class="kpi-card" onclick="navigateAdmin('adm-condominios')">
        <div class="kpi-top">🏢 Condomínios</div>
        <div class="kpi-number">${totalCondos}</div>
        <div class="kpi-sub pos">Gerenciar carteira →</div>
      </div>

      <div class="kpi-card" onclick="navigateAdmin('adm-condominos')">
        <div class="kpi-top">👥 Condôminos</div>
        <div class="kpi-number">${totalResidents}</div>
        <div class="kpi-sub pos">Cadastrar moradores →</div>
      </div>

      <div class="kpi-card" onclick="navigateAdmin('adm-condominios')">
        <div class="kpi-top">🔑 Unidades</div>
        <div class="kpi-number">${totalUnits}</div>
        <div class="kpi-sub">Total administrado</div>
      </div>

      <div class="kpi-card" onclick="navigateAdmin('adm-agenda')">
        <div class="kpi-top">📋 Vistorias</div>
        <div class="kpi-number">${totalInspections}</div>
        <div class="kpi-sub">
          <span style="color:#059669;">✓ ${doneInspections} concluídas</span>
          <span style="color:#d97706;">⏳ ${pendInspections} pendentes</span>
        </div>
      </div>

      <div class="kpi-card" onclick="navigateAdmin('adm-chamados')">
        <div class="kpi-top">🔧 Chamados Ativos</div>
        <div class="kpi-number">${activeTickets}</div>
        <div class="kpi-sub">Total registrado: ${AppState.db.tickets.length}</div>
      </div>

      <div class="kpi-card" onclick="openNewBoletoModal()">
        <div class="kpi-top">📄 Boletos em Aberto</div>
        <div class="kpi-number">${openBoletos}</div>
        <div class="kpi-sub" style="color:#2563eb;">+ Emitir novo boleto</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-top">📊 Inadimplência</div>
        <div class="kpi-number">${defaultRate}</div>
        <div class="kpi-sub">Sobre boletos lançados</div>
      </div>

      <div class="kpi-card" onclick="navigateAdmin('adm-pendencias')">
        <div class="kpi-top">⚠️ Pendências</div>
        <div class="kpi-number">${activePendings}</div>
        <div class="kpi-sub">Aguardando solução</div>
      </div>

      <div class="kpi-card" onclick="navigateAdmin('adm-relatorio')">
        <div class="kpi-top">📑 Relatórios PDF</div>
        <div class="kpi-number">${doneInspections}</div>
        <div class="kpi-sub pos">Consultar laudos →</div>
      </div>
    </div>

    <div class="section-header-row">
      <h3>Cadastros Rápidos da Administradora</h3>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;">
      <button class="btn-outline-sm" style="padding:14px;" onclick="openNewCondoModal()">🏢 + Cadastrar Condomínio</button>
      <button class="btn-outline-sm" style="padding:14px;" onclick="openNewResidentModal()">👥 + Cadastrar Condômino</button>
      <button class="btn-outline-sm" style="padding:14px;" onclick="openNewInspectionModal()">📋 + Agendar Vistoria</button>
      <button class="btn-outline-sm" style="padding:14px;" onclick="openNewPendingModal()">⚠️ + Registrar Pendência</button>
      <button class="btn-outline-sm" style="padding:14px;" onclick="openNewBoletoModal()">📄 + Emitir Boleto</button>
      <button class="btn-outline-sm" style="padding:14px;" onclick="openNewNoticeModal()">📢 + Publicar Comunicado</button>
      <button class="btn-outline-sm" style="padding:14px;" onclick="openNewSpaceModal()">🏛️ + Cadastrar Área Comum</button>
      <button class="btn-outline-sm" style="padding:14px;" onclick="openNewDocumentModal()">📁 + Publicar Documento</button>
    </div>
  `;
}

function renderAdmCondominios() {
  const condos = AppState.db.condos.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(AppState.condosSearch.toLowerCase()) ||
                          c.city.toLowerCase().includes(AppState.condosSearch.toLowerCase());
    if (!matchesSearch) return false;
    if (AppState.condosTab === 'Ativos') return c.status === 'Ativo';
    if (AppState.condosTab === 'Inativos') return c.status !== 'Ativo';
    return true;
  });

  return `
    <div class="section-header-row">
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;flex:1;">
        <input
          id="condosSearchInput"
          type="text"
          class="form-control"
          style="max-width:340px;"
          placeholder="🔍 Buscar condomínio ou cidade..."
          value="${AppState.condosSearch}"
          oninput="AppState.condosSearch = this.value; renderAll();"
        />
        <div class="filter-tabs" style="margin-bottom:0;">
          <button class="filter-pill ${AppState.condosTab === 'Todos' ? 'active' : ''}" onclick="AppState.condosTab='Todos'; renderAll();">
            Todos (${AppState.db.condos.length})
          </button>
          <button class="filter-pill ${AppState.condosTab === 'Ativos' ? 'active' : ''}" onclick="AppState.condosTab='Ativos'; renderAll();">
            Ativos
          </button>
        </div>
      </div>

      <button class="btn-solid-sm" onclick="openNewCondoModal()">+ Novo Condomínio</button>
    </div>

    ${condos.length === 0 ? `
      <div class="empty-state-box">
        <div class="empty-icon">🏢</div>
        <h4>Nenhum condomínio cadastrado</h4>
        <p>Cadastre os prédios e condomínios administrados para gerenciar unidades e vistorias.</p>
        <button class="btn-solid-sm" onclick="openNewCondoModal()">+ Cadastrar Primeiro Condomínio</button>
      </div>
    ` : `
      <div class="cards-grid-list">
        ${condos.map(c => `
          <div class="app-card clickable" onclick="openCondoDetailModal('${c.id}')">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
              <div style="display:flex;align-items:center;gap:14px;">
                <div class="shortcut-icon blue" style="flex-shrink:0;">${Icons.building}</div>
                <div>
                  <h4 style="font-size:15px;font-weight:700;color:#0f172a;">${c.name}</h4>
                  <p style="font-size:12.5px;color:#64748b;">${c.city}</p>
                  <p style="font-size:12.5px;font-weight:600;color:#334155;margin-top:3px;">${c.units} unidades · Síndico: ${c.syndic}</p>
                </div>
              </div>
              <span class="status-badge ${c.status === 'Ativo' ? 'paid' : 'open'}">${c.status}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `}
  `;
}

function renderAdmCondominos() {
  const hasCondos = AppState.db.condos.length > 0;
  const residentsAll = AppState.db.residents || [];
  const activeTab = AppState.condominosTab === 'Importar' ? 'Importar' : 'Lista';

  const residents = residentsAll.filter(r => {
    const q = AppState.condominosSearch.toLowerCase();
    const matchesSearch = !q ||
      r.fullName.toLowerCase().includes(q) ||
      r.cpf.toLowerCase().includes(q) ||
      r.unit.toLowerCase().includes(q) ||
      r.condoName.toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (AppState.condominosCondoFilter !== 'Todos') {
      return r.condoId === AppState.condominosCondoFilter || r.condoName === AppState.condominosCondoFilter;
    }
    return true;
  });

  return `
    <div class="section-header-row">
      <div class="filter-tabs" style="margin-bottom:0;">
        <button class="filter-pill ${activeTab === 'Lista' ? 'active' : ''}" onclick="AppState.condominosTab='Lista'; renderAll();">
          👥 Lista de Condôminos (${residentsAll.length})
        </button>
        <button class="filter-pill ${activeTab === 'Importar' ? 'active' : ''}" onclick="AppState.condominosTab='Importar'; renderAll();">
          📥 Importar em Lote
        </button>
      </div>

      ${hasCondos ? `
        <button class="btn-solid-sm" onclick="openNewResidentModal()">+ Cadastrar Condômino</button>
      ` : `
        <button class="btn-solid-sm" onclick="openNewCondoModal()">+ Cadastrar Condomínio Primeiro</button>
      `}
    </div>

    ${!hasCondos ? `
      <div class="empty-state-box">
        <div class="empty-icon">🏢</div>
        <h4>Cadastre um condomínio primeiro</h4>
        <p>Para cadastrar ou importar seus condôminos, primeiro cadastre ao menos um condomínio.</p>
        <button class="btn-solid-sm" onclick="openNewCondoModal()">+ Cadastrar Primeiro Condomínio</button>
      </div>
    ` : activeTab === 'Importar' ? renderAdmCondominosImport() : `
      <div class="section-header-row" style="margin-top:8px;">
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;flex:1;">
          <input
            id="condominosSearchInput"
            type="text"
            class="form-control"
            style="max-width:300px;"
            placeholder="🔍 Buscar morador, CPF ou unidade..."
            value="${AppState.condominosSearch}"
            oninput="AppState.condominosSearch = this.value; renderAll();"
          />
          <select class="form-control" style="max-width:240px;" onchange="AppState.condominosCondoFilter = this.value; renderAll();">
            <option value="Todos" ${AppState.condominosCondoFilter === 'Todos' ? 'selected' : ''}>Todos os condomínios (${residentsAll.length})</option>
            ${AppState.db.condos.map(c => `
              <option value="${c.id}" ${AppState.condominosCondoFilter === c.id ? 'selected' : ''}>${c.name}</option>
            `).join('')}
          </select>
        </div>
      </div>

      ${residents.length === 0 ? `
        <div class="empty-state-box">
          <div class="empty-icon">👥</div>
          <h4>Nenhum condômino cadastrado</h4>
          <p>Cadastre um morador manualmente ou use a aba <strong>Importar em Lote</strong> para subir sua planilha de uma vez.</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn-solid-sm" onclick="openNewResidentModal()">+ Cadastrar Condômino</button>
            <button class="btn-outline-sm" onclick="AppState.condominosTab='Importar'; renderAll();">📥 Importar Planilha / Lista</button>
          </div>
        </div>
      ` : `
        <div class="cards-grid-list">
          ${residents.map(r => `
            <div class="app-card clickable" onclick="openResidentDetailModal('${r.id}')">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
                <div style="display:flex;align-items:center;gap:14px;">
                  <div class="shortcut-icon green" style="flex-shrink:0;">${Icons.users}</div>
                  <div>
                    <h4 style="font-size:15px;font-weight:700;color:#0f172a;">${r.fullName}</h4>
                    <p style="font-size:12.5px;color:#64748b;">CPF: ${r.cpf}${r.email ? ` · ${r.email}` : ''}</p>
                    <p style="font-size:12.5px;font-weight:600;color:#334155;margin-top:3px;">🏢 ${r.condoName} · 🔑 ${r.unit}</p>
                  </div>
                </div>
                <span class="status-badge paid">${r.status || 'Ativo'}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    `}
  `;
}

function renderAdmCondominosImport() {
  const condos = AppState.db.condos || [];
  const selectedCondoId = AppState.importCondoId || condos[0]?.id || '';
  const rows = AppState.importPreviewRows || [];
  const validRows = rows.filter(r => r.valid);
  const invalidRows = rows.filter(r => !r.valid);

  return `
    <div class="app-card" style="margin-bottom:18px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div>
          <h4 style="font-size:16px;font-weight:800;color:#0f172a;">Importar Moradores em Lote</h4>
          <p style="font-size:13px;color:#475569;margin-top:3px;">
            Envie uma planilha <strong>Excel (.xlsx / .xls)</strong>, <strong>CSV</strong> ou <strong>TXT</strong> com Nome e CPF (Unidade e E-mail são opcionais).
          </p>
        </div>
        <button class="btn-outline-sm" onclick="downloadResidentsTemplateCSV()">📄 Baixar Modelo (.csv)</button>
      </div>

      <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:12px 14px;margin-bottom:16px;font-size:12.5px;color:#1e40af;">
        <strong>🔐 Senha padrão automática:</strong> A senha inicial de acesso de cada morador importado será automaticamente os <strong>6 primeiros dígitos do CPF</strong> (apenas números).
      </div>

      <div class="form-group">
        <label class="form-label">1. Selecione o Condomínio de Destino</label>
        <select id="importCondoSelect" class="form-control" style="max-width:420px;" onchange="AppState.importCondoId = this.value;">
          ${condos.map(c => `<option value="${c.id}" ${c.id === selectedCondoId ? 'selected' : ''}>${c.name}</option>`).join('')}
        </select>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;margin-top:12px;">
        <div>
          <label class="form-label">2A. Enviar Arquivo (Excel, CSV ou TXT)</label>
          <div class="photo-upload-dropzone" onclick="document.getElementById('residentsImportFile').click()">
            <div style="font-size:26px;margin-bottom:6px;">📂</div>
            <div style="font-size:13.5px;font-weight:700;color:#334155;">Clique para selecionar o documento</div>
            <div style="font-size:12px;color:#64748b;margin-top:3px;">Colunas: Nome, CPF (e opcionalmente Unidade, E-mail)</div>
          </div>
          <input type="file" id="residentsImportFile" accept=".xlsx,.xls,.csv,.txt" style="display:none;" onchange="handleResidentsImportFile(event)" />
        </div>

        <div>
          <label class="form-label">2B. Ou cole a lista diretamente aqui</label>
          <textarea
            id="importPasteTextarea"
            class="form-control"
            rows="4"
            placeholder="Exemplo (um morador por linha):&#10;Maria da Silva; 123.456.789-00; Apto 101&#10;João Souza, 98765432100"
            oninput="AppState.importPasteText = this.value;"
          >${AppState.importPasteText || ''}</textarea>
          <button class="btn-outline-sm" style="margin-top:8px;" onclick="parsePastedResidentsList()">
            🔍 Processar Lista Colada
          </button>
        </div>
      </div>
    </div>

    ${rows.length > 0 ? `
      <div class="app-card">
        <div class="section-header-row">
          <div>
            <h3>Pré-visualização (${rows.length} linha(s))</h3>
            <p style="font-size:12.5px;color:#64748b;margin-top:2px;">
              ✅ <strong style="color:#059669;">${validRows.length} pronto(s)</strong> · ⚠️ <strong style="color:#d97706;">${invalidRows.length} ignorado(s)</strong>
            </p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn-outline-sm" onclick="clearResidentsImportPreview()" ${AppState.importInProgress ? 'disabled' : ''}>Limpar Lista</button>
            <button class="btn-solid-sm" onclick="executeResidentsBatchImport()" ${validRows.length === 0 || AppState.importInProgress ? 'disabled' : ''}>
              ${AppState.importInProgress ? (AppState.importProgressText || 'Importando...') : `✓ Confirmar Importação (${validRows.length})`}
            </button>
          </div>
        </div>

        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:13px;">
            <thead>
              <tr style="border-bottom:2px solid #e2e8f0;text-align:left;color:#475569;">
                <th style="padding:10px 8px;">Nome</th>
                <th style="padding:10px 8px;">CPF</th>
                <th style="padding:10px 8px;">Unidade</th>
                <th style="padding:10px 8px;">Senha Inicial</th>
                <th style="padding:10px 8px;">Status</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map(r => `
                <tr style="border-bottom:1px solid #f1f5f9;">
                  <td style="padding:10px 8px;font-weight:600;color:#0f172a;">${r.fullName || '—'}</td>
                  <td style="padding:10px 8px;font-family:monospace;">${r.cpf || r.rawCpf || '—'}</td>
                  <td style="padding:10px 8px;">${r.unit || 'A definir'}</td>
                  <td style="padding:10px 8px;font-family:monospace;color:#64748b;">${r.valid ? r.password : '—'}</td>
                  <td style="padding:10px 8px;">
                    <span class="status-badge ${r.valid ? 'paid' : 'overdue'}">
                      ${r.valid ? '✓ Pronto' : r.error}
                    </span>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    ` : ''}
  `;
}

function formatCPFFromDigits(digits) {
  if (digits.length !== 11) return digits;
  return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

function normalizeHeaderKey(val) {
  return String(val || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function parseResidentRowsMatrix(matrix) {
  const cleanMatrix = (matrix || []).filter(row =>
    Array.isArray(row) && row.some(cell => String(cell ?? '').trim() !== '')
  );
  if (cleanMatrix.length === 0) {
    AppState.importPreviewRows = [];
    showToast('Nenhuma linha válida encontrada no documento.');
    renderAll();
    return;
  }

  const firstRowNorm = cleanMatrix[0].map(normalizeHeaderKey);
  const hasHeader = firstRowNorm.some(h => h.includes('nome') || h.includes('cpf') || h.includes('morador'));

  let nameIdx = 0;
  let cpfIdx = 1;
  let unitIdx = 2;
  let emailIdx = 3;
  let startRow = 0;

  if (hasHeader) {
    startRow = 1;
    const foundName = firstRowNorm.findIndex(h => h.includes('nome') || h.includes('morador'));
    const foundCpf = firstRowNorm.findIndex(h => h.includes('cpf'));
    const foundUnit = firstRowNorm.findIndex(h => h.includes('unidade') || h.includes('apto') || h.includes('apartamento') || h.includes('bloco'));
    const foundEmail = firstRowNorm.findIndex(h => h.includes('email') || h.includes('e-mail'));
    if (foundName !== -1) nameIdx = foundName;
    if (foundCpf !== -1) cpfIdx = foundCpf;
    unitIdx = foundUnit;
    emailIdx = foundEmail;
  }

  const existingCpfs = new Set((AppState.db.residents || []).map(r => String(r.cpf || '').replace(/\D/g, '')));
  const batchCpfs = new Set();
  const parsedRows = [];

  for (let i = startRow; i < cleanMatrix.length; i++) {
    const row = cleanMatrix[i];
    const fullName = String(row[nameIdx] ?? '').trim();
    const rawCpf = String(row[cpfIdx] ?? '').trim();
    const cpfDigits = rawCpf.replace(/\D/g, '');
    const unit = unitIdx >= 0 ? String(row[unitIdx] ?? '').trim() : '';
    const email = emailIdx >= 0 ? String(row[emailIdx] ?? '').trim() : '';

    if (!fullName && !rawCpf) continue;

    let error = '';
    if (!fullName) {
      error = 'Nome vazio';
    } else if (cpfDigits.length !== 11) {
      error = 'CPF inválido (11 dígitos)';
    } else if (existingCpfs.has(cpfDigits)) {
      error = 'CPF já cadastrado';
    } else if (batchCpfs.has(cpfDigits)) {
      error = 'Duplicado no arquivo';
    }

    if (!error) batchCpfs.add(cpfDigits);

    parsedRows.push({
      fullName,
      rawCpf,
      cpf: cpfDigits.length === 11 ? formatCPFFromDigits(cpfDigits) : rawCpf,
      cpfDigits,
      unit: unit || 'A definir',
      email,
      password: cpfDigits.length >= 6 ? cpfDigits.slice(0, 6) : '',
      valid: !error,
      error
    });
  }

  AppState.importPreviewRows = parsedRows;
  showToast(`${parsedRows.length} linha(s) analisada(s)!`);
  renderAll();
}

function splitDelimitedTextToMatrix(text) {
  return String(text || '')
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      if (line.includes('\t')) return line.split('\t').map(s => s.trim());
      if (line.includes(';')) return line.split(';').map(s => s.trim());
      return line.split(',').map(s => s.trim());
    });
}

function handleResidentsImportFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const isText = /\.(csv|txt)$/i.test(file.name);
  const reader = new FileReader();

  reader.onload = function(e) {
    try {
      if (window.XLSX && !isText) {
        const wb = window.XLSX.read(e.target.result, { type: 'array' });
        const firstSheet = wb.Sheets[wb.SheetNames[0]];
        const matrix = window.XLSX.utils.sheet_to_json(firstSheet, { header: 1, raw: false, defval: '' });
        parseResidentRowsMatrix(matrix);
      } else if (window.XLSX && isText) {
        const wb = window.XLSX.read(e.target.result, { type: 'string' });
        const firstSheet = wb.Sheets[wb.SheetNames[0]];
        const matrix = window.XLSX.utils.sheet_to_json(firstSheet, { header: 1, raw: false, defval: '' });
        parseResidentRowsMatrix(matrix);
      } else {
        parseResidentRowsMatrix(splitDelimitedTextToMatrix(e.target.result));
      }
    } catch (err) {
      console.error('Erro ao ler arquivo de importação:', err);
      showToast('Não foi possível ler o arquivo. Verifique o formato (.xlsx ou .csv).');
    }
  };

  if (isText) {
    reader.readAsText(file, 'UTF-8');
  } else {
    reader.readAsArrayBuffer(file);
  }
}

function parsePastedResidentsList() {
  const text = AppState.importPasteText || document.getElementById('importPasteTextarea')?.value || '';
  if (!text.trim()) {
    showToast('Cole a lista de moradores antes de processar.');
    return;
  }
  parseResidentRowsMatrix(splitDelimitedTextToMatrix(text));
}

function clearResidentsImportPreview() {
  AppState.importPreviewRows = [];
  AppState.importPasteText = '';
  renderAll();
}

function downloadResidentsTemplateCSV() {
  const csv = '\uFEFFNome;CPF;Unidade;E-mail\nMaria da Silva;123.456.789-00;Apto 101 - Bloco A;maria@email.com\nJoão Souza;987.654.321-00;Apto 102 - Bloco A;\n';
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'modelo_condominos.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Modelo CSV baixado!');
}

async function executeResidentsBatchImport() {
  const condoId = AppState.importCondoId || document.getElementById('importCondoSelect')?.value || AppState.db.condos[0]?.id;
  const condo = AppState.db.condos.find(c => c.id === condoId);
  const validRows = (AppState.importPreviewRows || []).filter(r => r.valid);

  if (!condo || validRows.length === 0) {
    showToast('Selecione um condomínio e tenha ao menos 1 morador válido.');
    return;
  }

  AppState.importInProgress = true;
  let importedCount = 0;
  let failedCount = 0;
  const cloudOn = window.CondoCloud && window.CondoCloud.isCloudEnabled() && AppState.db.currentUser.admin?.id;

  for (let i = 0; i < validRows.length; i++) {
    const r = validRows[i];
    AppState.importProgressText = `Importando ${i + 1} de ${validRows.length}...`;
    renderAll();

    const newId = `res-${Date.now()}-${i}`;
    if (cloudOn) {
      const cloudRes = await window.CondoCloud.createResidentCloud({
        id: newId,
        condoId: condo.id,
        condoName: condo.name,
        fullName: r.fullName,
        cpf: r.cpf,
        email: r.email || '',
        unit: r.unit || 'A definir',
        password: r.password
      });
      if (!cloudRes.ok) {
        failedCount++;
        continue;
      }
    }

    AppState.db.residents.unshift({
      id: newId,
      condoId: condo.id,
      condoName: condo.name,
      fullName: r.fullName,
      cpf: r.cpf,
      email: r.email || '',
      unit: r.unit || 'A definir',
      password: r.password,
      status: 'Ativo'
    });
    importedCount++;
  }

  window.CondoData.saveDB(AppState.db);
  AppState.importInProgress = false;
  AppState.importProgressText = '';
  AppState.importPreviewRows = [];
  AppState.importPasteText = '';
  AppState.condominosTab = 'Lista';

  showToast(
    failedCount > 0
      ? `${importedCount} importado(s) e ${failedCount} falharam.`
      : `${importedCount} condômino(s) importado(s) com sucesso!`
  );
  renderAll();
}

function renderAdmAgenda() {
  const inspections = AppState.db.inspections;

  return `
    <div class="section-header-row">
      <h3>Programação de Inspeções Prediais</h3>
      <button class="btn-solid-sm" onclick="openNewInspectionModal()">+ Agendar Nova Vistoria</button>
    </div>

    ${inspections.length === 0 ? `
      <div class="empty-state-box">
        <div class="empty-icon">📋</div>
        <h4>Nenhuma vistoria agendada</h4>
        <p>Agende uma vistoria para preencher o checklist, anexar fotos de campo e gerar laudos.</p>
        <button class="btn-solid-sm" onclick="openNewInspectionModal()">+ Agendar Vistoria</button>
      </div>
    ` : `
      <div class="cards-grid-list">
        ${inspections.map(ins => `
          <div class="app-card clickable" onclick="openInspectionScreen('${ins.id}')">
            <div class="timeline-item">
              <div class="timeline-hour">${ins.time}</div>
              <div style="flex:1;">
                <h4 style="font-size:15px;font-weight:700;color:#0f172a;">${ins.condoName}</h4>
                <p style="font-size:12.5px;color:#64748b;">${ins.type} · Data: ${ins.date}</p>
                <p style="font-size:12px;color:#475569;margin-top:2px;">Responsável: ${ins.inspector}</p>
              </div>
              <span class="status-badge ${ins.status === 'Concluída' ? 'paid' : 'open'}">${ins.status}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `}
  `;
}

function openInspectionScreen(insId) {
  AppState.activeInspectionId = insId;
  AppState.adminScreen = 'adm-vistoria';
  renderAll();
}

function renderAdmVistoria() {
  const ins = AppState.db.inspections.find(i => i.id === AppState.activeInspectionId) || AppState.db.inspections[0];

  if (!ins) {
    return `
      <div class="empty-state-box">
        <div class="empty-icon">📋</div>
        <h4>Nenhuma vistoria selecionada</h4>
        <p>Agende uma vistoria para iniciar o preenchimento do checklist e registro fotográfico.</p>
        <button class="btn-solid-sm" onclick="openNewInspectionModal()">+ Agendar Vistoria Agora</button>
      </div>
    `;
  }

  const tabs = [
    { key: 'Checklist', label: `Checklist (${ins.checklist.length})` },
    { key: 'Fotos', label: `Fotos (${ins.photos.length})` },
    { key: 'Observações', label: 'Observações de Campo' }
  ];

  return `
    <div class="app-card" style="margin-bottom:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div style="display:flex;gap:14px;align-items:center;">
          <div class="shortcut-icon blue">${Icons.building}</div>
          <div>
            <h4 style="font-size:17px;font-weight:800;color:#0f172a;">${ins.condoName}</h4>
            <p style="font-size:13px;color:#1d4ed8;font-weight:600;">${ins.type} · 📅 ${ins.date} às ${ins.time} · 👤 ${ins.inspector}</p>
          </div>
        </div>
        <div style="display:flex;gap:10px;align-items:center;">
          <span class="status-badge ${ins.status === 'Concluída' ? 'paid' : 'open'}">${ins.status}</span>
          <button class="btn-outline-sm" onclick="navigateAdmin('adm-relatorio')">Ver Relatório PDF</button>
        </div>
      </div>
    </div>

    <div class="section-header-row">
      <div class="filter-tabs" style="margin-bottom:0;">
        ${tabs.map(t => `
          <button class="filter-pill ${AppState.vistoriaTab === t.key ? 'active' : ''}" onclick="AppState.vistoriaTab='${t.key}'; renderAll();">
            ${t.label}
          </button>
        `).join('')}
      </div>

      ${AppState.vistoriaTab === 'Checklist' ? `
        <button class="btn-outline-sm" onclick="openAddChecklistItemModal('${ins.id}')">+ Adicionar Item ao Checklist</button>
      ` : AppState.vistoriaTab === 'Fotos' ? `
        <button class="btn-outline-sm" onclick="openAddVistoriaPhotoModal('${ins.id}')">📷 + Adicionar Foto</button>
      ` : ''}
    </div>

    ${AppState.vistoriaTab === 'Checklist' ? `
      <div>
        ${ins.checklist.map(item => `
          <div class="checklist-row" onclick="toggleChecklistItem('${ins.id}', '${item.id}')">
            <div class="checklist-left">
              <div class="chk-box ${item.checked ? 'checked' : ''}">
                ${item.checked ? Icons.check : ''}
              </div>
              <div>
                <div style="font-size:14px;font-weight:600;color:#0f172a;">${item.name}</div>
                ${item.note ? `<div style="font-size:12px;color:#64748b;">${item.note}</div>` : ''}
              </div>
            </div>
            <span class="status-badge ${item.checked ? 'paid' : 'open'}">
              ${item.checked ? '✓ Verificado' : 'Pendente'}
            </span>
          </div>
        `).join('')}
      </div>
    ` : ''}

    ${AppState.vistoriaTab === 'Fotos' ? (
      ins.photos.length === 0 ? `
        <div class="empty-state-box">
          <div class="empty-icon">📷</div>
          <h4>Nenhuma foto adicionada nesta vistoria</h4>
          <p>Registre fotos das áreas vistoriadas para compor o relatório final.</p>
          <button class="btn-solid-sm" onclick="openAddVistoriaPhotoModal('${ins.id}')">📷 Adicionar Foto</button>
        </div>
      ` : `
        <div class="cards-grid-list">
          ${ins.photos.map(ph => `
            <div class="app-card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
              <div style="display:flex;align-items:center;gap:12px;">
                ${ph.imageData ? `<img src="${ph.imageData}" alt="${ph.caption}" style="width:64px;height:64px;object-fit:cover;border-radius:10px;border:1px solid #e2e8f0;flex-shrink:0;" />` : ''}
                <div>
                  <span style="font-size:11.5px;font-weight:700;color:#1d4ed8;">${ph.area}</span>
                  <h4 style="font-size:14px;font-weight:700;color:#0f172a;margin:3px 0;">${ph.caption}</h4>
                  <p style="font-size:12px;color:#64748b;">${ph.date}</p>
                </div>
              </div>
              <span class="status-badge ${ph.tag === 'Pendência' ? 'overdue' : 'paid'}">${ph.tag}</span>
            </div>
          `).join('')}
        </div>
      `
    ) : ''}

    ${AppState.vistoriaTab === 'Observações' ? `
      <div class="form-card-container">
        <div class="form-group">
          <label class="form-label">Laudo e Observações de Campo</label>
          <textarea class="form-control" rows="5" placeholder="Digite aqui todas as observações técnicas da vistoria..." oninput="updateInspectionObs('${ins.id}', this.value)">${ins.observations}</textarea>
        </div>
        <button class="btn-outline-sm" onclick="openNewPendingModal('${ins.condoName}')">
          ⚠️ Registrar Não-Conformidade / Pendência desta Vistoria
        </button>
      </div>
    ` : ''}

    <div class="Dual-action-footer">
      <button class="btn-outline-sm" style="flex:1;height:44px;" onclick="saveInspectionDraft()">
        Salvar Rascunho
      </button>
      <button class="btn-primary-blue" style="flex:1;height:44px;" onclick="completeInspection('${ins.id}')">
        ✓ Concluir Vistoria
      </button>
    </div>
  `;
}

function syncInspectionCloud(ins) {
  if (!ins) return;
  syncAdminRow('inspections', {
    id: ins.id,
    condo_name: ins.condoName,
    type: ins.type,
    date: ins.date,
    time: ins.time,
    status: ins.status,
    inspector: ins.inspector,
    observations: ins.observations,
    photos: ins.photos,
    checklist: ins.checklist
  });
}

function toggleChecklistItem(insId, chkId) {
  const ins = AppState.db.inspections.find(i => i.id === insId);
  if (!ins) return;
  const item = ins.checklist.find(c => c.id === chkId);
  if (item) {
    item.checked = !item.checked;
    window.CondoData.saveDB(AppState.db);
    syncInspectionCloud(ins);
    renderAll();
  }
}

function updateInspectionObs(insId, val) {
  const ins = AppState.db.inspections.find(i => i.id === insId);
  if (ins) {
    ins.observations = val;
    window.CondoData.saveDB(AppState.db);
  }
}

function saveInspectionDraft() {
  const ins = AppState.db.inspections.find(i => i.id === AppState.activeInspectionId) || AppState.db.inspections[0];
  window.CondoData.saveDB(AppState.db);
  syncInspectionCloud(ins);
  showToast('Progresso da vistoria salvo!');
}

function createPendingRecord({ title, subtitle, condoName, priority = 'Média', origin = 'Vistoria' }) {
  const newPend = {
    id: 'pend-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    title,
    subtitle: subtitle || 'Item pendente identificado na vistoria',
    condoName: condoName || 'Condomínio',
    date: todayFormatted().slice(0, 5),
    priority,
    status: 'Em análise',
    origin,
    linkedTicketId: null
  };
  AppState.db.pendings.unshift(newPend);
  syncAdminRow('pendings', {
    id: newPend.id,
    title: newPend.title,
    subtitle: newPend.subtitle,
    condo_name: newPend.condoName,
    date: newPend.date,
    priority: newPend.priority,
    status: newPend.status,
    origin: newPend.origin,
    linked_ticket_id: newPend.linkedTicketId
  });
  return newPend;
}

function completeInspection(insId) {
  const ins = AppState.db.inspections.find(i => i.id === insId);
  if (ins) {
    const total = ins.checklist.length;
    const checked = ins.checklist.filter(c => c.checked).length;
    ins.status = (total > 0 && checked === total) ? 'Concluída' : 'Concluída (Com Pendências)';

    const uncheckedItems = ins.checklist.filter(c => !c.checked);
    uncheckedItems.forEach(item => {
      const originLabel = `Vistoria ${ins.date} (${ins.id})`;
      const alreadyExists = AppState.db.pendings.some(p =>
        p.condoName === ins.condoName && p.title === `Pendência: ${item.name}` && p.origin === originLabel
      );
      if (!alreadyExists) {
        createPendingRecord({
          title: `Pendência: ${item.name}`,
          subtitle: item.note || `Item não verificado / não conforme na vistoria (${ins.type})`,
          condoName: ins.condoName,
          priority: 'Média',
          origin: originLabel
        });
      }
    });

    window.CondoData.saveDB(AppState.db);
    syncInspectionCloud(ins);
  }
  showToast('Vistoria finalizada! Relatório e pendências atualizados.');
  AppState.adminScreen = 'adm-relatorio';
  renderAll();
}

function renderAdmPendencias() {
  const all = AppState.db.pendings;
  const urgentCount = all.filter(p => p.priority === 'Urgente' && p.status !== 'Resolvida').length;
  const resolvedCount = all.filter(p => p.status === 'Resolvida').length;

  const filtered = all.filter(p => {
    if (AppState.admPendingsTab === 'Urgentes') return p.priority === 'Urgente' && p.status !== 'Resolvida';
    if (AppState.admPendingsTab === 'Em análise') return p.status !== 'Resolvida';
    if (AppState.admPendingsTab === 'Resolvidas') return p.status === 'Resolvida';
    return true;
  });

  return `
    <div class="section-header-row">
      <div class="filter-tabs" style="margin-bottom:0;">
        <button class="filter-pill ${AppState.admPendingsTab === 'Todas' ? 'active' : ''}" onclick="AppState.admPendingsTab='Todas'; renderAll();">
          Todas (${all.length})
        </button>
        <button class="filter-pill ${AppState.admPendingsTab === 'Em análise' ? 'active' : ''}" onclick="AppState.admPendingsTab='Em análise'; renderAll();">
          Em aberto
        </button>
        <button class="filter-pill ${AppState.admPendingsTab === 'Urgentes' ? 'active' : ''}" onclick="AppState.admPendingsTab='Urgentes'; renderAll();">
          ❗ Urgentes (${urgentCount})
        </button>
        <button class="filter-pill ${AppState.admPendingsTab === 'Resolvidas' ? 'active' : ''}" onclick="AppState.admPendingsTab='Resolvidas'; renderAll();">
          Resolvidas (${resolvedCount})
        </button>
      </div>
      <button class="btn-solid-sm" onclick="openNewPendingModal()">+ Nova Pendência</button>
    </div>

    ${filtered.length === 0 ? `
      <div class="empty-state-box">
        <div class="empty-icon">⚠️</div>
        <h4>Nenhuma pendência encontrada</h4>
        <p>Problemas identificados nas vistorias ou chamados abertos por moradores aparecem aqui.</p>
        <button class="btn-solid-sm" onclick="openNewPendingModal()">+ Registrar Pendência</button>
      </div>
    ` : `
      <div class="cards-grid-list">
        ${filtered.map(p => {
          let badgeClass = 'open';
          if (p.priority === 'Urgente') badgeClass = 'overdue';
          if (p.priority === 'Baixa') badgeClass = 'info';
          if (p.status === 'Resolvida') badgeClass = 'paid';

          return `
            <div class="app-card clickable" onclick="openPendingDetailModal('${p.id}')">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                <div>
                  <h4 style="font-size:15px;font-weight:700;color:#0f172a;">${p.title}</h4>
                  <p style="font-size:13px;color:#475569;margin-top:4px;">${p.subtitle}</p>
                  <p style="font-size:12px;color:#64748b;margin-top:8px;">🏢 ${p.condoName} · Origem: ${p.origin}</p>
                </div>
                <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;">
                  <span class="status-badge ${badgeClass}">
                    ${p.status === 'Resolvida' ? '✓ Resolvida' : p.priority}
                  </span>
                  <span style="font-size:11.5px;color:#94a3b8;">${p.date}</span>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;
}

function renderAdmChamados() {
  const filtered = AppState.db.tickets.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(AppState.admTicketsSearch.toLowerCase()) ||
                          t.id.toLowerCase().includes(AppState.admTicketsSearch.toLowerCase()) ||
                          t.condoName.toLowerCase().includes(AppState.admTicketsSearch.toLowerCase());
    if (!matchesSearch) return false;
    if (AppState.admTicketsTab === 'Abertos') return t.status === 'Aberto';
    if (AppState.admTicketsTab === 'Em andamento') return t.status === 'Em andamento';
    return true;
  });

  return `
    <div class="section-header-row">
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;flex:1;">
        <input
          id="admTicketsSearchInput"
          type="text"
          class="form-control"
          style="max-width:320px;"
          placeholder="🔍 Buscar chamados..."
          value="${AppState.admTicketsSearch}"
          oninput="AppState.admTicketsSearch = this.value; renderAll();"
        />
        <div class="filter-tabs" style="margin-bottom:0;">
          <button class="filter-pill ${AppState.admTicketsTab === 'Todos' ? 'active' : ''}" onclick="AppState.admTicketsTab='Todos'; renderAll();">
            Todos (${AppState.db.tickets.length})
          </button>
          <button class="filter-pill ${AppState.admTicketsTab === 'Abertos' ? 'active' : ''}" onclick="AppState.admTicketsTab='Abertos'; renderAll();">
            Abertos
          </button>
          <button class="filter-pill ${AppState.admTicketsTab === 'Em andamento' ? 'active' : ''}" onclick="AppState.admTicketsTab='Em andamento'; renderAll();">
            Em andamento
          </button>
        </div>
      </div>

      <button class="btn-solid-sm" onclick="openAdminNewTicketModal()">+ Novo Chamado</button>
    </div>

    ${filtered.length === 0 ? `
      <div class="empty-state-box">
        <div class="empty-icon">🛠️</div>
        <h4>Nenhum chamado registrado</h4>
        <p>Solicitações enviadas pelos moradores ou ordens de serviço internas aparecerão aqui.</p>
        <button class="btn-solid-sm" onclick="openAdminNewTicketModal()">+ Abrir Chamado</button>
      </div>
    ` : `
      <div class="cards-grid-list">
        ${filtered.map(t => {
          let badgeClass = 'info';
          let label = t.priority;
          if (t.status === 'Concluído') { badgeClass = 'paid'; label = '✓ Concluído'; }
          else if (t.status === 'Em andamento') { badgeClass = 'open'; label = 'Em andamento'; }
          else if (t.priority === 'Alta') { badgeClass = 'overdue'; label = 'Prioridade Alta'; }

          const photoCount = Array.isArray(t.photos) ? t.photos.length : 0;

          return `
            <div class="app-card clickable" onclick="openTicketModal('admin', '${t.id}')">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <span style="font-size:12.5px;font-weight:700;color:#64748b;">${t.id} · ${t.category}</span>
                <span class="status-badge ${badgeClass}">${label}</span>
              </div>
              <h4 style="font-size:15px;font-weight:700;color:#0f172a;">${t.title}</h4>
              <p style="font-size:13px;color:#475569;margin-top:4px;">${t.description}</p>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:10px;border-top:1px solid #f1f5f9;font-size:12px;color:#64748b;gap:8px;flex-wrap:wrap;">
                <span>🏢 ${t.condoName} (${t.unit})</span>
                <div style="display:flex;align-items:center;gap:8px;">
                  ${photoCount > 0 ? `<span style="color:#1d4ed8;font-weight:700;">📷 ${photoCount} mídia(s)</span>` : ''}
                  <span>📅 ${t.date}</span>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;
}

function renderAdmRelatorio() {
  const ins = AppState.db.inspections.find(i => i.id === AppState.activeInspectionId) || AppState.db.inspections[0];

  if (!ins) {
    return `
      <div class="empty-state-box">
        <div class="empty-icon">📑</div>
        <h4>Nenhum relatório disponível</h4>
        <p>Agende e conclua uma vistoria para gerar o relatório técnico consolidado em PDF.</p>
        <button class="btn-solid-sm" onclick="openNewInspectionModal()">+ Agendar Vistoria</button>
      </div>
    `;
  }

  const totalItems = ins.checklist.length;
  const checkedItems = ins.checklist.filter(c => c.checked).length;
  const conformity = totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0;
  const conformityColor = conformity >= 80 ? '#059669' : conformity >= 50 ? '#d97706' : '#dc2626';
  const condoPendings = AppState.db.pendings.filter(p => p.condoName === ins.condoName);

  return `
    <div class="app-card" style="margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
      <div style="display:flex;align-items:center;gap:14px;">
        <div class="shortcut-icon blue">${Icons.building}</div>
        <div>
          <h4 style="font-size:17px;font-weight:800;color:#0f172a;">${ins.condoName}</h4>
          <p style="font-size:13px;color:#1d4ed8;font-weight:600;">${ins.type} · Realizada em ${ins.date} às ${ins.time}</p>
        </div>
      </div>
      <div style="display:flex;gap:10px;align-items:center;">
        <span class="status-badge ${checkedItems === totalItems && totalItems > 0 ? 'paid' : 'open'}">${ins.status}</span>
        <button class="btn-solid-sm" onclick="exportInspectionReportPDF()">📄 Exportar / Imprimir PDF</button>
      </div>
    </div>

    <div class="kpi-grid-2x3">
      <div class="kpi-card">
        <div class="kpi-top">✓ Itens Verificados</div>
        <div class="kpi-number">${checkedItems} / ${totalItems}</div>
        <div class="kpi-sub">Checklist da vistoria</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">⚠️ Pendências Encontradas</div>
        <div class="kpi-number" style="color:#d97706;">${condoPendings.length}</div>
        <div class="kpi-sub">Vinculadas ao condomínio</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">📊 Índice de Conformidade</div>
        <div class="kpi-number" style="color:${conformityColor};">${conformity}%</div>
        <div class="kpi-sub">${checkedItems} de ${totalItems} itens marcados</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">👤 Responsável Técnico</div>
        <div class="kpi-number" style="font-size:18px;margin-top:12px;">${ins.inspector}</div>
        <div class="kpi-sub">${ins.date}</div>
      </div>
    </div>

    ${ins.observations ? `
      <div class="app-card" style="margin-bottom:20px;">
        <h4 style="font-size:14px;font-weight:700;margin-bottom:6px;">Observações Técnicas</h4>
        <p style="font-size:13.5px;color:#334155;line-height:1.5;">${ins.observations}</p>
      </div>
    ` : ''}

    <div class="section-header-row">
      <h3>Fotos Anexadas (${ins.photos.length})</h3>
    </div>
    ${ins.photos.length === 0 ? `<p style="font-size:13px;color:#64748b;margin-bottom:20px;">Nenhuma foto registrada nesta vistoria.</p>` : `
      <div class="cards-grid-list" style="margin-bottom:20px;">
        ${ins.photos.map(p => `
          <div class="app-card">
            ${p.imageData ? `<img src="${p.imageData}" alt="${p.caption}" style="width:100%;max-height:180px;object-fit:cover;border-radius:10px;margin-bottom:10px;border:1px solid #e2e8f0;" />` : ''}
            <div style="font-size:11.5px;font-weight:700;color:#1d4ed8;">${p.area}</div>
            <div style="font-size:14px;font-weight:700;color:#0f172a;margin:3px 0;">${p.caption}</div>
            <div style="font-size:12px;color:#64748b;">${p.date} · <strong>${p.tag}</strong></div>
          </div>
        `).join('')}
      </div>
    `}

    <div class="section-header-row">
      <h3>Pendências Encontradas (${condoPendings.length})</h3>
    </div>
    ${condoPendings.length === 0 ? `<p style="font-size:13px;color:#64748b;margin-bottom:20px;">Nenhuma pendência registrada para este condomínio.</p>` : `
      <div class="cards-grid-list" style="margin-bottom:20px;">
        ${condoPendings.map(p => `
          <div class="app-card clickable" onclick="openPendingDetailModal('${p.id}')">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="status-badge ${p.status === 'Resolvida' ? 'paid' : p.priority === 'Urgente' ? 'overdue' : 'open'}">
                ${p.status === 'Resolvida' ? '✓ Resolvida' : p.priority}
              </span>
              <span style="font-size:12px;color:#64748b;">${p.date}</span>
            </div>
            <div style="font-size:14px;font-weight:700;color:#0f172a;">${p.title}</div>
            <div style="font-size:12.5px;color:#475569;margin-top:3px;">${p.subtitle}</div>
          </div>
        `).join('')}
      </div>
    `}
  `;
}

/* ==========================================================================
   Modais de Criação e Detalhes (Centralizados na Tela)
   ========================================================================== */
function closeModal() {
  AppState.activeModal = null;
  renderAll();
}

function renderModal(modalObj) {
  return `
    <div class="modal-backdrop" onclick="if(event.target===this) closeModal()">
      <div class="modal-sheet">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <h3 style="font-size:17px;font-weight:800;color:#0f172a;">${modalObj.title}</h3>
          <button class="back-icon-btn" onclick="closeModal()">✕</button>
        </div>
        ${modalObj.html}
      </div>
    </div>
  `;
}

function openNewBoletoModal(defaultUnit = '', defaultCpf = '', defaultCondo = '') {
  const residents = AppState.db.residents || [];
  AppState.activeModal = {
    title: 'Emitir / Cadastrar Boleto',
    html: `
      <div class="form-group">
        <label class="form-label">Mês de Referência / Descrição</label>
        <input type="text" id="newBolMonth" class="form-control" placeholder="Ex: Taxa Condominial - Mês Atual" />
      </div>
      ${residents.length > 0 ? `
        <div class="form-group">
          <label class="form-label">Condômino / Unidade Cadastrada (opcional)</label>
          <select id="newBolResidentSelect" class="form-control" onchange="const opt=this.options[this.selectedIndex]; if(opt.dataset.unit){document.getElementById('newBolUnit').value=opt.dataset.unit;}">
            <option value="">Selecionar morador...</option>
            ${residents.map(r => `<option value="${r.cpf}" data-unit="${r.unit}" data-condo="${r.condoName}" ${r.cpf === defaultCpf ? 'selected' : ''}>${r.fullName} — ${r.unit} (${r.condoName})</option>`).join('')}
          </select>
        </div>
      ` : ''}
      <div class="form-group">
        <label class="form-label">Unidade</label>
        <input type="text" id="newBolUnit" class="form-control" placeholder="Ex: Apto. 101 - Bloco A" value="${defaultUnit || AppState.db.currentUser.resident.unit || ''}" />
      </div>
      <div class="form-group">
        <label class="form-label">Data de Vencimento</label>
        <input type="text" id="newBolDue" class="form-control" placeholder="DD/MM/AAAA" value="${todayFormatted()}" />
      </div>
      <div class="form-group">
        <label class="form-label">Valor (R$)</label>
        <input type="number" step="0.01" id="newBolAmount" class="form-control" placeholder="Ex: 680.00" />
      </div>
      <div class="form-group">
        <label class="form-label">Status Inicial</label>
        <select id="newBolStatus" class="form-control">
          <option value="Em aberto">Em aberto</option>
          <option value="Em atraso">Em atraso</option>
          <option value="Pago">Pago</option>
        </select>
      </div>
      <input type="hidden" id="newBolCondoHidden" value="${defaultCondo}" />
      <button class="btn-primary-blue" onclick="saveNewBoleto()">Salvar Boleto</button>
    `
  };
  renderAll();
}

function saveNewBoleto() {
  const month = document.getElementById('newBolMonth').value.trim();
  const resSelect = document.getElementById('newBolResidentSelect');
  const selectedOpt = resSelect ? resSelect.options[resSelect.selectedIndex] : null;
  const residentCpf = resSelect ? resSelect.value : '';
  const condoName = (selectedOpt && selectedOpt.dataset.condo) || document.getElementById('newBolCondoHidden')?.value || AppState.db.condos[0]?.name || '';
  const unitInput = document.getElementById('newBolUnit').value.trim();
  const dueDate = document.getElementById('newBolDue').value.trim() || todayFormatted();
  const amount = parseFloat(document.getElementById('newBolAmount').value) || 0;
  const status = document.getElementById('newBolStatus').value;
  if (!month) {
    showToast('Informe a referência/descrição do boleto.');
    return;
  }

  const newBol = {
    id: 'bol-' + Date.now(),
    condoName,
    residentCpf,
    month,
    type: 'Cobrança Condominial',
    dueDate,
    paidDate: status === 'Pago' ? todayFormatted() : null,
    amount,
    status,
    unit: unitInput || AppState.db.currentUser.resident.unit || 'Unidade não informada',
    barcode: '10492 58963 13000 100043 00000 037523 7 ' + Math.floor(10000000000000 + Math.random() * 89999999999999),
    receiptId: status === 'Pago' ? 'COMP-' + Date.now() : null,
    breakdown: [{ label: month, value: amount }]
  };

  AppState.db.boletos.unshift(newBol);
  window.CondoData.saveDB(AppState.db);
  syncAdminRow('boletos', {
    id: newBol.id,
    condo_name: newBol.condoName,
    resident_cpf: newBol.residentCpf,
    month: newBol.month,
    type: newBol.type,
    due_date: newBol.dueDate,
    paid_date: newBol.paidDate,
    amount: newBol.amount,
    status: newBol.status,
    unit: newBol.unit,
    barcode: newBol.barcode,
    receipt_id: newBol.receiptId,
    breakdown: newBol.breakdown
  });
  closeModal();
  showToast('Boleto cadastrado com sucesso!');
}

function openNewDocumentModal() {
  AppState.activeModal = {
    title: 'Publicar Documento',
    html: `
      <div class="form-group">
        <label class="form-label">Título do Documento</label>
        <input type="text" id="newDocTitle" class="form-control" placeholder="Ex: Regimento Interno / Ata de Assembleia" />
      </div>
      <div class="form-group">
        <label class="form-label">Categoria</label>
        <select id="newDocCat" class="form-control">
          <option value="Regulamentos">Regulamentos</option>
          <option value="Atas">Atas</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Resumo / Conteúdo</label>
        <textarea id="newDocSummary" class="form-control" placeholder="Descreva o conteúdo do documento..."></textarea>
      </div>
      <button class="btn-primary-blue" onclick="saveNewDocument()">Salvar Documento</button>
    `
  };
  renderAll();
}

function saveNewDocument() {
  const title = document.getElementById('newDocTitle').value.trim();
  const category = document.getElementById('newDocCat').value;
  const summary = document.getElementById('newDocSummary').value.trim() || 'Documento oficial do condomínio.';
  if (!title) {
    showToast('Informe o título do documento.');
    return;
  }

  const newDoc = {
    id: 'doc-' + Date.now(),
    title,
    category,
    size: 'PDF',
    updatedAt: todayFormatted(),
    summary
  };
  AppState.db.documents.unshift(newDoc);
  window.CondoData.saveDB(AppState.db);
  syncAdminRow('documents', {
    id: newDoc.id,
    title: newDoc.title,
    category: newDoc.category,
    size: newDoc.size,
    updated_at: newDoc.updatedAt,
    summary: newDoc.summary
  });
  closeModal();
  showToast('Documento publicado!');
}

function openNewSpaceModal() {
  AppState.activeModal = {
    title: 'Cadastrar Área Comum',
    html: `
      <div class="form-group">
        <label class="form-label">Nome do Espaço</label>
        <input type="text" id="newSpName" class="form-control" placeholder="Ex: Salão de Festas / Churrasqueira" />
      </div>
      <div class="form-group">
        <label class="form-label">Capacidade / Horário</label>
        <input type="text" id="newSpSub" class="form-control" placeholder="Ex: Capacidade 50 pessoas" />
      </div>
      <div class="form-group">
        <label class="form-label">Taxa de Reserva</label>
        <input type="text" id="newSpFee" class="form-control" placeholder="Ex: R$ 100,00 ou Gratuito" value="Gratuito" />
      </div>
      <button class="btn-primary-blue" onclick="saveNewSpace()">Cadastrar Espaço</button>
    `
  };
  renderAll();
}

function saveNewSpace() {
  const name = document.getElementById('newSpName').value.trim();
  const subtitle = document.getElementById('newSpSub').value.trim() || 'Área comum do condomínio';
  const fee = document.getElementById('newSpFee').value.trim() || 'Gratuito';
  if (!name) {
    showToast('Informe o nome do espaço.');
    return;
  }

  const newSp = {
    id: 'sp-' + Date.now(),
    name,
    subtitle,
    fee,
    rules: 'Respeitar as normas de horário e limpeza do condomínio.',
    reservations: []
  };
  AppState.db.spaces.push(newSp);
  window.CondoData.saveDB(AppState.db);
  syncAdminRow('spaces', {
    id: newSp.id,
    name: newSp.name,
    subtitle: newSp.subtitle,
    fee: newSp.fee,
    rules: newSp.rules,
    reservations: newSp.reservations
  });
  closeModal();
  showToast(`Espaço "${name}" cadastrado!`);
}

function openNewNoticeModal() {
  AppState.activeModal = {
    title: 'Publicar Comunicado',
    html: `
      <div class="form-group">
        <label class="form-label">Título do Aviso</label>
        <input type="text" id="newNotTitle" class="form-control" placeholder="Ex: Manutenção programada dos elevadores" />
      </div>
      <div class="form-group">
        <label class="form-label">Categoria</label>
        <input type="text" id="newNotCat" class="form-control" placeholder="Ex: Manutenção / Assembleia / Aviso" value="Comunicado" />
      </div>
      <div class="form-group">
        <label class="form-label">Mensagem</label>
        <textarea id="newNotContent" class="form-control" placeholder="Escreva os detalhes do comunicado..."></textarea>
      </div>
      <button class="btn-primary-blue" onclick="saveNewNotice()">Publicar Comunicado</button>
    `
  };
  renderAll();
}

function saveNewNotice() {
  const title = document.getElementById('newNotTitle').value.trim();
  const category = document.getElementById('newNotCat').value.trim() || 'Aviso';
  const content = document.getElementById('newNotContent').value.trim();
  if (!title) {
    showToast('Informe o título do comunicado.');
    return;
  }

  const newNotice = {
    id: 'not-' + Date.now(),
    title,
    dateLabel: todayFormatted(),
    category,
    content: content || title
  };
  AppState.db.notices.unshift(newNotice);
  window.CondoData.saveDB(AppState.db);
  syncAdminRow('notices', {
    id: newNotice.id,
    title: newNotice.title,
    date_label: newNotice.dateLabel,
    category: newNotice.category,
    content: newNotice.content
  });
  closeModal();
  showToast('Comunicado publicado!');
}

function openAddChecklistItemModal(insId) {
  AppState.activeModal = {
    title: 'Novo Item no Checklist',
    html: `
      <div class="form-group">
        <label class="form-label">Nome da Área / Item</label>
        <input type="text" id="newChkName" class="form-control" placeholder="Ex: Casa de bombas / Portaria / Extintores" />
      </div>
      <div class="form-group">
        <label class="form-label">Observação (opcional)</label>
        <input type="text" id="newChkNote" class="form-control" placeholder="Ex: Verificar pressão e validade" />
      </div>
      <button class="btn-primary-blue" onclick="saveNewChecklistItem('${insId}')">Adicionar ao Checklist</button>
    `
  };
  renderAll();
}

function saveNewChecklistItem(insId) {
  const ins = AppState.db.inspections.find(i => i.id === insId);
  const name = document.getElementById('newChkName').value.trim();
  const note = document.getElementById('newChkNote').value.trim();
  if (!ins || !name) {
    showToast('Informe o nome do item do checklist.');
    return;
  }

  ins.checklist.push({
    id: 'chk-' + Date.now(),
    name,
    category: 'Geral',
    checked: false,
    rating: 'Bom',
    note
  });
  window.CondoData.saveDB(AppState.db);
  closeModal();
  showToast('Item adicionado ao checklist!');
}

function handleVistoriaPhotoFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const maxDim = 800;
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const compressed = canvas.toDataURL('image/jpeg', 0.75);
      AppState.draftVistoriaPhotoData = compressed;

      const preview = document.getElementById('phPreviewImg');
      const placeholder = document.getElementById('phUploadPlaceholder');
      if (preview) {
        preview.src = compressed;
        preview.style.display = 'block';
      }
      if (placeholder) {
        placeholder.style.display = 'none';
      }
      showToast('Foto carregada!');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function openAddVistoriaPhotoModal(insId) {
  AppState.draftVistoriaPhotoData = null;
  AppState.activeModal = {
    title: 'Registrar Foto na Vistoria',
    html: `
      <div class="form-group">
        <label class="form-label">Selecionar Foto</label>
        <div class="photo-upload-dropzone" onclick="document.getElementById('phFileInput').click()">
          <div id="phUploadPlaceholder">
            <div style="color:#64748b;margin-bottom:6px;">${Icons.camera}</div>
            <div style="font-size:13.5px;font-weight:600;color:#334155;">Clique para escolher ou tirar uma foto</div>
            <div style="font-size:12px;color:#94a3b8;margin-top:2px;">JPG, PNG ou WebP</div>
          </div>
          <img id="phPreviewImg" src="" alt="Pré-visualização" style="display:none;max-width:100%;max-height:180px;border-radius:10px;margin:0 auto;object-fit:cover;" />
        </div>
        <input type="file" id="phFileInput" accept="image/*" style="display:none;" onchange="handleVistoriaPhotoFile(event)" />
      </div>
      <div class="form-group">
        <label class="form-label">Ambiente / Local</label>
        <input type="text" id="phAreaInput" class="form-control" placeholder="Ex: Garagem / Elevador / Fachada" />
      </div>
      <div class="form-group">
        <label class="form-label">Legenda da Foto</label>
        <input type="text" id="phCaptionInput" class="form-control" placeholder="Ex: Pintura concluída ou infiltração no teto" />
      </div>
      <div class="form-group">
        <label class="form-label">Classificação</label>
        <select id="phTagInput" class="form-control">
          <option value="Conforme">Conforme</option>
          <option value="Pendência">Pendência / Irregularidade</option>
        </select>
      </div>
      <button class="btn-primary-blue" onclick="saveVistoriaPhoto('${insId}')">Salvar Registro Fotográfico</button>
    `
  };
  renderAll();
}

function saveVistoriaPhoto(insId) {
  const ins = AppState.db.inspections.find(i => i.id === insId);
  if (!ins) return;
  const area = document.getElementById('phAreaInput').value.trim() || 'Área Comum';
  const caption = document.getElementById('phCaptionInput').value.trim() || 'Registro fotográfico';
  const tag = document.getElementById('phTagInput').value;
  const imageData = AppState.draftVistoriaPhotoData || null;

  ins.photos.unshift({
    id: 'ph-' + Date.now(),
    area,
    caption,
    date: todayFormatted() + ' ' + new Date().toTimeString().slice(0, 5),
    tag,
    imageData
  });

  if (tag === 'Pendência') {
    createPendingRecord({
      title: `${area}: ${caption}`,
      subtitle: `Irregularidade registrada por foto na vistoria (${ins.type})`,
      condoName: ins.condoName,
      priority: 'Média',
      origin: `Vistoria ${ins.date} (Foto)`
    });
  }

  AppState.draftVistoriaPhotoData = null;
  window.CondoData.saveDB(AppState.db);
  syncInspectionCloud(ins);
  closeModal();
  showToast(tag === 'Pendência' ? 'Foto salva e pendência registrada!' : 'Foto registrada na vistoria!');
}

function openNewPendingModal(defaultCondo = '') {
  const hasCondos = AppState.db.condos.length > 0;
  AppState.activeModal = {
    title: 'Registrar Nova Pendência',
    html: `
      <div class="form-group">
        <label class="form-label">Problema / Item</label>
        <input type="text" id="pendTitleInput" class="form-control" placeholder="Ex: Vazamento casa de máquinas" />
      </div>
      <div class="form-group">
        <label class="form-label">Descrição / Providência</label>
        <input type="text" id="pendSubInput" class="form-control" placeholder="Ex: Acionar empresa de manutenção" />
      </div>
      <div class="form-group">
        <label class="form-label">Condomínio</label>
        ${hasCondos ? `
          <select id="pendCondoInput" class="form-control">
            ${AppState.db.condos.map(c => `<option value="${c.name}" ${c.name === defaultCondo ? 'selected' : ''}>${c.name}</option>`).join('')}
          </select>
        ` : `
          <input type="text" id="pendCondoInput" class="form-control" value="${defaultCondo}" placeholder="Nome do condomínio" />
        `}
      </div>
      <div class="form-group">
        <label class="form-label">Prioridade</label>
        <select id="pendPrioInput" class="form-control">
          <option value="Urgente">Urgente</option>
          <option value="Média" selected>Média</option>
          <option value="Baixa">Baixa</option>
        </select>
      </div>
      <button class="btn-primary-blue" onclick="saveManualPending()">Salvar Pendência</button>
    `
  };
  renderAll();
}

function saveManualPending() {
  const title = document.getElementById('pendTitleInput').value.trim();
  const subtitle = document.getElementById('pendSubInput').value.trim() || 'Aguardando manutenção';
  const condoName = document.getElementById('pendCondoInput').value.trim() || 'Condomínio';
  const priority = document.getElementById('pendPrioInput').value;
  if (!title) {
    showToast('Informe o título da pendência.');
    return;
  }

  createPendingRecord({
    title,
    subtitle,
    condoName,
    priority,
    origin: 'Cadastro manual / Vistoria'
  });
  window.CondoData.saveDB(AppState.db);
  closeModal();
  showToast('Pendência registrada!');
}

function copyBarcode(code) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(code).catch(() => {});
  }
  showToast('Linha digitável copiada!');
}

function openBoletoDetailModal(boletoId) {
  const b = AppState.db.boletos.find(x => x.id === boletoId);
  if (!b) return;
  AppState.activeModal = {
    title: `Fatura ${b.month}`,
    html: `
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:12.5px;color:#64748b;">Unidade: <strong>${b.unit}</strong></span>
          <span class="status-badge ${b.status === 'Pago' ? 'paid' : 'overdue'}">${b.status}</span>
        </div>
        <div style="font-size:24px;font-weight:800;color:#0f172a;margin:6px 0;">${formatBRL(b.amount)}</div>
        <div style="font-size:12px;color:#475569;">Vencimento: ${b.dueDate}</div>
      </div>

      <div style="margin-top:10px;background:#f1f5f9;padding:12px;border-radius:8px;font-family:monospace;font-size:12px;word-break:break-all;color:#1e293b;">
        ${b.barcode}
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px;">
        <button class="btn-outline-sm" onclick="copyBarcode('${b.barcode}')">${Icons.copy} Copiar Código</button>
        ${b.status !== 'Pago' ? `
          <button class="btn-solid-sm" onclick="paySingleBoleto('${b.id}')">✓ Marcar como Pago</button>
        ` : `
          <button class="btn-solid-sm" onclick="showToast('Comprovante ${b.receiptId} baixado!')">Baixar Recibo</button>
        `}
      </div>
    `
  };
  renderAll();
}

async function paySingleBoleto(boletoId) {
  const b = AppState.db.boletos.find(x => x.id === boletoId);
  if (b) {
    b.status = 'Pago';
    b.paidDate = todayFormatted();
    b.receiptId = 'COMP-' + Date.now();
    window.CondoData.saveDB(AppState.db);

    if (window.CondoCloud && window.CondoCloud.isCloudEnabled()) {
      const resAuth = AppState.db.session.residentAuth;
      const sb = window.CondoCloud.getSupabaseClient();
      if (resAuth && sb) {
        try {
          await sb.rpc('resident_pay_boleto', {
            p_cpf: resAuth.cpf,
            p_password: resAuth.password,
            p_boleto_id: b.id,
            p_paid_date: b.paidDate,
            p_receipt_id: b.receiptId
          });
        } catch (err) {
          console.error('Erro RPC resident_pay_boleto:', err);
        }
      } else {
        syncAdminRow('boletos', {
          id: b.id,
          condo_name: b.condoName || '',
          resident_cpf: b.residentCpf || '',
          month: b.month,
          type: b.type,
          due_date: b.dueDate,
          paid_date: b.paidDate,
          amount: b.amount,
          status: b.status,
          unit: b.unit,
          barcode: b.barcode,
          receipt_id: b.receiptId,
          breakdown: b.breakdown || []
        });
      }
    }
  }
  closeModal();
  showToast('Boleto quitado com sucesso!');
}

function payAllOverdueBoletos() {
  AppState.db.boletos.forEach(b => {
    if (b.status !== 'Pago') {
      b.status = 'Pago';
      b.paidDate = todayFormatted();
      b.receiptId = 'COMP-PIX-' + Date.now();
    }
  });
  window.CondoData.saveDB(AppState.db);
  showToast('Todas as faturas pendentes foram marcadas como pagas!');
  renderAll();
}

function openTicketPhotoZoomModal(side, ticketId, idx) {
  const t = AppState.db.tickets.find(x => x.id === ticketId);
  const p = t && Array.isArray(t.photos) ? t.photos[idx] : null;
  if (!p || !p.imageData) return;

  AppState.activeModal = {
    title: `${t.id} — ${p.caption || 'Mídia anexada'}`,
    html: `
      <div style="text-align:center;margin-bottom:14px;">
        <img src="${p.imageData}" alt="${p.caption || 'Foto do chamado'}" style="max-width:100%;max-height:65vh;border-radius:12px;border:1px solid #e2e8f0;object-fit:contain;" />
      </div>
      <button class="btn-primary-blue" onclick="openTicketModal('${side}', '${ticketId}')">← Voltar ao chamado</button>
    `
  };
  renderAll();
}

function openTicketModal(side, ticketId) {
  const t = AppState.db.tickets.find(x => x.id === ticketId);
  if (!t) return;

  const isAdmin = side === 'admin' || AppState.viewMode === 'admin';
  const photos = Array.isArray(t.photos) ? t.photos : [];

  AppState.activeModal = {
    title: `${t.id} — ${t.title}`,
    html: `
      <div style="display:flex;justify-content:space-between;margin-bottom:10px;">
        <span class="status-badge info">${t.category}</span>
        <span class="status-badge ${t.status === 'Concluído' ? 'paid' : 'open'}">${t.status}</span>
      </div>
      <p style="font-size:13.5px;color:#334155;line-height:1.5;margin-bottom:12px;">${t.description}</p>
      <div style="font-size:12px;color:#64748b;margin-bottom:14px;">
        <div>🏢 <strong>Condomínio:</strong> ${t.condoName} (${t.unit})</div>
        <div>👤 <strong>Solicitante:</strong> ${t.author} · ${t.date}</div>
      </div>

      ${photos.length > 0 ? `
        <h5 style="font-size:12.5px;font-weight:700;color:#0f172a;margin-bottom:8px;">Mídias Anexadas (${photos.length})</h5>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;margin-bottom:14px;">
          ${photos.map((p, idx) => p.imageData ? `
            <div onclick="openTicketPhotoZoomModal('${side}', '${t.id}', ${idx})" style="cursor:pointer;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;background:#f8fafc;" title="Clique para ampliar">
              <img src="${p.imageData}" alt="${p.caption || 'Mídia'}" style="width:100%;height:96px;object-fit:cover;display:block;" />
              <div style="padding:5px 8px;font-size:11px;color:#475569;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">🔍 ${p.caption || 'Ampliar'}</div>
            </div>
          ` : `
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px;font-size:12px;color:#475569;background:#f8fafc;">
              📷 ${p.caption || 'Foto anexada'}
            </div>
          `).join('')}
        </div>
      ` : ''}

      <h5 style="font-size:12.5px;font-weight:700;color:#0f172a;margin-bottom:6px;">Histórico de Atendimento</h5>
      <div style="background:#f8fafc;border-radius:8px;padding:10px;margin-bottom:14px;max-height:130px;overflow-y:auto;">
        ${t.history.map(h => `
          <div style="font-size:12px;margin-bottom:6px;padding-bottom:6px;border-bottom:1px solid #e2e8f0;">
            <strong style="color:#1d4ed8;">${h.date}:</strong> ${h.text}
          </div>
        `).join('')}
      </div>

      ${isAdmin ? `
        <div style="border-top:1px solid #e2e8f0;padding-top:12px;">
          <label class="form-label">Atualizar Status do Chamado</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <button class="btn-outline-sm" onclick="updateTicketStatus('${t.id}', 'Em andamento')">🔧 Em andamento</button>
            <button class="btn-solid-sm" style="background:#059669;" onclick="updateTicketStatus('${t.id}', 'Concluído')">✓ Concluir Chamado</button>
          </div>
        </div>
      ` : ''}
    `
  };
  renderAll();
}

function updateTicketStatus(ticketId, newStatus) {
  const t = AppState.db.tickets.find(x => x.id === ticketId);
  if (!t) return;
  t.status = newStatus;
  t.history.push({
    date: todayFormatted(),
    text: `Status alterado pelo Gestor para "${newStatus}".`
  });

  syncAdminRow('tickets', {
    id: t.id,
    title: t.title,
    category: t.category,
    description: t.description,
    date: t.date,
    short_date: t.shortDate,
    status: t.status,
    priority: t.priority,
    condo_name: t.condoName,
    unit: t.unit,
    author: t.author,
    visible_to_resident: t.visibleToResident,
    linked_pending_id: t.linkedPendingId,
    photos: t.photos,
    history: t.history
  });

  if (t.linkedPendingId) {
    const p = AppState.db.pendings.find(x => x.id === t.linkedPendingId);
    if (p) {
      p.status = newStatus === 'Concluído' ? 'Resolvida' : 'Em análise';
      syncAdminRow('pendings', {
        id: p.id,
        title: p.title,
        subtitle: p.subtitle,
        condo_name: p.condoName,
        date: p.date,
        priority: p.priority,
        status: p.status,
        origin: p.origin,
        linked_ticket_id: p.linkedTicketId
      });
    }
  }

  window.CondoData.saveDB(AppState.db);
  closeModal();
  showToast(`Chamado ${t.id} atualizado para "${newStatus}"!`);
}

function openPendingDetailModal(pendId) {
  const p = AppState.db.pendings.find(x => x.id === pendId);
  if (!p) return;
  AppState.activeModal = {
    title: `Pendência: ${p.title}`,
    html: `
      <p style="font-size:14px;font-weight:600;color:#0f172a;">${p.subtitle}</p>
      <p style="font-size:12.5px;color:#64748b;margin:8px 0 16px;line-height:1.6;">
        Condomínio: <strong>${p.condoName}</strong><br/>
        Origem: <strong>${p.origin}</strong><br/>
        Prioridade: <strong>${p.priority}</strong>
      </p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <button class="btn-outline-sm" onclick="closeModal()">Fechar</button>
        <button class="btn-solid-sm" style="background:#059669;" onclick="resolvePendingItem('${p.id}')">✓ Marcar Resolvida</button>
      </div>
    `
  };
  renderAll();
}

function resolvePendingItem(pendId) {
  const p = AppState.db.pendings.find(x => x.id === pendId);
  if (p) {
    p.status = 'Resolvida';
    if (p.linkedTicketId) {
      const t = AppState.db.tickets.find(x => x.id === p.linkedTicketId);
      if (t) {
        t.status = 'Concluído';
        t.history.push({ date: todayFormatted(), text: 'Pendência resolvida pela equipe de gestão.' });
      }
    }
    window.CondoData.saveDB(AppState.db);
  }
  closeModal();
  showToast('Pendência marcada como resolvida!');
}

function openDocumentModal(docId) {
  const doc = AppState.db.documents.find(d => d.id === docId);
  if (!doc) return;
  AppState.activeModal = {
    title: doc.title,
    html: `
      <div style="font-size:12px;color:#64748b;margin-bottom:10px;">${doc.category} · ${doc.updatedAt}</div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;font-size:13.5px;color:#334155;line-height:1.55;margin-bottom:16px;">
        ${doc.summary}
      </div>
      <button class="btn-primary-blue" onclick="closeModal()">Fechar</button>
    `
  };
  renderAll();
}

function openNoticeModal(noticeId) {
  const n = AppState.db.notices.find(x => x.id === noticeId);
  if (!n) return;
  AppState.activeModal = {
    title: n.title,
    html: `
      <div style="font-size:12px;color:#2563eb;font-weight:700;margin-bottom:10px;">${n.category} · ${n.dateLabel}</div>
      <p style="font-size:14px;color:#334155;line-height:1.6;margin-bottom:18px;">${n.content}</p>
      <button class="btn-primary-blue" onclick="closeModal()">Entendi</button>
    `
  };
  renderAll();
}

function openSpaceReserveModal(spaceId) {
  const sp = AppState.db.spaces.find(x => x.id === spaceId);
  if (!sp) return;
  const user = AppState.db.currentUser.resident || {};
  AppState.activeModal = {
    title: `Reservar ${sp.name}`,
    html: `
      <p style="font-size:13px;color:#475569;margin-bottom:10px;">${sp.subtitle} — Taxa: <strong>${sp.fee}</strong></p>
      <div class="form-group">
        <label class="form-label">Escolha a Data da Reserva</label>
        <input type="date" id="reserveDateInput" class="form-control" required />
      </div>
      <div class="form-group">
        <label class="form-label">Unidade</label>
        <input type="text" id="reserveUnitInput" class="form-control" placeholder="Ex: Apto. 101 - Bloco A" value="${user.unit || ''}" />
      </div>
      <div style="margin-bottom:14px;font-size:12px;color:#64748b;">
        <strong>Reservas agendadas (${sp.reservations.length}):</strong>
        ${sp.reservations.map(r => `<div>• ${r.date} — ${r.unit} (${r.resident})</div>`).join('') || '<div>Nenhuma data reservada ainda.</div>'}
      </div>
      <button class="btn-primary-blue" onclick="confirmSpaceReservation('${sp.id}')">
        Confirmar Reserva
      </button>
    `
  };
  renderAll();
}

async function confirmSpaceReservation(spaceId) {
  const sp = AppState.db.spaces.find(x => x.id === spaceId);
  const dateInput = document.getElementById('reserveDateInput');
  const unitInput = document.getElementById('reserveUnitInput');
  const rawDate = dateInput && dateInput.value ? dateInput.value : todayFormatted();
  const formatted = rawDate.includes('-') ? rawDate.split('-').reverse().join('/') : rawDate;
  const user = AppState.db.currentUser.resident;
  const unitVal = (unitInput ? unitInput.value.trim() : '') || user.unit || 'Unidade não informada';

  if (unitInput && unitInput.value.trim() && !user.unit) {
    user.unit = unitInput.value.trim();
  }

  if (sp) {
    const newReservation = {
      date: formatted,
      unit: unitVal,
      resident: user.fullName || 'Condômino'
    };
    sp.reservations.push(newReservation);
    window.CondoData.saveDB(AppState.db);

    if (window.CondoCloud && window.CondoCloud.isCloudEnabled()) {
      const resAuth = AppState.db.session.residentAuth;
      const sb = window.CondoCloud.getSupabaseClient();
      if (resAuth && sb) {
        try {
          await sb.rpc('resident_reserve_space', {
            p_cpf: resAuth.cpf,
            p_password: resAuth.password,
            p_space_id: sp.id,
            p_reservation: newReservation
          });
        } catch (err) {
          console.error('Erro RPC resident_reserve_space:', err);
        }
      } else {
        syncAdminRow('spaces', {
          id: sp.id,
          name: sp.name,
          subtitle: sp.subtitle,
          fee: sp.fee,
          rules: sp.rules,
          reservations: sp.reservations
        });
      }
    }
  }
  closeModal();
  showToast(`Reserva de ${sp.name} confirmada para ${formatted}!`);
}

function openCondoDetailModal(condoId) {
  const c = AppState.db.condos.find(x => x.id === condoId);
  if (!c) return;
  const condoResCount = (AppState.db.residents || []).filter(r => r.condoId === c.id || r.condoName === c.name).length;
  AppState.activeModal = {
    title: c.name,
    html: `
      <p style="font-size:13px;color:#475569;margin-bottom:12px;">📍 ${c.address}</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;font-size:13px;">
        <div style="background:#f8fafc;padding:10px;border-radius:8px;">Unidades: <strong>${c.units}</strong></div>
        <div style="background:#f8fafc;padding:10px;border-radius:8px;">Síndico: <strong>${c.syndic}</strong></div>
        <div style="background:#f8fafc;padding:10px;border-radius:8px;">Condôminos: <strong>${condoResCount}</strong></div>
        <div style="background:#f8fafc;padding:10px;border-radius:8px;">Status: <strong>${c.status}</strong></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
        <button class="btn-solid-sm" onclick="closeModal(); openNewResidentModal('${c.id}');">👥 + Condômino</button>
        <button class="btn-outline-sm" onclick="closeModal(); openNewInspectionModal('${c.name}');">📋 Agendar Vistoria</button>
      </div>
      <button class="btn-solid-sm" style="background:#dc2626;width:100%;" onclick="deleteCondo('${c.id}')">Excluir Condomínio</button>
    `
  };
  renderAll();
}

function deleteCondo(condoId) {
  AppState.db.condos = AppState.db.condos.filter(c => c.id !== condoId);
  AppState.db.residents = (AppState.db.residents || []).filter(r => r.condoId !== condoId);
  window.CondoData.saveDB(AppState.db);
  syncDeleteAdminRow('condos', condoId);
  closeModal();
  showToast('Condomínio removido.');
}

function openNewCondoModal() {
  AppState.activeModal = {
    title: 'Cadastrar Condomínio',
    html: `
      <div class="form-group">
        <label class="form-label">Nome do Condomínio</label>
        <input type="text" id="newCondoName" class="form-control" placeholder="Ex: Ed. Solar das Flores" />
      </div>
      <div class="form-group">
        <label class="form-label">Cidade / Endereço</label>
        <input type="text" id="newCondoCity" class="form-control" placeholder="Ex: São Paulo - SP" />
      </div>
      <div class="form-group">
        <label class="form-label">Quantidade de Unidades</label>
        <input type="number" id="newCondoUnits" class="form-control" placeholder="Ex: 120" />
      </div>
      <div class="form-group">
        <label class="form-label">Síndico / Responsável</label>
        <input type="text" id="newCondoSyndic" class="form-control" placeholder="Nome do síndico" />
      </div>
      <button class="btn-primary-blue" onclick="saveNewCondo()">Salvar Condomínio</button>
    `
  };
  renderAll();
}

function saveNewCondo() {
  const name = document.getElementById('newCondoName').value.trim();
  const city = document.getElementById('newCondoCity').value.trim() || 'Não informado';
  const units = parseInt(document.getElementById('newCondoUnits').value, 10) || 0;
  const syndic = document.getElementById('newCondoSyndic').value.trim() || 'Administração';
  if (!name) {
    showToast('Informe o nome do condomínio.');
    return;
  }

  const newCondo = {
    id: 'condo-' + Date.now(),
    name,
    city,
    address: city,
    units,
    status: 'Ativo',
    syndic,
    conformity: 100
  };
  AppState.db.condos.unshift(newCondo);
  window.CondoData.saveDB(AppState.db);
  syncAdminRow('condos', {
    id: newCondo.id,
    name: newCondo.name,
    city: newCondo.city,
    address: newCondo.address,
    units: newCondo.units,
    syndic: newCondo.syndic,
    status: newCondo.status,
    conformity: newCondo.conformity
  });
  closeModal();
  showToast(`Condomínio "${name}" cadastrado!`);
}

function openNewResidentModal(defaultCondoId = '') {
  const condos = AppState.db.condos || [];
  if (condos.length === 0) {
    showToast('Cadastre um condomínio primeiro antes de adicionar condôminos.');
    openNewCondoModal();
    return;
  }

  AppState.activeModal = {
    title: 'Cadastrar Condômino',
    html: `
      <div class="form-group">
        <label class="form-label">Condomínio</label>
        <select id="newResCondo" class="form-control">
          ${condos.map(c => `<option value="${c.id}" ${c.id === defaultCondoId ? 'selected' : ''}>${c.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Nome Completo do Morador</label>
        <input type="text" id="newResName" class="form-control" placeholder="Ex: Maria da Silva" />
      </div>
      <div class="form-group">
        <label class="form-label">CPF (será usado para login do morador)</label>
        <input type="text" id="newResCpf" class="form-control" placeholder="000.000.000-00" maxlength="14" oninput="formatCPFMask(this)" />
      </div>
      <div class="form-group">
        <label class="form-label">Unidade / Apartamento</label>
        <input type="text" id="newResUnit" class="form-control" placeholder="Ex: Apto. 101 - Torre A" />
      </div>
      <div class="form-group">
        <label class="form-label">E-mail (opcional)</label>
        <input type="email" id="newResEmail" class="form-control" placeholder="morador@email.com" />
      </div>
      <div class="form-group">
        <label class="form-label">Senha Inicial de Acesso</label>
        <input type="password" id="newResPass" class="form-control" placeholder="Mínimo 4 caracteres" />
      </div>
      <button class="btn-primary-blue" onclick="saveNewResident()">Cadastrar Condômino</button>
    `
  };
  renderAll();
}

async function saveNewResident() {
  const condoId = document.getElementById('newResCondo')?.value || '';
  const condo = AppState.db.condos.find(c => c.id === condoId);
  const fullName = document.getElementById('newResName')?.value.trim() || '';
  const cpf = document.getElementById('newResCpf')?.value.trim() || '';
  const unit = document.getElementById('newResUnit')?.value.trim() || '';
  const email = document.getElementById('newResEmail')?.value.trim() || '';
  const password = document.getElementById('newResPass')?.value || '';

  if (!condo || !fullName || !cpf || !unit || password.length < 4) {
    showToast('Preencha condomínio, nome, CPF, unidade e senha (mín. 4 caracteres).');
    return;
  }

  const cleanCpf = cpf.replace(/\D/g, '');
  if ((AppState.db.residents || []).some(r => r.cpf.replace(/\D/g, '') === cleanCpf)) {
    showToast('Já existe um condômino cadastrado com este CPF.');
    return;
  }

  const newId = 'res-' + Date.now();
  if (window.CondoCloud && window.CondoCloud.isCloudEnabled() && AppState.db.currentUser.admin?.id) {
    const cloudRes = await window.CondoCloud.createResidentCloud({
      id: newId,
      condoId: condo.id,
      condoName: condo.name,
      fullName,
      cpf,
      email,
      unit,
      password
    });
    if (!cloudRes.ok) {
      showToast('Erro ao salvar condômino na nuvem: ' + cloudRes.error);
      return;
    }
  }

  AppState.db.residents.unshift({
    id: newId,
    condoId: condo.id,
    condoName: condo.name,
    fullName,
    cpf,
    email,
    unit,
    password,
    status: 'Ativo'
  });
  window.CondoData.saveDB(AppState.db);
  closeModal();
  showToast(`Condômino "${fullName}" cadastrado!`);
}

function openResidentDetailModal(resId) {
  const r = (AppState.db.residents || []).find(x => x.id === resId);
  if (!r) return;
  AppState.activeModal = {
    title: r.fullName,
    html: `
      <div style="display:grid;gap:8px;margin-bottom:16px;font-size:13px;">
        <div style="background:#f8fafc;padding:10px;border-radius:8px;">🏢 Condomínio: <strong>${r.condoName}</strong></div>
        <div style="background:#f8fafc;padding:10px;border-radius:8px;">🔑 Unidade: <strong>${r.unit}</strong></div>
        <div style="background:#f8fafc;padding:10px;border-radius:8px;">🪪 CPF (Login): <strong>${r.cpf}</strong></div>
        ${r.email ? `<div style="background:#f8fafc;padding:10px;border-radius:8px;">✉️ E-mail: <strong>${r.email}</strong></div>` : ''}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <button class="btn-outline-sm" onclick="closeModal(); openNewBoletoModal('${r.unit}', '${r.cpf}', '${r.condoName}');">📄 Lançar Boleto</button>
        <button class="btn-solid-sm" style="background:#dc2626;" onclick="deleteResident('${r.id}')">Excluir Morador</button>
      </div>
    `
  };
  renderAll();
}

function deleteResident(resId) {
  AppState.db.residents = (AppState.db.residents || []).filter(r => r.id !== resId);
  window.CondoData.saveDB(AppState.db);
  if (window.CondoCloud && window.CondoCloud.isCloudEnabled()) {
    window.CondoCloud.deleteResidentCloud(resId);
  }
  closeModal();
  showToast('Condômino removido.');
}

function syncAdminRow(table, row) {
  const syndicId = AppState.db.currentUser.admin?.id;
  if (!syndicId || !window.CondoCloud || !window.CondoCloud.isCloudEnabled()) return;
  window.CondoCloud.upsertRowCloud(table, { ...row, syndic_id: syndicId });
}

function syncDeleteAdminRow(table, id) {
  const syndicId = AppState.db.currentUser.admin?.id;
  if (!syndicId || !window.CondoCloud || !window.CondoCloud.isCloudEnabled()) return;
  window.CondoCloud.deleteRowCloud(table, id);
}

function openNewInspectionModal(defaultCondo = '') {
  const hasCondos = AppState.db.condos.length > 0;
  AppState.activeModal = {
    title: 'Agendar Nova Vistoria',
    html: `
      <div class="form-group">
        <label class="form-label">Condomínio</label>
        ${hasCondos ? `
          <select id="newInsCondo" class="form-control">
            ${AppState.db.condos.map(c => `<option value="${c.name}" ${c.name === defaultCondo ? 'selected' : ''}>${c.name}</option>`).join('')}
          </select>
        ` : `
          <input type="text" id="newInsCondo" class="form-control" placeholder="Digite o nome do condomínio" value="${defaultCondo}" />
        `}
      </div>
      <div class="form-group">
        <label class="form-label">Tipo de Vistoria</label>
        <input type="text" id="newInsType" class="form-control" placeholder="Ex: Vistoria periódica / Elevadores / Garagem" value="Vistoria periódica" />
      </div>
      <div class="form-group">
        <label class="form-label">Data</label>
        <input type="text" id="newInsDate" class="form-control" value="${todayFormatted()}" />
      </div>
      <div class="form-group">
        <label class="form-label">Horário</label>
        <input type="time" id="newInsTime" class="form-control" value="09:00" />
      </div>
      <button class="btn-primary-blue" onclick="saveNewInspection()">Confirmar Agendamento</button>
    `
  };
  renderAll();
}

function saveNewInspection() {
  const condoName = document.getElementById('newInsCondo').value.trim() || 'Condomínio';
  const type = document.getElementById('newInsType').value.trim() || 'Vistoria periódica';
  const date = document.getElementById('newInsDate').value.trim() || todayFormatted();
  const time = document.getElementById('newInsTime').value || '09:00';

  const newIns = {
    id: 'vist-' + Date.now(),
    condoName,
    type,
    date,
    time,
    status: 'Pendente',
    inspector: AppState.db.currentUser.admin.fullName || 'Gestor',
    observations: '',
    photos: [],
    checklist: [
      { id: 'c1-' + Date.now(), name: 'Hall de entrada', category: 'Áreas comuns', checked: false, rating: 'Bom', note: '' },
      { id: 'c2-' + Date.now(), name: 'Elevadores', category: 'Áreas comuns', checked: false, rating: 'Bom', note: '' },
      { id: 'c3-' + Date.now(), name: 'Escada de emergência', category: 'Áreas comuns', checked: false, rating: 'Bom', note: '' },
      { id: 'c4-' + Date.now(), name: 'Garagens', category: 'Áreas comuns', checked: false, rating: 'Bom', note: '' },
      { id: 'c5-' + Date.now(), name: 'Salão de festas / Lazer', category: 'Áreas comuns', checked: false, rating: 'Bom', note: '' }
    ]
  };

  AppState.db.inspections.unshift(newIns);
  AppState.activeInspectionId = newIns.id;
  window.CondoData.saveDB(AppState.db);
  syncAdminRow('inspections', {
    id: newIns.id,
    condo_name: newIns.condoName,
    type: newIns.type,
    date: newIns.date,
    time: newIns.time,
    status: newIns.status,
    inspector: newIns.inspector,
    observations: newIns.observations,
    photos: newIns.photos,
    checklist: newIns.checklist
  });
  closeModal();
  showToast(`Vistoria em ${condoName} agendada!`);
}

function openAdminNewTicketModal() {
  const hasCondos = AppState.db.condos.length > 0;
  AppState.activeModal = {
    title: 'Abrir Chamado',
    html: `
      <div class="form-group">
        <label class="form-label">Condomínio</label>
        ${hasCondos ? `
          <select id="admTicketCondo" class="form-control">
            ${AppState.db.condos.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
          </select>
        ` : `
          <input type="text" id="admTicketCondo" class="form-control" placeholder="Nome do condomínio" value="" />
        `}
      </div>
      <div class="form-group">
        <label class="form-label">Título da Solicitação / Manutenção</label>
        <input type="text" id="admTicketTitle" class="form-control" placeholder="Ex: Manutenção portão automático" />
      </div>
      <div class="form-group">
        <label class="form-label">Descrição</label>
        <textarea id="admTicketDesc" class="form-control" placeholder="Detalhes do serviço..."></textarea>
      </div>
      <div class="form-group">
        <label class="form-label">Prioridade</label>
        <select id="admTicketPrio" class="form-control">
          <option value="Alta">Alta</option>
          <option value="Média" selected>Média</option>
          <option value="Baixa">Baixa</option>
        </select>
      </div>
      <button class="btn-primary-blue" onclick="saveAdminNewTicket()">Registrar Chamado</button>
    `
  };
  renderAll();
}

function saveAdminNewTicket() {
  const condoName = document.getElementById('admTicketCondo').value.trim() || 'Condomínio';
  const title = document.getElementById('admTicketTitle').value.trim();
  const description = document.getElementById('admTicketDesc').value.trim() || title;
  const priority = document.getElementById('admTicketPrio').value;
  if (!title) {
    showToast('Informe o título do chamado.');
    return;
  }

  const today = todayFormatted();
  const id = `#CH-${1000 + AppState.db.tickets.length + 1}`;
  const newTicket = {
    id,
    title,
    category: 'Manutenção Predial',
    description,
    date: today,
    shortDate: today.slice(0, 5),
    status: 'Aberto',
    priority,
    condoName,
    unit: 'Administração',
    author: AppState.db.currentUser.admin.fullName || 'Gestor',
    visibleToResident: true,
    linkedPendingId: null,
    photos: [],
    history: [{ date: today, text: 'Chamado aberto pelo Gestor.' }]
  };
  AppState.db.tickets.unshift(newTicket);
  window.CondoData.saveDB(AppState.db);
  syncAdminRow('tickets', {
    id: newTicket.id,
    title: newTicket.title,
    category: newTicket.category,
    description: newTicket.description,
    date: newTicket.date,
    short_date: newTicket.shortDate,
    status: newTicket.status,
    priority: newTicket.priority,
    condo_name: newTicket.condoName,
    unit: newTicket.unit,
    author: newTicket.author,
    visible_to_resident: newTicket.visibleToResident,
    linked_pending_id: newTicket.linkedPendingId,
    photos: newTicket.photos,
    history: newTicket.history
  });
  closeModal();
  showToast(`Chamado ${id} registrado!`);
}

function exportInspectionReportPDF() {
  showToast('Abrindo impressão / salvar como PDF...');
  setTimeout(() => {
    window.print();
  }, 400);
}

window.addEventListener('DOMContentLoaded', async () => {
  if (AppState.db.session && AppState.db.session.isLoggedIn && AppState.db.session.activeRole) {
    AppState.viewMode = AppState.db.session.activeRole;
  }
  renderAll();

  if (
    window.CondoCloud &&
    window.CondoCloud.isCloudEnabled() &&
    AppState.db.session?.isLoggedIn &&
    AppState.db.session?.activeRole === 'admin' &&
    AppState.db.currentUser.admin?.id
  ) {
    const workspace = await window.CondoCloud.fetchSyndicWorkspaceCloud(AppState.db.currentUser.admin.id);
    if (workspace) {
      AppState.db.condos = workspace.condos;
      AppState.db.residents = workspace.residents;
      AppState.db.boletos = workspace.boletos;
      AppState.db.tickets = workspace.tickets;
      AppState.db.inspections = workspace.inspections;
      AppState.db.pendings = workspace.pendings;
      AppState.db.documents = workspace.documents;
      AppState.db.spaces = workspace.spaces;
      AppState.db.notices = workspace.notices;
      window.CondoData.saveDB(AppState.db);
      renderAll();
    }
  }
});
