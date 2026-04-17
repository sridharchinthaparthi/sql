/**
 * db.js — Database Initialization & Query Engine
 * Uses sql.js (SQLite compiled to WebAssembly)
 * Handles: init, seeding, persistence (IndexedDB), query execution
 */

// ── Global DB instance ──
window.DB = null;

// ── IndexedDB key for persistence ──
const IDB_DB_NAME = "sqlab_idb";
const IDB_STORE    = "db_store";
const IDB_KEY      = "sqlite_db";

// ── SQL: Table creation + sample data ──
const SEED_SQL = `
-- =============================
--  TABLE: departments
-- =============================
CREATE TABLE IF NOT EXISTS departments (
  dept_id   INTEGER PRIMARY KEY,
  dept_name TEXT NOT NULL,
  location  TEXT,
  budget    REAL,
  manager_id INTEGER
);

INSERT INTO departments (dept_id, dept_name, location, budget, manager_id) VALUES
  (1, 'Engineering',    'Bangalore',  5000000, 3),
  (2, 'Marketing',      'Mumbai',     2000000, 7),
  (3, 'Human Resources','Delhi',      1500000, 12),
  (4, 'Finance',        'Hyderabad',  2500000, 15),
  (5, 'Sales',          'Chennai',    3000000, 19),
  (6, 'Operations',     'Pune',       1800000, 24),
  (7, 'Research',       'Bangalore',  4000000, 28),
  (8, 'Legal',          'Mumbai',     1200000, NULL);

-- =============================
--  TABLE: employees
-- =============================
CREATE TABLE IF NOT EXISTS employees (
  emp_id      INTEGER PRIMARY KEY,
  first_name  TEXT NOT NULL,
  last_name   TEXT NOT NULL,
  email       TEXT UNIQUE,
  phone       TEXT,
  hire_date   TEXT,
  job_title   TEXT,
  dept_id     INTEGER REFERENCES departments(dept_id),
  manager_id  INTEGER REFERENCES employees(emp_id),
  salary      REAL,
  status      TEXT DEFAULT 'active'
);

INSERT INTO employees VALUES
  (1,  'Arjun',     'Sharma',    'arjun.sharma@corp.com',    '9810001001', '2018-03-12', 'Software Engineer',       1, 3,  85000, 'active'),
  (2,  'Priya',     'Patel',     'priya.patel@corp.com',     '9810001002', '2019-07-22', 'Software Engineer',       1, 3,  88000, 'active'),
  (3,  'Rahul',     'Gupta',     'rahul.gupta@corp.com',     '9810001003', '2016-01-15', 'Engineering Manager',     1, NULL,130000, 'active'),
  (4,  'Sneha',     'Reddy',     'sneha.reddy@corp.com',     '9810001004', '2020-11-01', 'Junior Developer',        1, 3,  62000, 'active'),
  (5,  'Vikram',    'Singh',     'vikram.singh@corp.com',    '9810001005', '2017-05-20', 'Senior Engineer',         1, 3, 110000, 'active'),
  (6,  'Ananya',    'Kumar',     'ananya.kumar@corp.com',    '9810001006', '2021-02-14', 'DevOps Engineer',         1, 3,  78000, 'active'),
  (7,  'Suresh',    'Nair',      'suresh.nair@corp.com',     '9810001007', '2015-09-10', 'Marketing Director',      2, NULL,125000, 'active'),
  (8,  'Kavita',    'Mehta',     'kavita.mehta@corp.com',    '9810001008', '2019-04-30', 'Marketing Analyst',       2, 7,  72000, 'active'),
  (9,  'Deepak',    'Joshi',     'deepak.joshi@corp.com',    '9810001009', '2020-08-17', 'Content Strategist',      2, 7,  68000, 'active'),
  (10, 'Meera',     'Iyer',      'meera.iyer@corp.com',      '9810001010', '2018-12-05', 'SEO Specialist',          2, 7,  65000, 'active'),
  (11, 'Aakash',    'Verma',     'aakash.verma@corp.com',    '9810001011', '2022-01-10', 'Marketing Intern',        2, 7,  35000, 'active'),
  (12, 'Pooja',     'Bhatia',    'pooja.bhatia@corp.com',    '9810001012', '2014-07-01', 'HR Manager',              3, NULL,118000, 'active'),
  (13, 'Rohit',     'Chopra',    'rohit.chopra@corp.com',    '9810001013', '2019-03-25', 'HR Generalist',           3, 12,  70000, 'active'),
  (14, 'Divya',     'Saxena',    'divya.saxena@corp.com',    '9810001014', '2021-06-18', 'Recruiter',               3, 12,  60000, 'active'),
  (15, 'Nikhil',    'Ahuja',     'nikhil.ahuja@corp.com',    '9810001015', '2013-11-22', 'CFO',                     4, NULL,175000, 'active'),
  (16, 'Shruti',    'Pandey',    'shruti.pandey@corp.com',   '9810001016', '2018-08-09', 'Financial Analyst',       4, 15,  80000, 'active'),
  (17, 'Kiran',     'Rao',       'kiran.rao@corp.com',       '9810001017', '2020-04-12', 'Accountant',              4, 15,  67000, 'active'),
  (18, 'Bhavna',    'Desai',     'bhavna.desai@corp.com',    '9810001018', '2022-09-05', 'Finance Intern',          4, 15,  34000, 'active'),
  (19, 'Rajesh',    'Pillai',    'rajesh.pillai@corp.com',   '9810001019', '2012-03-14', 'Sales Director',          5, NULL,155000, 'active'),
  (20, 'Anita',     'Kapoor',    'anita.kapoor@corp.com',    '9810001020', '2017-10-30', 'Sales Manager',           5, 19, 105000, 'active'),
  (21, 'Sanjay',    'Malhotra',  'sanjay.malhotra@corp.com', '9810001021', '2019-01-07', 'Sales Executive',         5, 20,  72000, 'active'),
  (22, 'Geeta',     'Tiwari',    'geeta.tiwari@corp.com',    '9810001022', '2020-05-18', 'Sales Executive',         5, 20,  71000, 'active'),
  (23, 'Harish',    'Srivastava','harish.sr@corp.com',       '9810001023', '2021-11-22', 'Sales Trainee',           5, 20,  42000, 'active'),
  (24, 'Lalita',    'Ghosh',     'lalita.ghosh@corp.com',    '9810001024', '2016-06-10', 'Operations Manager',      6, NULL,112000, 'active'),
  (25, 'Manoj',     'Banerjee',  'manoj.banerjee@corp.com',  '9810001025', '2018-09-14', 'Operations Analyst',      6, 24,  76000, 'active'),
  (26, 'Sonia',     'Chatterjee','sonia.chatterjee@corp.com','9810001026', '2021-03-29', 'Supply Chain Coord.',     6, 24,  63000, 'active'),
  (27, 'Tarun',     'Das',       'tarun.das@corp.com',       '9810001027', '2022-07-11', 'Logistics Executive',     6, 24,  55000, 'active'),
  (28, 'Usha',      'Mishra',    'usha.mishra@corp.com',     '9810001028', '2011-04-02', 'Research Director',       7, NULL,162000, 'active'),
  (29, 'Varun',     'Naidu',     'varun.naidu@corp.com',     '9810001029', '2017-08-23', 'Data Scientist',          7, 28, 115000, 'active'),
  (30, 'Winnie',    'George',    'winnie.george@corp.com',   '9810001030', '2019-12-01', 'Research Analyst',        7, 28,  88000, 'active'),
  (31, 'Xavier',    'Thomas',    'xavier.thomas@corp.com',   '9810001031', '2021-05-15', 'Research Intern',         7, 28,  40000, 'active'),
  (32, 'Yamini',    'Krishnan',  'yamini.krishnan@corp.com', '9810001032', '2023-02-20', 'Software Engineer',       1, 3,  72000, 'active'),
  (33, 'Zara',      'Khan',      'zara.khan@corp.com',       '9810001033', '2022-10-10', 'QA Engineer',             1, 3,  74000, 'active'),
  (34, 'Amit',      'Soni',      'amit.soni@corp.com',       '9810001034', '2018-06-06', 'Full Stack Developer',    1, 3,  92000, 'active'),
  (35, 'Bhanu',     'Prakash',   'bhanu.prakash@corp.com',   '9810001035', '2020-09-09', 'Cloud Architect',         1, 3, 120000, 'active'),
  (36, 'Chetan',    'Kulkarni',  'chetan.kulkarni@corp.com', '9810001036', '2016-12-12', 'Data Engineer',           7, 28,  98000, 'active'),
  (37, 'Deepika',   'Rawat',     'deepika.rawat@corp.com',   '9810001037', '2019-05-05', 'Business Analyst',        2, 7,  78000, 'inactive'),
  (38, 'Esha',      'Garg',      'esha.garg@corp.com',       '9810001038', '2021-08-08', 'Financial Analyst',       4, 15,  76000, 'inactive'),
  (39, 'Farhan',    'Sheikh',    'farhan.sheikh@corp.com',   '9810001039', '2017-03-03', 'Legal Counsel',           8, NULL, 105000,'active'),
  (40, 'Gita',      'Bajaj',     'gita.bajaj@corp.com',      '9810001040', '2023-01-16', 'Junior Recruiter',        3, 12,  48000, 'active');

-- =============================
--  TABLE: projects
-- =============================
CREATE TABLE IF NOT EXISTS projects (
  project_id   INTEGER PRIMARY KEY,
  project_name TEXT NOT NULL,
  start_date   TEXT,
  end_date     TEXT,
  status       TEXT DEFAULT 'active',
  budget       REAL,
  dept_id      INTEGER REFERENCES departments(dept_id)
);

INSERT INTO projects VALUES
  (1,  'Cloud Migration',          '2023-01-10', '2023-12-31', 'completed', 800000,  1),
  (2,  'AI Chatbot',               '2023-06-01', '2024-06-01', 'active',    500000,  7),
  (3,  'ERP Implementation',       '2022-09-01', '2023-09-01', 'completed', 1200000, 4),
  (4,  'CRM Revamp',               '2023-03-15', '2024-03-15', 'active',    400000,  2),
  (5,  'Data Warehouse',           '2023-07-01', '2024-07-01', 'active',    950000,  7),
  (6,  'Mobile App v2',            '2024-01-01', '2024-09-30', 'active',    320000,  1),
  (7,  'HR Portal',                '2023-05-01', '2023-11-30', 'completed', 250000,  3),
  (8,  'Supply Chain Optimization','2023-08-01', '2024-08-01', 'active',    600000,  6),
  (9,  'Marketing Automation',     '2024-02-01', '2024-12-31', 'active',    180000,  2),
  (10, 'Compliance System',        '2023-10-01', '2024-10-01', 'active',    300000,  8),
  (11, 'Sales Dashboard',          '2023-04-01', '2023-10-01', 'completed', 150000,  5),
  (12, 'API Gateway',              '2024-03-01', NULL,          'active',    420000,  1);

-- =============================
--  TABLE: emp_projects (junction)
-- =============================
CREATE TABLE IF NOT EXISTS emp_projects (
  emp_id     INTEGER REFERENCES employees(emp_id),
  project_id INTEGER REFERENCES projects(project_id),
  role       TEXT,
  hours      INTEGER,
  PRIMARY KEY (emp_id, project_id)
);

INSERT INTO emp_projects VALUES
  (1,  1, 'Developer',       320),
  (1,  6, 'Lead Developer',  180),
  (2,  1, 'Tester',          200),
  (2,  2, 'Backend Dev',     280),
  (3,  1, 'Architect',       400),
  (3,  6, 'Tech Lead',       300),
  (4,  6, 'Junior Dev',      160),
  (5,  1, 'Senior Dev',      380),
  (5,  5, 'Data Engineer',   200),
  (6,  1, 'DevOps',          260),
  (6,  6, 'DevOps',          220),
  (7,  4, 'Sponsor',          40),
  (8,  4, 'Analyst',         180),
  (9,  4, 'Content Lead',    150),
  (10, 4, 'SEO Lead',        120),
  (12, 7, 'Sponsor',          30),
  (13, 7, 'Coordinator',     200),
  (14, 7, 'Developer',       180),
  (15, 3, 'Sponsor',          20),
  (16, 3, 'Lead Analyst',    300),
  (17, 3, 'Accountant',      250),
  (19, 11,'Sponsor',          25),
  (20, 11,'Manager',         180),
  (21, 11,'Analyst',         220),
  (24, 8, 'Manager',         350),
  (25, 8, 'Analyst',         280),
  (26, 8, 'Coordinator',     200),
  (28, 2, 'Lead Scientist',  400),
  (28, 5, 'Director',        250),
  (29, 2, 'Data Scientist',  380),
  (29, 5, 'Lead DS',         300),
  (30, 2, 'Researcher',      200),
  (30, 5, 'Analyst',         180),
  (34, 2, 'Full Stack Dev',  250),
  (35, 2, 'Cloud Architect',  200),
  (36, 5, 'Data Engineer',   320),
  (39,10, 'Legal Advisor',   150),
  (33, 6, 'QA Engineer',     140),
  (32, 6, 'Junior Dev',      120),
  (2,  12,'Backend Dev',     100);

-- =============================
--  TABLE: salaries (history)
-- =============================
CREATE TABLE IF NOT EXISTS salaries (
  salary_id  INTEGER PRIMARY KEY,
  emp_id     INTEGER REFERENCES employees(emp_id),
  amount     REAL,
  from_date  TEXT,
  to_date    TEXT
);

INSERT INTO salaries VALUES
  (1,  1, 65000, '2018-03-12', '2020-03-11'),
  (2,  1, 75000, '2020-03-12', '2022-03-11'),
  (3,  1, 85000, '2022-03-12', NULL),
  (4,  2, 68000, '2019-07-22', '2021-07-21'),
  (5,  2, 80000, '2021-07-22', '2023-07-21'),
  (6,  2, 88000, '2023-07-22', NULL),
  (7,  3,100000, '2016-01-15', '2019-01-14'),
  (8,  3,118000, '2019-01-15', '2022-01-14'),
  (9,  3,130000, '2022-01-15', NULL),
  (10, 5, 85000, '2017-05-20', '2020-05-19'),
  (11, 5,100000, '2020-05-20', '2022-05-19'),
  (12, 5,110000, '2022-05-20', NULL),
  (13,15,150000, '2013-11-22', '2018-11-21'),
  (14,15,165000, '2018-11-22', '2021-11-21'),
  (15,15,175000, '2021-11-22', NULL),
  (16,19,130000, '2012-03-14', '2017-03-13'),
  (17,19,145000, '2017-03-14', '2020-03-13'),
  (18,19,155000, '2020-03-14', NULL),
  (19,28,140000, '2011-04-02', '2016-04-01'),
  (20,28,155000, '2016-04-02', '2020-04-01'),
  (21,28,162000, '2020-04-02', NULL);
`;

