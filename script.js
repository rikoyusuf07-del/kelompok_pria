/* ══════════════════════════════════════════════════════════════════
   NEXUS — Portfolio Tim
   script.js
   ══════════════════════════════════════════════════════════════════

   DAFTAR ISI
   01. DATA ANGGOTA TIM   ← ★ EDIT DI SINI (bagian terpenting) ★
   02. DATA PROYEK
   03. Render kartu anggota
   04. Modal detail anggota
   05. Render kartu proyek + filter
   06. Animasi reveal saat scroll
   07. Navbar (scroll state, menu mobile, active link)
   08. Efek parallax
   09. Efek tilt pada kartu kode
   10. Cahaya mengikuti kursor di kartu anggota
   11. Kursor kustom
   12. Progress bar scroll
   13. Angka statistik berjalan
   14. Validasi form kontak
   15. Inisialisasi
   ══════════════════════════════════════════════════════════════════ */


/* ══════════════════════════════════════════════════════════════════
   01. DATA ANGGOTA TIM
   ══════════════════════════════════════════════════════════════════

   ★★★ INI BAGIAN YANG PALING SERING KAMU EDIT ★★★

   Cara menambah anggota baru:
   1. Salin satu objek { ... } di bawah (termasuk tanda kurung kurawal)
   2. Tempel setelah objek terakhir, beri tanda koma di objek sebelumnya
   3. Ubah isinya sesuai data kamu
   4. Simpan file, lalu jalankan:
        git add script.js
        git commit -m "tambah profil [namamu]"
        git push

   PENJELASAN SETIAP FIELD:
     name    → nama lengkap kamu
     role    → peran di tim (bebas, mis. "Frontend Developer")
     bio     → deskripsi singkat, 1–2 kalimat saja
     skills  → daftar keahlian, boleh 2–5 item
     photo   → (opsional) alamat foto profil. Boleh 3 cara:
                 1. File lokal  → "foto/raka.jpg"
                    (buat folder "foto" di samping index.html)
                 2. URL online  → "https://contoh.com/foto.jpg"
                 3. Dikosongkan → "photo": ""  → avatar otomatis
                    memakai emoji di bawah
     emoji   → ikon cadangan bila foto kosong/gagal dimuat
     color   → warna gradient avatar. Pilihan yang tersedia:
               "violet" | "cyan" | "purple" | "teal" | "green" | "pink"
     socials → tautan sosial. Hapus baris yang tidak dipakai.

   ══════════════════════════════════════════════════════════════════ */

const teamMembers = [
  {
    name: "Raka Pratama",
    role: "Team Lead & Backend",
    bio: "Mengatur arah proyek dan memastikan API tidak pernah tidur. Suka kopi hitam tanpa gula.",
    skills: ["Node.js", "PostgreSQL", "System Design"],
    photo: "foto/raka.svg", // ← isi "foto/raka.jpg" kalau sudah ada foto
    emoji: "🚀",
    color: "violet",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      email: "raka@nexus.dev",
    },
  },
  {
    name: "Salsabila Putri",
    role: "UI/UX Designer",
    bio: "Orang yang paling sering bilang 'spacing-nya kurang 2 piksel'. Obsesif soal detail.",
    skills: ["Figma", "Design System", "Prototyping"],
    photo: "foto/salsa.svg",
    emoji: "🎨",
    color: "pink",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    name: "Bagas Wirawan",
    role: "Frontend Developer",
    bio: "Menulis CSS sampai jam 3 pagi demi animasi yang halus. Percaya bahwa detail kecil itu penting.",
    skills: ["JavaScript", "CSS", "Animation"],
    photo: "foto/bagas.svg",
    emoji: "⚡",
    color: "cyan",
    socials: {
      github: "https://github.com",
      email: "bagas@nexus.dev",
    },
  },
  {
    name: "Nadia Kusuma",
    role: "Data & Analytics",
    bio: "Mengubah angka jadi cerita. Kalau ada grafik aneh di dashboard, kemungkinan besar dia yang bikin.",
    skills: ["Python", "SQL", "Data Viz"],
    photo: "foto/nadia.svg",
    emoji: "📊",
    color: "teal",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    name: "Fajar Ramadhan",
    role: "DevOps Engineer",
    bio: "Penjaga server dan pipeline deploy. Kalau build hijau, berarti dia sedang senang.",
    skills: ["Docker", "CI/CD", "Linux"],
    photo: "foto/fajar.svg",
    emoji: "🛠",
    color: "purple",
    socials: {
      github: "https://github.com",
      email: "fajar@nexus.dev",
    },
  },
  {
    name: "Intan Maharani",
    role: "Content & Docs",
    bio: "Menulis dokumentasi yang benar-benar dibaca orang. Juga yang merapikan README proyek ini.",
    skills: ["Technical Writing", "Markdown", "Git"],
    photo: "foto/intan.svg",
    emoji: "✍️",
    color: "green",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  },
];


