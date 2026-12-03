/**
 * CondoGest - Camada de Dados e Estado (LocalStorage)
 * Base limpa pronta para cadastros e testes práticos.
 */

const STORAGE_KEY = 'condogest_prod_db_v7';
const LEGACY_STORAGE_KEYS = [
  'condogest_prod_db_v6',
  'condogest_prod_db_v5',
  'condogest_prod_db_v4',
  'condogest_prod_db_v3'
];

const INITIAL_DATA = {
  session: {
    isLoggedIn: false,
    activeRole: null, // 'resident' | 'admin'
    loginChoiceRole: 'resident'
  },
  currentUser: {
    resident: {
      name: 'Condômino',
      fullName: 'Condômino',
      cpf: '',
      email: '',
      unit: '',
      condoId: null,
      condoName: ''
    },
    admin: {
      name: 'Gestor',
      fullName: 'Gestor',
      cpf: '',
      role: 'Gestor / Administradora',
      email: '',
      dateLabel: ''
    }
  },
  condos: [],
  boletos: [],
  tickets: [],
  inspections: [],
  pendings: [],
  documents: [],
  spaces: [],
  notices: []
};

function createFreshDB() {
  return JSON.parse(JSON.stringify(INITIAL_DATA));
}

function clearLegacyStorage() {
  try {
    LEGACY_STORAGE_KEYS.forEach(key => localStorage.removeItem(key));
  } catch (e) {
    // Ignora erro caso localStorage não esteja disponível
  }
}

function normalizeDB(parsed) {
  const base = createFreshDB();
  return {
    session: { ...base.session, ...(parsed.session || {}) },
    currentUser: {
      resident: { ...base.currentUser.resident, ...(parsed.currentUser?.resident || {}) },
      admin: { ...base.currentUser.admin, ...(parsed.currentUser?.admin || {}) }
    },
    condos: Array.isArray(parsed.condos) ? parsed.condos : [],
    boletos: Array.isArray(parsed.boletos) ? parsed.boletos : [],
    tickets: Array.isArray(parsed.tickets) ? parsed.tickets : [],
    inspections: Array.isArray(parsed.inspections) ? parsed.inspections : [],
    pendings: Array.isArray(parsed.pendings) ? parsed.pendings : [],
    documents: Array.isArray(parsed.documents) ? parsed.documents : [],
    spaces: Array.isArray(parsed.spaces) ? parsed.spaces : [],
    notices: Array.isArray(parsed.notices) ? parsed.notices : []
  };
}

function loadDB() {
  clearLegacyStorage();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = createFreshDB();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    return normalizeDB(JSON.parse(raw));
  } catch (e) {
    console.error('Erro ao carregar dados do LocalStorage:', e);
    return createFreshDB();
  }
}

function saveDB(db) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch (e) {
    console.error('Erro ao salvar dados no LocalStorage:', e);
  }
}

function resetDB() {
  clearLegacyStorage();
  const fresh = createFreshDB();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}

window.CondoData = {
  loadDB,
  saveDB,
  resetDB
};