/**
 * saveToIndexedDB — Serializes the SQLite DB and writes to IndexedDB.
 */
async function saveToIndexedDB(db) {
  return new Promise((resolve, reject) => {
    const data = db.export(); // Uint8Array
    const request = indexedDB.open(IDB_DB_NAME, 1);

    request.onupgradeneeded = (e) => {
      e.target.result.createObjectStore(IDB_STORE);
    };
    request.onsuccess = (e) => {
      const idb = e.target.result;
      const tx  = idb.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(data, IDB_KEY);
      tx.oncomplete = resolve;
      tx.onerror    = reject;
    };
    request.onerror = reject;
  });
}

/**
 * loadFromIndexedDB — Reads saved SQLite binary from IndexedDB.
 * Returns Uint8Array or null if nothing saved.
 */
async function loadFromIndexedDB() {
  return new Promise((resolve) => {
    const request = indexedDB.open(IDB_DB_NAME, 1);

    request.onupgradeneeded = (e) => {
      e.target.result.createObjectStore(IDB_STORE);
    };
    request.onsuccess = (e) => {
      const idb = e.target.result;
      const tx  = idb.transaction(IDB_STORE, "readonly");
      const get = tx.objectStore(IDB_STORE).get(IDB_KEY);
      get.onsuccess = () => resolve(get.result || null);
      get.onerror   = () => resolve(null);
    };
    request.onerror = () => resolve(null);
  });
}