/* ══════════════════════════════════════════════════════════════════
   02. DATA PROYEK
   ══════════════════════════════════════════════════════════════════

   Cara menambah proyek: sama seperti di atas — salin satu objek,
   ubah isinya, simpan.

   Field:
     title    → nama proyek
     desc     → penjelasan singkat (tampil di kartu)
     cat      → kategori, dipakai untuk tombol filter di atas grid
     year     → tahun pengerjaan
     stack    → teknologi yang dipakai
     emoji    → ikon besar di thumbnail
     color    → warna gradient thumbnail (sama seperti avatar)
     status   → "Selesai" | "Berjalan" | "Arsip"
     duration → lama pengerjaan, mis. "6 minggu"
     role     → siapa yang mengerjakan (nama anggota)
     problem  → masalah yang ingin diselesaikan
     solution → pendekatan yang dipakai
     features → daftar fitur utama (tampil sebagai poin di modal)
     link     → (opsional) URL demo/repositori
     ══════════════════════════════════════════════════════════════════ */

const projects = [
  {
    title: "Sistem Informasi Akademik",
    desc: "Platform untuk mengelola jadwal kuliah, KRS, dan nilai mahasiswa dengan antarmuka yang sederhana.",
    cat: "Web App",
    year: 2025,
    stack: ["Laravel", "MySQL", "Tailwind"],
    emoji: "🎓",
    color: "violet",
    status: "Selesai",
    duration: "8 minggu",
    role: "Raka Pratama, Bagas Wirawan",
    problem:
      "Prodi masih memakai spreadsheet terpisah untuk jadwal, KRS, dan nilai. Data sering bentrok dan mahasiswa harus datang ke kantor hanya untuk menanyakan status KRS.",
    solution:
      "Satu basis data terpusat dengan tiga peran pengguna (mahasiswa, dosen, admin). Mahasiswa mengajukan KRS daring, dosen menyetujui, dan nilai diinput sekali lalu otomatis muncul di transkrip.",
    features: [
      "Pengajuan KRS daring dengan validasi prasyarat mata kuliah",
      "Persetujuan berjenjang oleh dosen wali",
      "Input nilai sekali, otomatis masuk transkrip",
      "Ekspor jadwal ke kalender (.ics)",
    ],
    link: "https://github.com",
  },
  {
    title: "Dashboard Analitik Penjualan",
    desc: "Visualisasi data penjualan UMKM dengan grafik interaktif dan ekspor laporan ke PDF.",
    cat: "Data",
    year: 2025,
    stack: ["Python", "Pandas", "Chart.js"],
    emoji: "📈",
    color: "teal",
    status: "Selesai",
    duration: "5 minggu",
    role: "Nadia Kusuma",
    problem:
      "Pemilik kedai mencatat penjualan di buku tulis. Sulit mengetahui produk mana yang paling untung dan kapan jam ramai terjadi.",
    solution:
      "Pipeline Python membaca data transaksi, membersihkannya, lalu menyajikannya dalam dashboard web. Pemilik bisa melihat tren harian dan mengunduh laporan bulanan sebagai PDF.",
    features: [
      "Grafik tren penjualan harian dan bulanan",
      "Peringkat produk berdasarkan margin, bukan hanya volume",
      "Analisis jam ramai per hari",
      "Ekspor laporan PDF siap cetak",
    ],
    link: "https://github.com",
  },
  {
    title: "Aplikasi Kasir Kedai Kopi",
    desc: "Point of Sale ringan yang berjalan offline, lengkap dengan manajemen stok bahan baku.",
    cat: "Web App",
    year: 2024,
    stack: ["JavaScript", "IndexedDB", "CSS"],
    emoji: "☕",
    color: "cyan",
    status: "Selesai",
    duration: "7 minggu",
    role: "Bagas Wirawan, Raka Pratama",
    problem:
      "Kedai sering kehilangan transaksi saat internet mati. Aplikasi kasir berbasis cloud yang ada berhenti total tanpa koneksi.",
    solution:
      "Aplikasi web yang menyimpan semua transaksi di IndexedDB secara lokal. Begitu koneksi kembali, data disinkronkan ke server tanpa duplikasi.",
    features: [
      "Berjalan penuh tanpa koneksi internet",
      "Sinkronisasi otomatis saat online kembali",
      "Manajemen stok bahan baku dengan peringatan batas minimum",
      "Cetak struk ke printer thermal",
    ],
  },
  {
    title: "Portfolio Generator Otomatis",
    desc: "Alat yang mengubah file JSON sederhana menjadi website portfolio siap deploy.",
    cat: "Tools",
    year: 2025,
    stack: ["Node.js", "Handlebars"],
    emoji: "🧩",
    color: "purple",
    status: "Berjalan",
    duration: "3 minggu",
    role: "Fajar Ramadhan",
    problem:
      "Anggota tim baru harus menulis HTML dari nol hanya untuk punya halaman portfolio. Prosesnya berulang dan memakan waktu.",
    solution:
      "Satu file JSON berisi data diri, satu perintah terminal, dan website portfolio langsung jadi. Template bisa diganti tanpa menyentuh kode.",
    features: [
      "Cukup isi satu file JSON",
      "Tiga pilihan template bawaan",
      "Build statis siap unggah ke GitHub Pages",
      "Validasi otomatis bila ada field yang kosong",
    ],
    link: "https://github.com",
  },
  {
    title: "Bot Pengingat Tugas Kuliah",
    desc: "Bot yang mengirim notifikasi deadline tugas ke grup kelas secara otomatis setiap pagi.",
    cat: "Bot",
    year: 2024,
    stack: ["Python", "Telegram API"],
    emoji: "🤖",
    color: "green",
    status: "Selesai",
    duration: "2 minggu",
    role: "Intan Maharani",
    problem:
      "Deadline tugas sering terlewat karena informasi tersebar di banyak grup chat dan pengumuman lisan.",
    solution:
      "Bot membaca jadwal dari spreadsheet kelas, lalu mengirim ringkasan deadline setiap pagi ke grup Telegram. Anggota bisa menambah tugas lewat perintah chat.",
    features: [
      "Ringkasan deadline otomatis setiap pukul 07.00",
      "Tambah tugas lewat perintah chat",
      "Pengingat tambahan H-1 untuk tugas besar",
      "Rekap mingguan setiap Jumat",
    ],
  },
  {
    title: "Desain Ulang Situs Kampus",
    desc: "Studi kasus redesign antarmuka situs fakultas dengan pendekatan mobile-first.",
    cat: "Design",
    year: 2024,
    stack: ["Figma", "Design System"],
    emoji: "🎨",
    color: "pink",
    status: "Arsip",
    duration: "4 minggu",
    role: "Salsabila Putri",
    problem:
      "Situs fakultas sulit dipakai di ponsel — 78% pengunjung justru datang dari ponsel. Informasi penting terkubur di menu bertingkat.",
    solution:
      "Riset pengguna singkat, lalu redesign dengan pendekatan mobile-first. Navigasi disederhanakan dari 5 level menjadi 2 level.",
    features: [
      "Riset pengguna dengan 24 responden mahasiswa",
      "Design system dengan 32 komponen",
      "Prototipe interaktif untuk uji kegunaan",
      "Panduan aksesibilitas kontras warna WCAG AA",
    ],
  },
];


