const projects = [
  {
    title: 'Instalasi Ulang Sistem Operasi & Penggantian HDD',
    scope: 'Instalasi ulang Windows OS pada unit laptop klien, pemeriksaan kondisi hardware, persiapan HDD pengganti untuk unit backup.',
    hw: 'Laptop Klien, HDD 2.5", Installer Windows OS',
    img: 'assets/images/proj-01-os-install.jpg',
    tag: 'OS INSTALLATION',
    cat: 'HARDWARE & SISTEM',
    catKey: 'hardware',
  },
  {
    title: 'Penarikan Kabel Daya CCTV Jalur Outdoor',
    scope: 'Penarikan kabel pada jalur outdoor menuju titik kamera, pengukuran panjang dari gulungan, persiapan jalur sebelum masuk konduit.',
    hw: 'Kabel Power 2x1.5mm, Cable Reel',
    img: 'assets/images/proj-02-cable-pulling.jpg',
    tag: 'CABLE PULLING',
    cat: 'JARINGAN & KABEL',
    catKey: 'jaringan',
  },
  {
    title: 'Monitoring Multi-Channel CCTV Area Residensial',
    scope: 'Konfigurasi split-view 16 kamera pada monitor NVR, verifikasi sudut pandang tiap titik, pengecekan status rekaman aktif.',
    hw: 'NVR 16-Channel, Monitor, Kamera IP Indoor/Outdoor',
    img: 'assets/images/proj-03-cctv-multiview.jpg',
    tag: '16-CH MULTIVIEW',
    cat: 'SURVEILLANCE CCTV',
    catKey: 'cctv',
  },
  {
    title: 'Setup Rack Jaringan, UPS & Access Point Ruang Server',
    scope: 'Perapian kabel pada rack, instalasi UPS & router WiFi, pengecekan status koneksi melalui laptop teknisi di lapangan.',
    hw: 'Server Rack 6U, UPS Inforce, Router Tri-Antenna, Patch Cable',
    img: 'assets/images/proj-04-rack-setup.jpg',
    tag: 'NETWORK RACK SETUP',
    cat: 'JARINGAN & KABEL',
    catKey: 'jaringan',
  },
  {
    title: 'Distribusi Unit Telepon Panasonic KX-TS505MX',
    scope: 'Penerimaan & sortir unit telepon PABX per lantai, pengecekan kelengkapan dus sebelum proses instalasi ekstensi.',
    hw: 'Panasonic KX-TS505MX x12, Kabel Ekstensi',
    img: 'assets/images/proj-05-phone-deployment.jpg',
    tag: 'TELEPHONE UNIT DEPLOYMENT',
    cat: 'IP PBX & TOA',
    catKey: 'pbx',
  },
  {
    title: 'Konfigurasi Access Point & Pemetaan Titik Pangkalan',
    scope: 'Login web-admin access point, pengaturan jaringan WiFi, pencatatan manual titik pangkalan & ID perangkat.',
    hw: 'D-Link DAP-X1810, Laptop Konfigurasi, Logbook Lapangan',
    img: 'assets/images/proj-06-ap-config.jpg',
    tag: 'AP CONFIGURATION',
    cat: 'JARINGAN & KABEL',
    catKey: 'jaringan',
  },
  {
    title: 'Instalasi Jalur Kabel di Atas Plafon Koridor Gedung',
    scope: 'Penarikan kabel jaringan di atas plafon gedung, pemasangan dudukan kabel, kerja pada ketinggian sesuai prosedur K3.',
    hw: 'Tangga Alumunium, Kabel UTP, Cable Clip',
    img: 'assets/images/proj-07-ceiling-cable.jpg',
    tag: 'CEILING CABLE ROUTING',
    cat: 'JARINGAN & KABEL',
    catKey: 'jaringan',
  },
  {
    title: 'Terminasi Panel Power Supply & Video Balun CCTV',
    scope: 'Pemasangan power supply 8-channel, terminasi kabel BNC ke video balun, perapian jalur kabel pada dinding.',
    hw: 'CCTV Power Supply 8CH, Video Balun, Kabel Coaxial',
    img: 'assets/images/proj-08-power-termination.jpg',
    tag: 'POWER & SIGNAL TERMINATION',
    cat: 'SURVEILLANCE CCTV',
    catKey: 'cctv',
  },
  {
    title: 'Deployment CCTV 8-Channel Area Dapur & Produksi',
    scope: 'Instalasi kamera fisheye & standar pada area produksi, konfigurasi DVR, monitoring bandwidth tiap channel.',
    hw: 'DVR 8-Channel, Kamera Fisheye, Monitor',
    img: 'assets/images/proj-09-dvr-deployment.jpg',
    tag: 'DVR DEPLOYMENT',
    cat: 'SURVEILLANCE CCTV',
    catKey: 'cctv',
  },
  {
    title: 'Instalasi & Pengujian Ekstensi Telepon PABX',
    scope: 'Unboxing unit telepon, pengujian nada sambung per ekstensi, pencocokan nomor sebelum serah terima ke klien.',
    hw: 'Panasonic KX-TS505MX, Kabel Line Telepon',
    img: 'assets/images/proj-10-extension-testing.jpg',
    tag: 'EXTENSION TESTING',
    cat: 'IP PBX & TOA',
    catKey: 'pbx',
  },
  {
    title: 'Pemasangan Unit Telepon & Printer pada Meja Kerja',
    scope: 'Penempatan unit telepon PABX pada meja kerja staf, pengujian sambungan line telepon, integrasi dengan printer & PC kerja.',
    hw: 'Panasonic Telephone Unit, Epson L210 Printer, PC Monitor',
    img: 'assets/images/proj-11-desk-unit.jpg',
    tag: 'DESK UNIT INSTALLATION',
    cat: 'IP PBX & TOA',
    catKey: 'pbx',
  },
  {
    title: 'Instalasi Line Telepon pada Titik Kerja Baru',
    scope: 'Pemasangan unit telepon pada titik kerja baru, penyambungan kabel line ke roset dinding, pengujian nada panggil.',
    hw: 'Panasonic Telephone Unit, Line Roset',
    img: 'assets/images/proj-12-line-install.jpg',
    tag: 'LINE INSTALLATION',
    cat: 'IP PBX & TOA',
    catKey: 'pbx',
  },
  {
    title: 'Verifikasi Rekaman CCTV Saat Instalasi Line Telepon',
    scope: 'Pengecekan hasil rekaman kamera fisheye secara langsung di lokasi, memastikan sudut pandang & kualitas gambar sudah sesuai.',
    hw: 'Kamera Fisheye Indoor, DVR/NVR',
    img: 'assets/images/proj-13-footage-verify.jpg',
    tag: 'FOOTAGE VERIFICATION',
    cat: 'SURVEILLANCE CCTV',
    catKey: 'cctv',
  },
  {
    title: 'Konfigurasi Live View NVR Hikvision via Web',
    scope: 'Login web-interface NVR Hikvision, pengaturan tampilan multi-kamera, pengecekan status live tiap channel.',
    hw: 'Hikvision NVR, Kamera IP 12-Channel, Laptop Konfigurasi',
    img: 'assets/images/proj-14-hikvision-webview.jpg',
    tag: 'HIKVISION WEB LIVE VIEW',
    cat: 'SURVEILLANCE CCTV',
    catKey: 'cctv',
  },
  {
    title: 'Pemasangan Kamera Dome pada Sudut Plafon',
    scope: 'Pemasangan kamera dome indoor pada sudut ruangan, pengaturan sudut pandang optimal, perapian jalur kabel menuju plafon.',
    hw: 'Dome Camera Indoor, Kabel Coaxial/UTP',
    img: 'assets/images/proj-15-dome-mounting.jpg',
    tag: 'DOME CAMERA MOUNTING',
    cat: 'SURVEILLANCE CCTV',
    catKey: 'cctv',
  },
];