/**
 * deleteFromIndexedDB — Removes saved state (used on reset).
 */
async function deleteFromIndexedDB() {
  return new Promise((resolve) => {
    const request = indexedDB.open(IDB_DB_NAME, 1);
    request.onsuccess = (e) => {
      const idb = e.target.result;
      const tx  = idb.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(IDB_KEY);
      tx.oncomplete = resolve;
      tx.onerror    = resolve;
    };
    request.onerror = resolve;
  });
}

/**
 * initDB — Main entry. Loads sql.js WASM, then either:
 *   1. Restores from IndexedDB (if saved)
 *   2. Creates fresh DB and seeds it
 */
async function initDB() {
  // sql.js needs the WASM file — served from cdnjs
  const SQL = await initSqlJs({
    locateFile: (file) =>
      `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.2/${file}`
  });

  // Try loading persisted DB
  const saved = await loadFromIndexedDB();

  if (saved) {
    // Restore from saved binary
    window.DB = new SQL.Database(saved);
    console.log("[SQLab] Restored database from IndexedDB.");
  } else {
    // Fresh DB + seed
    window.DB = new SQL.Database();
    window.DB.run(SEED_SQL);
    await saveToIndexedDB(window.DB);
    console.log("[SQLab] Fresh database created and seeded.");
  }

  return window.DB;
}