/* ══════════════════════════════════════════════════════════════════
   Peta warna gradient.
   Dipakai oleh avatar dan thumbnail agar konsisten.
   ══════════════════════════════════════════════════════════════════ */
const colorMap = {
  violet: "linear-gradient(135deg, #6d28d9, #1800ad)",
  cyan:   "linear-gradient(135deg, #22d3ee, #0e7490)",
  purple: "linear-gradient(135deg, #a855f7, #6d28d9)",
  teal:   "linear-gradient(135deg, #2dd4bf, #0f766e)",
  green:  "linear-gradient(135deg, #4ade80, #15803d)",
  pink:   "linear-gradient(135deg, #f472b6, #9d174d)",
};

/** Ambil gradient sesuai nama warna; fallback ke violet. */
function gradientFor(color) {
  return colorMap[color] || colorMap.violet;
}

/** Ambil inisial dari nama, maksimal 2 huruf. */
function initialsOf(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

/**
 * Buat HTML isi avatar.
 * Kalau member.photo diisi, tampilkan <img>. Bila gambar gagal dimuat,
 * otomatis kembali ke emoji/inisial (lihat onerror di bawah).
 */
function avatarInner(member) {
  const fallback = escapeHtml(member.emoji || initialsOf(member.name));

  if (!member.photo) return fallback;

  // Simpan fallback di data-attribute agar bisa dipulihkan saat error
  return `<img
    src="${escapeHtml(member.photo)}"
    alt="Foto ${escapeHtml(member.name)}"
    loading="lazy"
    data-fallback="${fallback}"
  />`;
}

/**
 * Cegah HTML injection: ubah karakter berbahaya menjadi entitas.
 * Penting karena nama/bio diisi manual oleh anggota tim.
 */
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}


/* ══════════════════════════════════════════════════════════════════
   03. RENDER KARTU ANGGOTA
   ══════════════════════════════════════════════════════════════════ */

const teamGrid = document.getElementById("teamGrid");