const grid = document.getElementById('pgrid');
const modal = document.getElementById('modal');
const modalCloseBtn = document.getElementById('modalclose');
const modalPrevBtn = document.getElementById('mprev');
const modalNextBtn = document.getElementById('mnext');
const modalCounter = document.getElementById('mcounter');
const printBtn = document.getElementById('print-export-btn');
const navToggle = document.getElementById('navtoggle');
const mobileNav = document.getElementById('mobile-nav');

let activeFilter = 'all';
let activeModalList = [];
let activeModalPos = 0;
let lastFocusedEl = null;

function createLabeledParagraph(labelText, bodyText, className) {
  const p = document.createElement('p');
  if (className) p.className = className;
  const span = document.createElement('span');
  span.textContent = labelText;
  p.appendChild(span);
  p.appendChild(document.createTextNode(bodyText));
  return p;
}

function createProjectCard(project, index) {
  const card = document.createElement('article');
  card.className = 'pcard';
  card.dataset.cat = project.catKey;
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Lihat detail: ${project.title}`);

  const imgWrap = document.createElement('div');
  imgWrap.className = 'pimg';

  const img = document.createElement('img');
  img.src = project.img;
  img.alt = project.title;
  img.loading = 'lazy';
  img.decoding = 'async';

  const tag = document.createElement('span');
  tag.className = 'ptag';
  tag.textContent = project.tag;

  imgWrap.append(img, tag);

  const body = document.createElement('div');
  body.className = 'pbody';

  const catLine = document.createElement('div');
  catLine.className = 'pcatline';
  catLine.textContent = project.cat;

  const title = document.createElement('h3');
  title.textContent = project.title;

  const scope = createLabeledParagraph('SCOPE', project.scope, 'pscope');
  const hw = createLabeledParagraph('HARDWARE', project.hw, 'phw');

  body.append(catLine, title, scope, hw);
  card.append(imgWrap, body);

  const triggerOpen = () => openModalByProjectIndex(index);
  card.addEventListener('click', triggerOpen);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerOpen();
    }
  });

  return card;
}

function renderProjects() {
  const fragment = document.createDocumentFragment();
  projects.forEach((project, idx) => {
    fragment.appendChild(createProjectCard(project, idx));
  });
  grid.innerHTML = '';
  grid.appendChild(fragment);

  document.querySelectorAll('.fbtn').forEach((btn) => {
    const key = btn.dataset.f;
    const count = key === 'all'
      ? projects.length
      : projects.filter((p) => p.catKey === key).length;
    const countEl = btn.querySelector('.fcount');
    if (countEl) countEl.textContent = `(${count})`;
  });
}

function applyFilter(filterKey) {
  activeFilter = filterKey;
  document.querySelectorAll('.fbtn').forEach((btn) => {
    const isActive = btn.dataset.f === filterKey;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  grid.querySelectorAll('.pcard').forEach((card) => {
    const visible = filterKey === 'all' || card.dataset.cat === filterKey;
    card.style.display = visible ? '' : 'none';
  });
}

function getVisibleProjectIndices() {
  return projects
    .map((p, idx) => ({ p, idx }))
    .filter(({ p }) => activeFilter === 'all' || p.catKey === activeFilter)
    .map(({ idx }) => idx);
}

function setModalContent(project) {
  const mimg = document.getElementById('mimg');
  mimg.src = project.img;
  mimg.alt = project.title;
  document.getElementById('mcat').textContent = project.cat;
  document.getElementById('mtag').textContent = project.tag;
  document.getElementById('mtitle').textContent = project.title;

  const mscope = document.getElementById('mscope');
  mscope.replaceChildren(
    Object.assign(document.createElement('span'), { textContent: 'SCOPE OF WORK' }),
    document.createTextNode(project.scope)
  );

  const mhw = document.getElementById('mhw');
  mhw.replaceChildren(
    Object.assign(document.createElement('span'), { textContent: 'HARDWARE TERPASANG' }),
    document.createTextNode(project.hw)
  );

  modalCounter.textContent = `${activeModalPos + 1} / ${activeModalList.length}`;
}

function openModalByProjectIndex(projectIndex) {
  lastFocusedEl = document.activeElement;
  activeModalList = getVisibleProjectIndices();
  activeModalPos = Math.max(0, activeModalList.indexOf(projectIndex));

  setModalContent(projects[activeModalList[activeModalPos]]);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modalCloseBtn.focus();
}

function stepModal(delta) {
  if (!activeModalList.length) return;
  activeModalPos = (activeModalPos + delta + activeModalList.length) % activeModalList.length;
  setModalContent(projects[activeModalList[activeModalPos]]);
}

function closeModal() {
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
  }
}

async function handleExportPdf() {
  const images = Array.from(grid.querySelectorAll('img'));
  images.forEach((img) => {
    img.loading = 'eager';
  });

  await Promise.race([
    Promise.all(
      images.map((img) => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        });
      })
    ),
    new Promise((resolve) => setTimeout(resolve, 2500)),
  ]);

  window.print();
}

function syncPrintLiveLink() {
  const linkEl = document.getElementById('print-live-link');
  if (!linkEl) return;
  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    const cleanHost = window.location.host;
    linkEl.href = window.location.origin + '/';
    linkEl.textContent = `LIVE DOSSIER: ${cleanHost}`;
  }
}

function initMobileNav() {
  if (!navToggle || !mobileNav) return;

  const setOpen = (open) => {
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    mobileNav.hidden = !open;
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function initRevealAnimations() {
  const revealItems = document.querySelectorAll('.reveal, .reveal-item');
  if (!('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

// Event bindings
document.querySelectorAll('.fbtn').forEach((btn) => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.f));
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
modalCloseBtn.addEventListener('click', closeModal);
modalPrevBtn.addEventListener('click', () => stepModal(-1));
modalNextBtn.addEventListener('click', () => stepModal(1));

document.addEventListener('keydown', (e) => {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') stepModal(-1);
  if (e.key === 'ArrowRight') stepModal(1);
});

if (printBtn) {
  printBtn.addEventListener('click', handleExportPdf);
}

renderProjects();
syncPrintLiveLink();
initMobileNav();
initRevealAnimations();