/**
 * resetDB — Drops all data and re-seeds, then re-saves.
 */
async function resetDB() {
  await deleteFromIndexedDB();
  window.DB.close();
  const SQL = await initSqlJs({
    locateFile: (file) =>
      `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.2/${file}`
  });
  window.DB = new SQL.Database();
  window.DB.run(SEED_SQL);
  await saveToIndexedDB(window.DB);
  console.log("[SQLab] Database reset to defaults.");
}

/**
 * runQuery — Executes SQL string, returns structured result.
 * @param {string} sql
 * @returns {{ columns, rows, rowsAffected, time, isSelect, error }}
 */
function runQuery(sql) {
  const start = performance.now();

  try {
    // Run the query
    const results = window.DB.exec(sql);
    const time    = +(performance.now() - start).toFixed(2);

    if (results.length === 0) {
      // Non-SELECT (INSERT, UPDATE, DELETE, CREATE, etc.)
      // Get rows affected via a db change count trick
      let rowsAffected = 0;
      try {
        const r = window.DB.exec("SELECT changes()");
        rowsAffected = r[0]?.values[0]?.[0] ?? 0;
      } catch {}

      // Persist any mutations
      saveToIndexedDB(window.DB).catch(() => {});

      return {
        isSelect:     false,
        columns:      [],
        rows:         [],
        rowsAffected,
        time,
        error:        null
      };
    }

    // SELECT result
    const { columns, values } = results[0];

    return {
      isSelect: true,
      columns,
      rows:         values,
      rowsAffected: values.length,
      time,
      error:        null
    };

  } catch (err) {
    const time = +(performance.now() - start).toFixed(2);
    return {
      isSelect:     false,
      columns:      [],
      rows:         [],
      rowsAffected: 0,
      time,
      error:        err.message || String(err)
    };
  }
}