function renderTeam() {
  if (!teamGrid) return;

  teamGrid.innerHTML = teamMembers
    .map((member, index) => {
      const skills = member.skills
        .map((skill) => `<span class="tag">${escapeHtml(skill)}</span>`)
        .join("");

      return `
        <article
          class="member-card reveal"
          data-member-index="${index}"
          tabindex="0"
          role="button"
          aria-label="Lihat profil ${escapeHtml(member.name)}"
          style="transition-delay:${index * 60}ms"
        >
          <div class="avatar" style="background:${gradientFor(member.color)}">
            ${avatarInner(member)}
          </div>
          <h3 class="member-card__name">${escapeHtml(member.name)}</h3>
          <p class="member-card__role">${escapeHtml(member.role)}</p>
          <p class="member-card__bio">${escapeHtml(member.bio)}</p>
          <div class="member-card__skills">${skills}</div>
        </article>
      `;
    })
    .join("");
}


/* ══════════════════════════════════════════════════════════════════
   04. MODAL DETAIL ANGGOTA
   ══════════════════════════════════════════════════════════════════ */

const modal = document.getElementById("memberModal");
const modalAvatar = document.getElementById("modalAvatar");
const modalName = document.getElementById("modalName");
const modalRole = document.getElementById("modalRole");
const modalBio = document.getElementById("modalBio");
const modalSkills = document.getElementById("modalSkills");
const modalSocials = document.getElementById("modalSocials");

let lastFocusedElement = null;

/** Label & ikon untuk setiap jenis tautan sosial. */
const socialLabels = {
  github: "GitHub",
  linkedin: "LinkedIn",
  email: "Email",
  instagram: "Instagram",
  twitter: "Twitter",
};

/** Ubah objek socials menjadi tombol tautan. */
function socialsHtml(socials = {}) {
  return Object.entries(socials)
    .filter(([, url]) => Boolean(url))
    .map(([key, url]) => {
      const label = socialLabels[key] || key;
      // Email butuh prefix mailto:
      const href = key === "email" ? `mailto:${url}` : url;
      const external = key === "email" ? "" : 'target="_blank" rel="noopener noreferrer"';
      return `<a class="modal__social" href="${escapeHtml(href)}" ${external}>${escapeHtml(label)}</a>`;
    })
    .join("");
}

function openMemberModal(index) {
  const member = teamMembers[index];
  if (!member || !modal) return;

  // Simpan elemen yang sedang fokus agar bisa dikembalikan saat modal ditutup
  lastFocusedElement = document.activeElement;

  modalAvatar.innerHTML = avatarInner(member);
  modalAvatar.style.background = gradientFor(member.color);
  modalName.textContent = member.name;
  modalRole.textContent = member.role;
  modalBio.textContent = member.bio;
  modalSkills.innerHTML = member.skills
    .map((s) => `<span class="tag">${escapeHtml(s)}</span>`)
    .join("");
  modalSocials.innerHTML = socialsHtml(member.socials);

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // cegah scroll latar

  // Fokus ke tombol tutup agar pengguna keyboard tidak tersesat
  modal.querySelector(".modal__close")?.focus();
}

function closeMemberModal() {
  if (!modal) return;

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (lastFocusedElement) lastFocusedElement.focus();
}

/** Pasang semua listener untuk modal. */
function bindModal() {
  if (!modal) return;

  // Klik kartu → buka modal
  teamGrid?.addEventListener("click", (event) => {
    const card = event.target.closest("[data-member-index]");
    if (card) openMemberModal(Number(card.dataset.memberIndex));
  });

  // Tekan Enter / Spasi pada kartu (aksesibilitas keyboard)
  teamGrid?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest("[data-member-index]");
    if (!card) return;
    event.preventDefault();
    openMemberModal(Number(card.dataset.memberIndex));
  });

  // Tombol tutup & klik backdrop
  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeMemberModal);
  });

  // Tombol Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeMemberModal();
    }
  });
}


/* ══════════════════════════════════════════════════════════════════
   05. RENDER KARTU PROYEK + FILTER
   ══════════════════════════════════════════════════════════════════ */

const projectGrid = document.getElementById("projectGrid");
const projectFilter = document.getElementById("projectFilter");

let activeCategory = "Semua";

/** Render tombol filter berdasarkan kategori unik dari data proyek. */
function renderFilter() {
  if (!projectFilter) return;

  const categories = ["Semua", ...new Set(projects.map((p) => p.cat))];

  projectFilter.innerHTML = categories
    .map(
      (cat) => `
      <button
        class="filter__btn ${cat === activeCategory ? "is-active" : ""}"
        data-filter="${escapeHtml(cat)}"
        role="tab"
        aria-selected="${cat === activeCategory}"
      >${escapeHtml(cat)}</button>
    `
    )
    .join("");
}

