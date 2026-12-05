/* ==========================================================================
   Satrio Aji Wibowo — Skrip Interaktif Portofolio
   Vanilla JavaScript (Tanpa dependensi eksternal)
   ========================================================================== */

(() => {
  "use strict";

  const PROJECTS = [
    {
      id: "smart-watch-health",
      number: "01",
      title: "Smart Watch Health Monitoring",
      category: "IoT Development | ESP32 | Health Monitoring",
      shortDescription:
        "Prototipe perangkat wearable berbasis Internet of Things (IoT) yang mengintegrasikan sensor detak jantung, SpO2, dan suhu tubuh dengan mikrokontroler ESP32.",
      images: [
        {
          src: "assets/image/smart-watch-health.jpeg",
          alt: "Tampilan dashboard Smart Watch Health Monitoring yang menampilkan data SpO2 dan detak jantung",
          caption: "Antarmuka web pemantauan untuk menampilkan data pembacaan sensor dari prototipe IoT."
        }
      ],
      overview: [
        "Smart Watch Health Monitoring merupakan proyek pengembangan prototipe perangkat wearable berbasis Internet of Things (IoT) yang dirancang untuk memantau beberapa parameter tubuh secara digital. Sistem ini berfokus pada pemantauan detak jantung, kadar oksigen dalam darah (SpO2), dan suhu tubuh."
      ],
      objective:
        "Mengembangkan perangkat pemantauan kesehatan sederhana yang dapat membantu pengguna mengetahui informasi parameter tubuh melalui sistem elektronik yang terintegrasi.",
      techLabel: "Perangkat & Teknologi",
      technologies: [
        "ESP32",
        "Sensor Detak Jantung",
        "Sensor SpO2",
        "Sensor Suhu Tubuh",
        "Internet of Things (IoT)"
      ],
      scopeGroups: [
        {
          heading: null,
          items: [
            "Merancang dan merakit perangkat prototipe.",
            "Mengintegrasikan sensor dengan mikrokontroler ESP32.",
            "Mengimplementasikan pembacaan data dari setiap sensor.",
            "Memastikan sensor dapat membaca parameter tubuh sesuai fungsinya."
          ]
        }
      ],
      outcome:
        "Berhasil mengembangkan prototipe smartwatch berbasis Internet of Things (IoT) yang dapat membaca dan menampilkan data detak jantung, kadar oksigen dalam darah (SpO2), serta suhu tubuh melalui integrasi beberapa sensor dengan mikrokontroler ESP32.",
      note:
        "Catatan: Perangkat ini merupakan prototipe pemantauan parameter tubuh, bukan perangkat diagnosis medis."
    },
    {
      id: "puskesmas-network",
      number: "02",
      title: "Network Design at Puskesmas Gringsing II",
      category: "Network Engineering | Network Design | Network Configuration",
      shortDescription:
        "Perancangan infrastruktur jaringan kabel dan nirkabel di Puskesmas Gringsing II untuk mendukung 29 perangkat tetap dan 109 pengguna per hari dengan bandwidth 100 Mbps.",
      images: [
        {
          src: "assets/image/puskesmas-network.jpg",
          alt: "Diagram desain topologi jaringan komputer di Puskesmas Gringsing II",
          caption: "Rancangan topologi dan distribusi perangkat jaringan di lingkungan Puskesmas Gringsing II."
        }
      ],
      overview: [
        "Proyek perancangan jaringan komputer di Puskesmas Gringsing II bertujuan untuk merancang infrastruktur jaringan yang dapat mendukung kebutuhan konektivitas internet serta aktivitas operasional fasilitas kesehatan.",
        "Perancangan dilakukan dengan mempertimbangkan jumlah perangkat, kebutuhan pengguna, serta distribusi koneksi melalui jaringan kabel maupun nirkabel."
      ],
      objective:
        "Merancang infrastruktur jaringan yang mampu mendukung kebutuhan konektivitas dan distribusi akses internet secara efektif di lingkungan Puskesmas Gringsing II.",
      techLabel: "Spesifikasi Jaringan",
      technologies: [
        "1 ISP Modem",
        "3 Access Points",
        "29 Perangkat Tetap",
        "109 Pengguna / Hari",
        "Bandwidth Internet 100 Mbps"
      ],
      scopeGroups: [
        {
          heading: null,
          items: [
            "Mengidentifikasi kebutuhan jaringan berdasarkan jumlah perangkat dan pengguna.",
            "Merancang topologi dan distribusi jaringan.",
            "Menentukan kebutuhan perangkat jaringan.",
            "Melakukan Network Configuration pada perangkat jaringan.",
            "Mengimplementasikan rancangan sesuai kebutuhan konektivitas."
          ]
        }
      ],
      outcome:
        "Menghasilkan implementasi rancangan infrastruktur jaringan komputer di Puskesmas Gringsing II melalui proses perancangan topologi, pemilihan perangkat, serta Network Configuration untuk mendukung kebutuhan konektivitas di lingkungan Puskesmas.",
      note: null
    },
    {
      id: "microstrip-antenna",
      number: "03",
      title: "Microstrip Patch Antenna Design",
      category: "Telecommunication Engineering | Antenna Design | CST Studio Suite",
      shortDescription:
        "Perancangan dan pemodelan elektromagnetik Microstrip Patch Antenna yang tipis, ringan, dan mudah diintegrasikan menggunakan CST Studio Suite.",
      images: [
        {
          src: "assets/image/microstrip-antenna.jpg",
          alt: "Model geometri dan parameter Microstrip Patch Antenna pada CST Studio Suite",
          caption: "Geometri Microstrip Patch Antenna dan tabel parameter desain pada CST Studio Suite."
        }
      ],
      overview: [
        "Proyek ini berfokus pada perancangan Microstrip Patch Antenna menggunakan CST Studio Suite. Antena mikrostrip merupakan salah satu jenis antena yang banyak digunakan dalam sistem Wireless Communication karena memiliki bentuk yang relatif tipis, ringan, dan mudah diintegrasikan dengan perangkat elektronik."
      ],
      objective:
        "Mempelajari dan menerapkan proses perancangan Microstrip Patch Antenna menggunakan simulasi elektromagnetik untuk memahami karakteristik dan performa antena.",
      techLabel: "Perangkat & Teknologi",
      technologies: [
        "CST Studio Suite",
        "Simulasi Elektromagnetik",
        "Microstrip Patch Antenna"
      ],
      scopeGroups: [
        {
          heading: null,
          items: [
            "Melakukan perancangan model Microstrip Patch Antenna.",
            "Menentukan struktur dan parameter desain antena.",
            "Melakukan simulasi menggunakan CST Studio Suite.",
            "Mengamati karakteristik antena berdasarkan hasil simulasi."
          ]
        }
      ],
      outcome:
        "Menghasilkan desain dan model simulasi Microstrip Patch Antenna menggunakan CST Studio Suite sebagai bagian dari penerapan konsep antena dan propagasi gelombang elektromagnetik.",
      note:
        "Catatan: Data numerik hasil simulasi seperti return loss, VSWR, gain, dan bandwidth belum tersedia sehingga tidak ditampilkan."
    },
    {
      id: "ftth-network",
      number: "04",
      title: "FTTH Network Design & Simulation",
      category: "Optical Communication | FTTH | OptiSystem",
      shortDescription:
        "Pemodelan dan simulasi arsitektur jaringan akses Fiber to the Home (FTTH) menggunakan perangkat lunak OptiSystem.",
      images: [
        {
          src: "assets/image/ftth-network.jpg",
          alt: "Skema perancangan jaringan optik FTTH dari OLT ke ONT pada OptiSystem",
          caption: "Pemodelan jaringan akses FTTH end-to-end pada OptiSystem (OLT, ODF, ODC, ODP, OTP, Rosset, hingga ONT)."
        }
      ],
      overview: [
        "Proyek FTTH Network Design & Simulation merupakan kegiatan perancangan dan simulasi jaringan Fiber to the Home (FTTH), yaitu teknologi jaringan akses yang menggunakan serat optik untuk mendistribusikan layanan komunikasi hingga ke pelanggan.",
        "Proyek ini menggunakan OptiSystem untuk memodelkan dan menyimulasikan sistem komunikasi optik serta memahami alur distribusi sinyal pada jaringan FTTH."
      ],
      objective:
        "Merancang dan menyimulasikan jaringan Fiber to the Home (FTTH) guna memahami implementasi teknologi serat optik dalam sistem jaringan akses pelanggan.",
      techLabel: "Perangkat & Teknologi",
      technologies: [
        "OptiSystem",
        "Komunikasi Serat Optik",
        "Arsitektur Jaringan FTTH"
      ],
      scopeGroups: [
        {
          heading: null,
          items: [
            "Mempelajari arsitektur dan komponen jaringan Fiber to the Home (FTTH).",
            "Merancang model jaringan komunikasi serat optik.",
            "Mengimplementasikan rancangan ke dalam software OptiSystem.",
            "Melakukan simulasi untuk mengamati kinerja sistem komunikasi optik."
          ]
        }
      ],
      outcome:
        "Menghasilkan rancangan dan simulasi jaringan Fiber to the Home (FTTH) menggunakan OptiSystem sebagai penerapan konsep komunikasi serat optik dan teknologi jaringan akses.",
      note:
        "Catatan: Data numerik hasil simulasi seperti BER, Q-factor, dan received power sudah tidak tersedia sehingga tidak ditampilkan."
    },
    {
      id: "cellular-network-planning",
      number: "05",
      title: "Cellular Network Planning & Optimization",
      category: "Wireless Communication | 4G LTE | Cellular Network",
      shortDescription:
        "Perencanaan jaringan BTS 4G menggunakan Atoll yang dipadukan dengan simulasi pengujian Handover antar-cell menggunakan TEMS Investigation.",
      images: [
        {
          src: "assets/image/atoll-bts-planning.jpg",
          alt: "Pemodelan perencanaan site dan sektor BTS 4G LTE menggunakan Atoll",
          caption: "Perencanaan site dan cakupan BTS 4G LTE menggunakan Atoll."
        },
        {
          src: "assets/image/tems-handover.jpg",
          alt: "Tampilan simulasi Handover dan log event jaringan pada TEMS Investigation",
          caption: "Simulasi pengujian Handover dan pemantauan event perpindahan cell pada TEMS Investigation."
        }
      ],
      overview: [
        "Cellular Network Planning & Optimization merupakan proyek yang berfokus pada perencanaan dan pengujian jaringan seluler untuk memahami proses perencanaan infrastruktur serta evaluasi performa jaringan komunikasi bergerak.",
        "Proyek ini mencakup dua kegiatan utama, yaitu perencanaan BTS 4G menggunakan Atoll dan simulasi pengujian Handover menggunakan TEMS Investigation."
      ],
      objective:
        "Memahami proses perencanaan jaringan seluler serta melakukan simulasi perpindahan koneksi antar-cell (Handover) dalam sistem komunikasi seluler.",
      techLabel: "Perangkat & Teknologi",
      technologies: [
        "Atoll — Perencanaan Jaringan Seluler 4G",
        "TEMS Investigation — Simulasi Handover",
        "Teknologi LTE / 4G"
      ],
      scopeGroups: [
        {
          heading: "Perencanaan BTS 4G menggunakan Atoll",
          items: [
            "Melakukan perencanaan jaringan BTS 4G menggunakan Atoll.",
            "Mempelajari konfigurasi dan parameter perencanaan jaringan seluler.",
            "Mengamati perencanaan cakupan jaringan berdasarkan hasil pemodelan."
          ]
        },
        {
          heading: "Simulasi Handover menggunakan TEMS Investigation",
          items: [
            "Melakukan simulasi pengujian Handover.",
            "Mengamati proses perpindahan koneksi antar-cell.",
            "Menggunakan TEMS Investigation untuk mendukung kegiatan simulasi jaringan."
          ]
        }
      ],
      outcome:
        "Memperoleh pengalaman dalam perencanaan jaringan BTS 4G menggunakan Atoll serta simulasi pengujian Handover menggunakan TEMS Investigation untuk memahami proses perpindahan koneksi antar-cell dalam jaringan komunikasi seluler.",
      note:
        "Catatan: Pengujian Handover dilakukan melalui simulasi perangkat lunak, bukan pengujian langsung menggunakan perangkat di lapangan."
    }
  ];

  const CERTIFICATES = [
    {
      id: "ccna-itn",
      title: "CCNA: Introduction to Networks",
      issuer: "Cisco Networking Academy — Politeknik Negeri Semarang",
      date: "14 Oktober 2025",
      src: "assets/certificates/satrio-network.png",
      alt: "Sertifikat CCNA: Introduction to Networks atas nama Satrio Aji Wibowo"
    },
    {
      id: "warna-2025",
      title: "Wakil Ketua Pelaksana — WaRNA 2025",
      issuer: "Politeknik Negeri Semarang (SK No. 0383A/PL4.6.2/SK/2025)",
      date: "12–13 Agustus 2025",
      src: "assets/certificates/satrio-warna.png",
      alt: "Sertifikat Wakil Ketua Pelaksana WaRNA KBM POLINES 2025 atas nama Satrio Aji Wibowo"
    },
    {
      id: "ccna-srwe",
      title: "CCNA: Switching, Routing, and Wireless Essentials",
      issuer: "Cisco Networking Academy — Politeknik Negeri Semarang",
      date: "26 Juni 2025",
      src: "assets/certificates/satrio-switching.png",
      alt: "Sertifikat CCNA: Switching, Routing, and Wireless Essentials atas nama Satrio Aji Wibowo"
    },
    {
      id: "abdimas-2025",
      title: "Sie Humas — Abdi Masyarakat",
      issuer: "UKM New PLBS FM — Politeknik Negeri Semarang",
      date: "22 Maret 2025",
      src: "assets/certificates/satrio-abdimas.png",
      alt: "Sertifikat Sie Humas pada acara Abdi Masyarakat 2025 atas nama Satrio Aji Wibowo"
    },
    {
      id: "linux-unhatched",
      title: "Linux Unhatched",
      issuer: "Cisco Networking Academy — Politeknik Negeri Semarang",
      date: "16 Desember 2024",
      src: "assets/certificates/satrio-linux.png",
      alt: "Sertifikat Linux Unhatched atas nama Satrio Aji Wibowo"
    },
    {
      id: "hrd-plbs",
      title: "Crew Personalia dan Rumah Tangga (Predikat Sangat Aktif)",
      issuer: "UKM New PLBS FM — Politeknik Negeri Semarang (Periode 2024/2025)",
      date: "7 Juni 2024",
      src: "assets/certificates/satrio-hrd.jpg",
      alt: "Sertifikat Crew Personalia dan Rumah Tangga UKM New PLBS FM atas nama Satrio Aji Wibowo"
    }
  ];

  // Pembantu pembuatan elemen DOM secara aman
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  // Render Proyek Unggulan
  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    grid.replaceChildren();

    PROJECTS.forEach((project) => {
      const card = createEl("article", "card project-card reveal");

      const thumbWrap = createEl(
        "div",
        project.images.length > 1 ? "project-thumb-wrap dual-thumb" : "project-thumb-wrap"
      );

      project.images.forEach((imgData) => {
        const img = document.createElement("img");
        img.src = imgData.src;
        img.alt = imgData.alt;
        img.className = "project-thumb";
        img.loading = "lazy";
        thumbWrap.appendChild(img);
      });

      const badge = createEl("span", "project-number", `Proyek ${project.number}`);
      thumbWrap.appendChild(badge);

      const body = createEl("div", "project-body");
      const category = createEl("p", "project-category", project.category);
      const title = createEl("h3", "project-title", project.title);
      const desc = createEl("p", "project-short-desc", project.shortDescription);

      const toolsList = createEl("div", "project-tools");
      project.technologies.slice(0, 4).forEach((tech) => {
        toolsList.appendChild(createEl("span", null, tech));
      });

      const btn = createEl("button", "project-detail-btn", "Lihat Detail");
      btn.type = "button";
      btn.setAttribute("data-project-id", project.id);
      btn.addEventListener("click", () => openProjectModal(project.id, btn));

      body.append(category, title, desc, toolsList, btn);
      card.append(thumbWrap, body);
      grid.appendChild(card);
    });
  }

  // Render Galeri Sertifikat
  function renderCertificates() {
    const grid = document.getElementById("certificates-grid");
    if (!grid) return;
    grid.replaceChildren();

    CERTIFICATES.forEach((cert, index) => {
      const card = createEl("article", "card certificate-card reveal");
      const trigger = createEl("button", "certificate-trigger");
      trigger.type = "button";
      trigger.setAttribute("aria-label", `Lihat sertifikat: ${cert.title}`);

      const preview = createEl("div", "certificate-preview");
      const img = document.createElement("img");
      img.src = cert.src;
      img.alt = cert.alt;
      img.loading = "lazy";

      const zoomHint = createEl("span", "certificate-zoom-hint", "Klik untuk perbesar");
      preview.append(img, zoomHint);

      const info = createEl("div", "certificate-info");
      const dateEl = createEl("span", "certificate-date", cert.date);
      const titleEl = createEl("h3", null, cert.title);
      const issuerEl = createEl("p", "certificate-issuer", cert.issuer);

      info.append(dateEl, titleEl, issuerEl);
      trigger.append(preview, info);
      trigger.addEventListener("click", () => openLightbox(index, trigger));

      card.appendChild(trigger);
      grid.appendChild(card);
    });
  }

  // Modal Detail Proyek
  const projectModal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-project-title");
  const modalCategory = document.getElementById("modal-project-category");
  const modalBody = document.getElementById("modal-project-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  let lastFocusedElement = null;

  function openProjectModal(projectId, triggerEl) {
    const project = PROJECTS.find((item) => item.id === projectId);
    if (!project || !projectModal) return;

    lastFocusedElement = triggerEl || document.activeElement;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalBody.replaceChildren();

    // Dokumentasi proyek
    const gallery = createEl(
      "div",
      project.images.length > 1 ? "modal-gallery dual" : "modal-gallery"
    );
    project.images.forEach((imgData) => {
      const figure = createEl("figure", "modal-figure");
      const img = document.createElement("img");
      img.src = imgData.src;
      img.alt = imgData.alt;
      const caption = createEl("figcaption", null, imgData.caption);
      figure.append(img, caption);
      gallery.appendChild(figure);
    });
    modalBody.appendChild(gallery);

    // Gambaran Proyek
    const overviewSec = createEl("section", "modal-section");
    overviewSec.appendChild(createEl("h4", null, "Gambaran Proyek"));
    project.overview.forEach((paragraph) => {
      overviewSec.appendChild(createEl("p", null, paragraph));
    });
    modalBody.appendChild(overviewSec);

    // Tujuan Proyek
    const objectiveSec = createEl("section", "modal-section");
    objectiveSec.appendChild(createEl("h4", null, "Tujuan Proyek"));
    objectiveSec.appendChild(createEl("p", null, project.objective));
    modalBody.appendChild(objectiveSec);

    // Perangkat & Teknologi / Spesifikasi Jaringan
    const techSec = createEl("section", "modal-section");
    techSec.appendChild(createEl("h4", null, project.techLabel));
    const techList = createEl("ul", "tag-list");
    project.technologies.forEach((item) => {
      techList.appendChild(createEl("li", null, item));
    });
    techSec.appendChild(techList);
    modalBody.appendChild(techSec);

    // Lingkup Pekerjaan
    const scopeSec = createEl("section", "modal-section");
    scopeSec.appendChild(createEl("h4", null, "Lingkup Pekerjaan"));
    project.scopeGroups.forEach((group) => {
      if (group.heading) {
        const sub = createEl("div", "modal-subblock");
        sub.appendChild(createEl("h5", null, group.heading));
        const list = createEl("ul", "bullet-list");
        group.items.forEach((item) => list.appendChild(createEl("li", null, item)));
        sub.appendChild(list);
        scopeSec.appendChild(sub);
      } else {
        const list = createEl("ul", "bullet-list");
        group.items.forEach((item) => list.appendChild(createEl("li", null, item)));
        scopeSec.appendChild(list);
      }
    });
    modalBody.appendChild(scopeSec);

    // Hasil Proyek
    const outcomeSec = createEl("section", "modal-section");
    outcomeSec.appendChild(createEl("h4", null, "Hasil Proyek"));
    outcomeSec.appendChild(createEl("p", null, project.outcome));
    modalBody.appendChild(outcomeSec);

    // Catatan faktual jika ada
    if (project.note) {
      modalBody.appendChild(createEl("p", "modal-note", project.note));
    }

    projectModal.hidden = false;
    document.body.classList.add("modal-open");
    modalBody.scrollTop = 0;
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  // Lightbox Sertifikat
  const lightbox = document.getElementById("certificate-lightbox");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxIssuer = document.getElementById("lightbox-issuer");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCloseBtn = document.getElementById("lightbox-close-btn");
  const lightboxPrevBtn = document.getElementById("lightbox-prev-btn");
  const lightboxNextBtn = document.getElementById("lightbox-next-btn");
  let currentCertIndex = 0;

  function updateLightboxContent() {
    const cert = CERTIFICATES[currentCertIndex];
    if (!cert) return;
    lightboxCounter.textContent = `${currentCertIndex + 1} / ${CERTIFICATES.length}`;
    lightboxTitle.textContent = cert.title;
    lightboxIssuer.textContent = `${cert.issuer} • ${cert.date}`;
    lightboxImage.src = cert.src;
    lightboxImage.alt = cert.alt;
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox) return;
    lastFocusedElement = triggerEl || document.activeElement;
    currentCertIndex = (index + CERTIFICATES.length) % CERTIFICATES.length;
    updateLightboxContent();
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function showAdjacentCert(step) {
    currentCertIndex = (currentCertIndex + step + CERTIFICATES.length) % CERTIFICATES.length;
    updateLightboxContent();
  }

  // Navigasi, Indikator Section Aktif, Menu Mobile, Back-to-Top
  function initNavigation() {
    const header = document.getElementById("site-header");
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const backToTop = document.getElementById("back-to-top");
    const sections = Array.from(document.querySelectorAll("main > section[id]"));

    function closeMobileMenu() {
      if (!navToggle || !navMenu) return;
      navToggle.setAttribute("aria-expanded", "false");
      navMenu.classList.remove("open");
    }

    if (navToggle && navMenu) {
      navToggle.addEventListener("click", () => {
        const expanded = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!expanded));
        navMenu.classList.toggle("open", !expanded);
      });
    }

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        closeMobileMenu();
      });
    });

    function onScroll() {
      const y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 16);
      if (backToTop) backToTop.classList.toggle("visible", y > 480);

      const offset = y + 140;
      let currentId = sections[0] ? sections[0].id : "home";
      for (const sec of sections) {
        if (offset >= sec.offsetTop) {
          currentId = sec.id;
        }
      }
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 20) {
        currentId = sections[sections.length - 1].id;
      }

      navLinks.forEach((link) => {
        const target = link.getAttribute("href");
        link.classList.toggle("active", target === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });
  }

  // Animasi Scroll Reveal
  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  // Formulir Kontak (Frontend-Only mailto Composer)
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const subject = form.elements.subject.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !email || !subject || !message) {
        feedback.textContent = "Harap lengkapi seluruh kolom sebelum mengirim pesan.";
        feedback.classList.add("error");
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        feedback.textContent = "Harap masukkan alamat email yang valid.";
        feedback.classList.add("error");
        return;
      }

      feedback.classList.remove("error");
      const bodyLines = [
        `Nama: ${name}`,
        `Email: ${email}`,
        "",
        message
      ].join("\n");

      const mailtoUrl =
        `mailto:wibowoaji111@gmail.com` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(bodyLines)}`;

      feedback.textContent =
        "Membuka aplikasi email bawaan yang ditujukan ke wibowoaji111@gmail.com...";
      window.location.href = mailtoUrl;
    });
  }

  // Listener Modal & Lightbox
  function initOverlays() {
    if (modalCloseBtn && projectModal) {
      modalCloseBtn.addEventListener("click", closeProjectModal);
      projectModal.addEventListener("click", (event) => {
        if (event.target === projectModal) closeProjectModal();
      });
    }

    if (lightboxCloseBtn && lightbox) {
      lightboxCloseBtn.addEventListener("click", closeLightbox);
      lightboxPrevBtn.addEventListener("click", () => showAdjacentCert(-1));
      lightboxNextBtn.addEventListener("click", () => showAdjacentCert(1));
      lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (projectModal && !projectModal.hidden && event.key === "Escape") {
        closeProjectModal();
      }
      if (lightbox && !lightbox.hidden) {
        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") showAdjacentCert(-1);
        if (event.key === "ArrowRight") showAdjacentCert(1);
      }
    });
  }

  // Inisialisasi Aplikasi
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    renderProjects();
    renderCertificates();
    initNavigation();
    initScrollReveal();
    initOverlays();
    initContactForm();
  });
})();