/** Render kartu proyek sesuai kategori aktif. */
function renderProjects() {
  if (!projectGrid) return;

  const list =
    activeCategory === "Semua"
      ? projects
      : projects.filter((p) => p.cat === activeCategory);

  projectGrid.innerHTML = list
    .map(
      (project, index) => `
      <article
        class="project-card"
        style="animation-delay:${index * 70}ms"
        data-project-index="${projects.indexOf(project)}"
        tabindex="0"
        role="button"
        aria-label="Lihat detail proyek ${escapeHtml(project.title)}"
      >
        <div class="project-card__thumb" style="background:${gradientFor(project.color)}">
          ${escapeHtml(project.emoji)}
          <span class="project-card__status status--${statusSlug(project.status)}">${escapeHtml(project.status || "")}</span>
        </div>
        <div class="project-card__body">
          <div class="project-card__meta">
            <span class="project-card__cat">${escapeHtml(project.cat)}</span>
            <span class="project-card__year">${escapeHtml(project.year)}</span>
          </div>
          <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
          <p class="project-card__desc">${escapeHtml(project.desc)}</p>
          <div class="project-card__stack">
            ${project.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <span class="project-card__more">Lihat detail →</span>
        </div>
      </article>
    `
    )
    .join("");
}

/** Ubah status menjadi nama class CSS yang aman. */
function statusSlug(status) {
  const map = { Selesai: "done", Berjalan: "ongoing", Arsip: "archive" };
  return map[status] || "done";
}

/** Pasang listener tombol filter. */
function bindFilter() {
  if (!projectFilter) return;

  projectFilter.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-filter]");
    if (!btn) return;

    activeCategory = btn.dataset.filter;
    renderFilter();
    renderProjects();
  });
}

/**
 * Fallback foto avatar.
 * Kalau file foto tidak ditemukan (salah nama / belum di-upload), avatar
 * otomatis kembali menampilkan emoji. Dipasang lewat delegasi event agar
 * tetap bekerja untuk kartu yang di-render ulang.
 */
function bindAvatarFallback() {
  document.addEventListener(
    "error",
    (event) => {
      const img = event.target;
      if (!(img instanceof HTMLImageElement)) return;
      if (!img.closest(".avatar")) return;

      // Ganti <img> dengan teks emoji cadangan
      img.parentElement.textContent = img.dataset.fallback || "👤";
    },
    true // fase capture: event error gambar tidak bubbling
  );
}


/* ══════════════════════════════════════════════════════════════════
   05b. MODAL DETAIL PROYEK
   Menampilkan problem, solusi, fitur, dan teknologi dari data proyek.
   ══════════════════════════════════════════════════════════════════ */

const projectModal = document.getElementById("projectModal");
const pmodalThumb = document.getElementById("pmodalThumb");
const pmodalCat = document.getElementById("pmodalCat");
const pmodalStatus = document.getElementById("pmodalStatus");
const pmodalTitle = document.getElementById("pmodalTitle");
const pmodalMeta = document.getElementById("pmodalMeta");
const pmodalProblem = document.getElementById("pmodalProblem");
const pmodalSolution = document.getElementById("pmodalSolution");
const pmodalFeatures = document.getElementById("pmodalFeatures");
const pmodalStack = document.getElementById("pmodalStack");
const pmodalRole = document.getElementById("pmodalRole");
const pmodalLink = document.getElementById("pmodalLink");

let lastFocusedProject = null;

function openProjectModal(index) {
  const p = projects[index];
  if (!p || !projectModal) return;

  lastFocusedProject = document.activeElement;

  pmodalThumb.textContent = p.emoji;
  pmodalThumb.style.background = gradientFor(p.color);
  pmodalCat.textContent = p.cat;
  pmodalStatus.textContent = p.status || "";
  pmodalStatus.className = `pmodal__status status--${statusSlug(p.status)}`;
  pmodalTitle.textContent = p.title;
  pmodalMeta.textContent = `${p.year}${p.duration ? " · " + p.duration : ""}`;
  pmodalProblem.textContent = p.problem || p.desc;
  pmodalSolution.textContent = p.solution || "—";

  pmodalFeatures.innerHTML = (p.features || [])
    .map((f) => `<li>${escapeHtml(f)}</li>`)
    .join("");

  pmodalStack.innerHTML = p.stack
    .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
    .join("");

  pmodalRole.textContent = p.role || "Tim NEXUS";

  // Tombol tautan hanya tampil bila ada link
  if (p.link) {
    pmodalLink.href = p.link;
    pmodalLink.hidden = false;
  } else {
    pmodalLink.hidden = true;
  }

  projectModal.classList.add("is-open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  projectModal.querySelector(".modal__close")?.focus();
}

function closeProjectModal() {
  if (!projectModal) return;

  projectModal.classList.remove("is-open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (lastFocusedProject) lastFocusedProject.focus();
}

function bindProjectModal() {
  if (!projectModal) return;

  projectGrid?.addEventListener("click", (event) => {
    const card = event.target.closest("[data-project-index]");
    if (card) openProjectModal(Number(card.dataset.projectIndex));
  });

  projectGrid?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest("[data-project-index]");
    if (!card) return;
    event.preventDefault();
    openProjectModal(Number(card.dataset.projectIndex));
  });

  projectModal.querySelectorAll("[data-close-project-modal]").forEach((el) => {
    el.addEventListener("click", closeProjectModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && projectModal.classList.contains("is-open")) {
      closeProjectModal();
    }
  });
}


/* ══════════════════════════════════════════════════════════════════
   06. ANIMASI REVEAL SAAT SCROLL
   Elemen .reveal muncul satu per satu saat masuk layar.
   ══════════════════════════════════════════════════════════════════ */

let revealObserver = null;

function initReveal() {
  const elements = document.querySelectorAll(".reveal");

  // Jika browser tidak mendukung IntersectionObserver, tampilkan semua
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        // Ambil jeda dari atribut data-reveal-delay (opsional)
        const delay = Number(el.dataset.revealDelay || 0);
        el.style.transitionDelay = `${delay}ms`;
        el.classList.add("is-visible");

        revealObserver.unobserve(el); // cukup sekali
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  elements.forEach((el) => revealObserver.observe(el));
}

/** Elemen baru (hasil render JS) perlu didaftarkan ulang. */
function observeNewReveals() {
  if (!revealObserver) return;
  document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
    revealObserver.observe(el);
  });
}


/* ══════════════════════════════════════════════════════════════════
   07. NAVBAR
   ══════════════════════════════════════════════════════════════════ */

const navbar = document.getElementById("navbar");
const navLinks = document.getElementById("navLinks");
const burger = document.getElementById("burger");
const navItems = document.querySelectorAll(".nav-links__item");

/** Navbar diberi latar saat halaman digulir. */
function handleNavbarScroll() {
  if (!navbar) return;
  navbar.classList.toggle("is-scrolled", window.scrollY > 24);
}

/** Buka/tutup menu mobile. */
function toggleMenu(force) {
  if (!navLinks || !burger) return;

  const shouldOpen =
    typeof force === "boolean" ? force : !navLinks.classList.contains("is-open");

  navLinks.classList.toggle("is-open", shouldOpen);
  burger.classList.toggle("is-open", shouldOpen);
  burger.setAttribute("aria-expanded", String(shouldOpen));
  burger.setAttribute("aria-label", shouldOpen ? "Tutup menu" : "Buka menu");
}

function bindNavbar() {
  burger?.addEventListener("click", () => toggleMenu());

  // Klik salah satu menu → tutup drawer
  navItems.forEach((item) => {
    item.addEventListener("click", () => toggleMenu(false));
  });

  // Klik di luar menu → tutup
  document.addEventListener("click", (event) => {
    if (!navLinks?.classList.contains("is-open")) return;
    if (navLinks.contains(event.target) || burger?.contains(event.target)) return;
    // Tombol tema bukan bagian dari menu — jangan sampai menutupnya
    if (themeToggle?.contains(event.target)) return;
    toggleMenu(false);
  });

  // Tutup dengan Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") toggleMenu(false);
  });

  // Tutup drawer jika layar diperbesar ke desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) toggleMenu(false);
  });
}

/**
 * Sorot menu yang sedang aktif sesuai section yang terlihat.
 * Memakai IntersectionObserver pada setiap section.
 */
function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  if (!sections.length || !navItems.length) return;

  const map = new Map();
  navItems.forEach((item) => {
    const id = item.getAttribute("href")?.replace("#", "");
    if (id) map.set(id, item);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navItems.forEach((i) => i.classList.remove("is-active"));
        const active = map.get(entry.target.id);
        if (active) active.classList.add("is-active");
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}


/* ══════════════════════════════════════════════════════════════════
   08. EFEK PARALLAX
   Elemen dengan atribut data-parallax bergerak lebih lambat dari
   scroll, menciptakan kesan kedalaman.
   ══════════════════════════════════════════════════════════════════ */

const parallaxElements = document.querySelectorAll("[data-parallax]");
let parallaxTicking = false;

function updateParallax() {
  const scrollY = window.scrollY;

  parallaxElements.forEach((el) => {
    const speed = parseFloat(el.dataset.parallax) || 0.05;
    // Hanya bergerak saat elemen masih terlihat di layar
    const rect = el.getBoundingClientRect();
    if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;

    el.style.transform = `translate3d(0, ${scrollY * speed * -0.35}px, 0)`;
  });

  parallaxTicking = false;
}

function initParallax() {
  if (!parallaxElements.length) return;

  // Hormati preferensi reduce-motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  window.addEventListener(
    "scroll",
    () => {
      if (parallaxTicking) return;
      parallaxTicking = true;
      requestAnimationFrame(updateParallax);
    },
    { passive: true }
  );
}


/* ══════════════════════════════════════════════════════════════════
   09. EFEK TILT PADA KARTU KODE
   Kartu sedikit berputar mengikuti posisi kursor (3D).
   Hanya aktif di perangkat ber-mouse.
   ══════════════════════════════════════════════════════════════════ */

function initTilt() {
  const tiltTargets = document.querySelectorAll("[data-tilt]");
  if (!tiltTargets.length) return;

  // Jangan aktifkan di perangkat sentuh atau jika reduce-motion
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!isFinePointer || reduced) return;

  tiltTargets.forEach((card) => {
    const MAX_DEG = 7; // batas kemiringan

    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      // Posisi kursor relatif terhadap tengah kartu (-0.5 … 0.5)
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;

      card.style.animation = "none"; // hentikan animasi float sementara
      card.style.transform = `
        perspective(1200px)
        rotateY(${px * MAX_DEG}deg)
        rotateX(${-py * MAX_DEG}deg)
        translateZ(10px)
      `;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      card.style.animation = ""; // kembalikan animasi float
    });
  });
}


/* ══════════════════════════════════════════════════════════════════
   10. CAHAYA MENGIKUTI KURSOR DI KARTU ANGGOTA
   Mengisi variabel CSS --mx dan --my yang dipakai ::before.
   ══════════════════════════════════════════════════════════════════ */

function initCardGlow() {
  if (!teamGrid) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  teamGrid.addEventListener("mousemove", (event) => {
    const card = event.target.closest(".member-card");
    if (!card) return;

    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  });
}


/* ══════════════════════════════════════════════════════════════════
   11. KURSOR KUSTOM
   Titik kecil + cincin yang mengikuti kursor dengan jeda halus.
   ══════════════════════════════════════════════════════════════════ */

function initCursor() {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!dot || !ring) return;

  // Hanya untuk perangkat dengan mouse presisi
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!isFinePointer) return;

  document.body.classList.add("has-custom-cursor");

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  // Posisi kursor asli
  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    dot.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
    dot.style.opacity = "1";
    ring.style.opacity = "1";
  });

  // Cincin mengikuti dengan interpolasi (efek "lag" halus)
  function animateRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;

    ring.style.transform = `translate3d(${ringX - 17}px, ${ringY - 17}px, 0)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Perbesar cincin saat di atas elemen interaktif
  const interactive = "a, button, [data-member-index], input, textarea, .filter__btn";
  document.addEventListener("mouseover", (event) => {
    if (event.target.closest(interactive)) ring.classList.add("is-hovering");
  });
  document.addEventListener("mouseout", (event) => {
    if (event.target.closest(interactive)) ring.classList.remove("is-hovering");
  });

  // Sembunyikan saat kursor keluar jendela
  document.addEventListener("mouseleave", () => {
    dot.style.opacity = "0";
    ring.style.opacity = "0";
  });
}


/* ══════════════════════════════════════════════════════════════════
   12. PROGRESS BAR SCROLL
   ══════════════════════════════════════════════════════════════════ */

function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;

  function update() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    bar.style.width = `${Math.min(percent, 100)}%`;
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}


/* ══════════════════════════════════════════════════════════════════
   13. ANGKA STATISTIK BERJALAN
   Angka di hero menghitung naik dari 0 saat pertama terlihat.
   ══════════════════════════════════════════════════════════════════ */

function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function animate(el) {
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || "";
    // data-plain="true" → tanpa pemisah ribuan (dipakai untuk tahun)
    const plain = el.dataset.plain === "true";
    const format = (n) => (plain ? String(n) : n.toLocaleString("id-ID"));
    const duration = 1400;
    const start = performance.now();

    // Jika reduce-motion, langsung tampilkan angka akhir
    if (reduced) {
      el.textContent = format(target) + suffix;
      return;
    }

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      // Easing out-cubic agar melambat di akhir
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = format(Math.round(target * eased)) + suffix;

      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}


/* ══════════════════════════════════════════════════════════════════
   14. VALIDASI FORM KONTAK
   Form demo: tidak mengirim ke server. Hanya validasi di sisi klien.
   ══════════════════════════════════════════════════════════════════ */

function initContactForm() {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  const submitBtn = document.getElementById("submitBtn");
  if (!form) return;

  /** Tampilkan atau hapus pesan error untuk satu field. */
  function setError(name, message) {
    const field = form.querySelector(`[name="${name}"]`)?.closest(".field");
    const errorEl = form.querySelector(`[data-error-for="${name}"]`);
    if (!field || !errorEl) return;

    field.classList.toggle("has-error", Boolean(message));
    errorEl.textContent = message || "";
  }

  /** Hapus error saat pengguna mulai mengetik lagi. */
  form.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("input", () => setError(input.name, ""));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nama = form.nama.value.trim();
    const email = form.email.value.trim();
    const pesan = form.pesan.value.trim();

    let valid = true;

    // Nama minimal 2 karakter
    if (nama.length < 2) {
      setError("nama", "Nama minimal 2 karakter.");
      valid = false;
    }

    // Email harus mengandung @ dan titik
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      setError("email", "Format email belum benar.");
      valid = false;
    }

    // Pesan minimal 10 karakter
    if (pesan.length < 10) {
      setError("pesan", "Pesan minimal 10 karakter.");
      valid = false;
    }

    if (!valid) return;

    // Simulasi pengiriman
    submitBtn.disabled = true;
    submitBtn.textContent = "Mengirim...";

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Kirim Pesan";
      form.reset();

      if (note) {
        note.textContent = `Terima kasih, ${nama}! Pesanmu sudah kami terima. ✨`;
        // Pakai token agar warnanya ikut tema (terang/gelap)
        note.style.color = "var(--ok-text)";

        // Hilangkan pesan setelah 5 detik
        setTimeout(() => {
          note.textContent = "";
        }, 5000);
      }
    }, 900);
  });
}


/* ══════════════════════════════════════════════════════════════════
   16. TEMA TERANG / GELAP
   ══════════════════════════════════════════════════════════════════

   Cara kerja:
   • Tema disimpan di atribut <html data-theme="dark|light">.
   • Seluruh warna di style.css membaca token, jadi mengganti atribut
     itu langsung mengubah tampilan tanpa reload.
   • Pilihan pengguna disimpan di localStorage agar tetap sama saat
     halaman dibuka lagi.
   • Bila pengguna belum pernah memilih, dipakai preferensi sistem
     (prefers-color-scheme).
   ══════════════════════════════════════════════════════════════════ */

const THEME_KEY = "nexus-theme";
const themeToggle = document.getElementById("themeToggle");

/** Ambil tema yang seharusnya dipakai saat halaman pertama dibuka. */
function getPreferredTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") return saved;

  // Belum pernah memilih → ikuti pengaturan sistem operasi
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

/** Terapkan tema ke <html> dan perbarui label tombol. */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  // Beri tahu pembaca layar & tooltip
  if (themeToggle) {
    const isLight = theme === "light";
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Ganti ke tema gelap" : "Ganti ke tema terang"
    );
    themeToggle.setAttribute("title", isLight ? "Tema terang aktif" : "Tema gelap aktif");
    themeToggle.setAttribute("aria-pressed", String(isLight));
  }
}

/** Simpan pilihan lalu terapkan. */
function setTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);

  // Pasang transisi warna sebentar agar pergantian terasa halus
  document.body.classList.add("is-theme-switching");
  applyTheme(theme);

  window.setTimeout(() => {
    document.body.classList.remove("is-theme-switching");
  }, 400);
}

function initTheme() {
  // Terapkan tema tersimpan (atau preferensi sistem)
  applyTheme(getPreferredTheme());

  // Tombol toggle
  themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "light" ? "dark" : "light");
  });

  // Ikuti perubahan tema sistem — hanya jika pengguna belum memilih sendiri
  window
    .matchMedia("(prefers-color-scheme: light)")
    .addEventListener("change", (event) => {
      if (localStorage.getItem(THEME_KEY)) return; // sudah ada pilihan manual
      applyTheme(event.matches ? "light" : "dark");
    });
}


/* ══════════════════════════════════════════════════════════════════
   15. INISIALISASI
   Semua fungsi dijalankan setelah DOM siap.
   ══════════════════════════════════════════════════════════════════ */

function init() {
  // Tema lebih dulu, agar tidak ada kedipan warna saat halaman dimuat
  initTheme();

  // Tahun otomatis di footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Render konten dinamis
  renderTeam();
  renderFilter();
  renderProjects();

  // Pasang interaksi
  bindModal();
  bindProjectModal();
  bindFilter();
  bindNavbar();
  bindAvatarFallback();

  // Animasi & efek
  initReveal();
  observeNewReveals();
  initActiveNav();
  initParallax();
  initTilt();
  initCardGlow();
  initCursor();
  initScrollProgress();
  initCounters();
  initContactForm();

  // Navbar state saat halaman pertama kali dimuat
  handleNavbarScroll();
}

// Jalankan setelah DOM selesai diparse
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

// Update state navbar setiap kali scroll
window.addEventListener("scroll", handleNavbarScroll, { passive: true });
