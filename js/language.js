(function () {
  const commonProjectImages = {
    profile: "assets/projects/project-profile.svg",
    tasks: "assets/projects/project-tasks.svg",
    schedule: "assets/projects/project-schedule.svg",
    books: "assets/projects/project-books.svg",
    library: "assets/projects/project-library.svg",
    calculator: "assets/projects/project-calculator.svg"
  };

  window.portfolioTranslations = {
    id: {
      meta: {
        title: "Raihan Baddillah - Portfolio",
        description: "Portfolio pribadi Raihan Baddillah, mahasiswa semester 2 yang sedang mempelajari web development, UI/UX, dan teknologi informasi."
      },
      accessibility: {
        skip: "Lewati ke konten utama"
      },
      controls: {
        languageLabel: "Ganti bahasa",
        themeToLight: "Aktifkan light mode",
        themeToDark: "Aktifkan dark mode",
        closeModal: "Tutup modal",
        copied: "Teks berhasil disalin.",
        copyUnavailable: "Browser tidak mengizinkan salin otomatis.",
        comingSoon: "Tautan akan ditambahkan setelah tersedia.",
        backToTop: "Kembali ke atas"
      },
      nav: {
        home: "Home",
        about: "About",
        education: "Education",
        skills: "Skills",
        projects: "Projects",
        journey: "Learning Journey",
        experience: "Experience",
        certificates: "Certificates",
        blog: "Blog",
        contact: "Contact"
      },
      home: {
        eyebrow: "Portfolio Pribadi",
        titlePrefix: "Halo, saya",
        subtitle: "Mahasiswa dan Pengembang Web Pemula",
        description: "Saya merupakan mahasiswa semester 3 yang sedang mempelajari pengembangan website, desain antarmuka, dan teknologi informasi. Saat ini saya membangun kemampuan melalui proyek kecil, latihan, dan eksplorasi teknologi baru.",
        projectsButton: "Lihat Proyek",
        contactButton: "Hubungi Saya",
        avatarAlt: "Ilustrasi avatar futuristik Raihan Baddillah"
      },
      about: {
        eyebrow: "Profil Singkat",
        titleAccent: "Tentang",
        titleRest: "Saya",
        description: "Saya adalah mahasiswa semester 3 yang memiliki ketertarikan pada pengembangan website, desain antarmuka, dan teknologi digital. Saya senang mempelajari hal baru dan mencoba menerapkannya melalui proyek sederhana. Portofolio ini dibuat untuk mencatat proses belajar, proyek, serta perkembangan kemampuan saya selama menjalani perkuliahan.",
        facts: [
          ["Status", "Mahasiswa Semester 3"],
          ["Fokus", "Web Development dan UI/UX"],
          ["Lokasi", "Indonesia"],
          ["Minat", "Teknologi dan Desain Digital"],
          ["Tujuan", "Menciptakan solusi digital bermanfaat"]
        ],
        details: [
          ["Latar Belakang", "Sedang membangun dasar pengembangan web melalui perkuliahan, latihan mandiri, dan proyek kecil yang mudah dikembangkan."],
          ["Alasan Memilih Teknologi", "Teknologi memberi ruang untuk memecahkan masalah nyata, menyusun ide, dan membuat karya yang bisa digunakan orang lain."],
          ["Bidang Diminati", "Front-end development, desain antarmuka, pengalaman pengguna, basis data dasar, dan dokumentasi proyek."],
          ["Tujuan Karier", "Menjadi pengembang yang mampu membuat produk digital yang rapi, mudah digunakan, dan bermanfaat."],
          ["Aktivitas Saat Ini", "Mempelajari HTML, CSS, JavaScript, GitHub, Figma, serta cara menyusun portofolio belajar yang jujur."],
          ["Cara Belajar", "Mencatat proses, memperbaiki kesalahan, membaca dokumentasi dasar, dan membangun proyek sederhana secara bertahap."]
        ]
      },
      education: {
        eyebrow: "Akademik",
        titleAccent: "Pendidikan",
        description: "Riwayat pendidikan dibuat jujur dan mudah diperbarui saat data kampus sudah siap ditampilkan.",
        degree: "S1 Sistem Informasi",
        university: "Universitas Labuhan Batu",
        period: "2026-2027 Sekarang - Semester 3",
        coursesTitle: "Mata kuliah relevan",
        courses: ["Dasar Pemrograman", "Pengantar Teknologi Informasi", "Algoritma dan Logika", "Basis Data", "Desain Web"]
      },
      skills: {
        eyebrow: "Kemampuan",
        titleAccent: "Skill",
        titleRest: "yang Dipelajari",
        description: "Bagian ini menampilkan kemampuan yang sedang dipelajari. Indikator bar menunjukkan tahap pembelajaran, bukan penilaian profesional.",
        toolsTitle: "Tools yang Digunakan",
        levelTooltip: "Indikator ini menggambarkan tahap pembelajaran, bukan persentase kemampuan profesional.",
        levels: {
          basic: "Dasar",
          learning: "Sedang Dipelajari",
          understanding: "Cukup Memahami",
          familiar: "Terbiasa Digunakan"
        },
        items: [
          { name: "HTML", level: "understanding", value: 72 },
          { name: "CSS", level: "learning", value: 58 },
          { name: "JavaScript", level: "learning", value: 52 },
          { name: "UI/UX Design", level: "basic", value: 38 },
          { name: "Git dan GitHub", level: "basic", value: 36 }
        ],
        tools: ["Visual Studio Code", "Figma", "Canva", "Microsoft Office", "GitHub"]
      },
      projects: {
        eyebrow: "Karya Latihan",
        titleAccent: "Proyek",
        titleRest: "Saya",
        description: "Kumpulan proyek awal yang dibuat untuk latihan, dokumentasi belajar, dan eksplorasi teknologi web.",
        filters: {
          all: "Semua",
          website: "Website",
          javascript: "JavaScript",
          uiux: "UI/UX",
          program: "Program Sederhana"
        },
        labels: {
          purpose: "Tujuan proyek",
          tech: "Teknologi",
          challenge: "Kendala",
          learned: "Hal yang dipelajari",
          liveDemo: "Live Demo",
          github: "GitHub",
          details: "Detail",
          comingSoon: "Segera Hadir",
          noProjects: "Belum ada proyek pada kategori ini."
        },
        items: [
          {
            id: "profile",
            title: "Website Profil Pribadi",
            categories: ["website"],
            image: commonProjectImages.profile,
            description: "Website sederhana untuk memperkenalkan diri, pendidikan, keterampilan, dan proyek yang sedang dikembangkan.",
            purpose: "Menyusun identitas digital awal dan melatih struktur halaman portfolio.",
            tech: ["HTML", "CSS", "JavaScript"],
            challenge: "Menata konten agar tetap rapi di layar kecil.",
            learned: "Struktur halaman, responsive design, navigasi, dan animasi sederhana.",
            liveUrl: "",
            githubUrl: ""
          },
          {
            id: "tasks",
            title: "Website Daftar Tugas Mahasiswa",
            categories: ["website", "javascript"],
            image: commonProjectImages.tasks,
            description: "Aplikasi sederhana untuk menambahkan, menandai, dan menghapus tugas perkuliahan.",
            purpose: "Membantu mencatat tugas kuliah harian dengan interaksi dasar.",
            tech: ["HTML", "CSS", "JavaScript", "localStorage"],
            challenge: "Menjaga data tetap tersimpan setelah halaman ditutup.",
            learned: "Manipulasi DOM, event handling, dan penyimpanan data lokal.",
            liveUrl: "",
            githubUrl: ""
          },
          {
            id: "schedule",
            title: "Website Jadwal Kuliah",
            categories: ["website", "javascript"],
            image: commonProjectImages.schedule,
            description: "Website untuk menampilkan jadwal perkuliahan berdasarkan hari.",
            purpose: "Membuat tampilan jadwal yang mudah dibaca dan dapat difilter.",
            tech: ["HTML", "CSS", "JavaScript"],
            challenge: "Menyusun data jadwal agar mudah ditampilkan ulang.",
            learned: "Layout, responsive design, filtering, dan pengelolaan data sederhana.",
            liveUrl: "",
            githubUrl: ""
          },
          {
            id: "books",
            title: "Website Katalog Buku",
            categories: ["website", "javascript"],
            image: commonProjectImages.books,
            description: "Website yang menampilkan informasi buku dalam bentuk kartu dan fitur pencarian.",
            purpose: "Melatih komponen kartu, daftar data, dan pencarian sederhana.",
            tech: ["HTML", "CSS", "JavaScript"],
            challenge: "Membuat pencarian tetap cepat dan jelas saat data berubah.",
            learned: "Pembuatan card, pencarian data, dan filtering.",
            liveUrl: "",
            githubUrl: ""
          },
          {
            id: "library",
            title: "Desain Aplikasi Perpustakaan",
            categories: ["uiux"],
            image: commonProjectImages.library,
            description: "Prototype antarmuka aplikasi perpustakaan digital yang dibuat menggunakan Figma.",
            purpose: "Mempelajari alur pengguna untuk peminjaman dan pencarian buku digital.",
            tech: ["Figma", "UI/UX Design"],
            challenge: "Menentukan hierarchy informasi agar pengguna tidak bingung.",
            learned: "Wireframe, hierarchy, prototype, dan user flow.",
            liveUrl: "",
            githubUrl: ""
          },
          {
            id: "calculator",
            title: "Program Kalkulator Sederhana",
            categories: ["program", "javascript"],
            image: commonProjectImages.calculator,
            description: "Aplikasi kalkulator untuk melakukan operasi matematika dasar.",
            purpose: "Melatih logika operator, validasi input, dan interaksi tombol.",
            tech: ["HTML", "CSS", "JavaScript"],
            challenge: "Menghindari input kosong dan hasil yang tidak valid.",
            learned: "Logika pemrograman, validasi input, dan event handling.",
            liveUrl: "",
            githubUrl: ""
          }
        ]
      },
      journey: {
        eyebrow: "Catatan Proses",
        titleAccent: "Learning",
        titleRest: "Journey",
        description: "Timeline ini membantu mencatat perkembangan belajar secara realistis dari bulan ke bulan.",
        items: [
          ["April 2023", "Mulai mempelajari dasar HTML dan struktur halaman website."],
          ["April 2023", "Mempelajari CSS dan membuat halaman yang responsif."],
          ["April 2023", "Membuat proyek website profil pribadi pertama."],
          ["Juni 2023", "Mulai mempelajari dasar JavaScript."],
          ["Mei 2026", "Mempelajari Git, GitHub, dan cara mendokumentasikan proyek."],
          ["Juli 2026", "Mengembangkan website portofolio pribadi dengan fitur interaktif."]
        ]
      },
      experience: {
        eyebrow: "Aktivitas",
        titleAccent: "Pengalaman",
        titleRest: "dan Organisasi",
        description: "Tidak ada pengalaman dan organisasi, ini semua masi boongan, cuman untuk pelengkap doang wkwk",
        items: [
          ["Anggota Kelompok Proyek Mata Kuliah", "Bertanggung jawab membantu penyusunan tampilan presentasi, pengolahan data, dan koordinasi penyelesaian tugas kelompok.", false],
          ["Organisasi Kampus", "Tambahkan pengalaman Anda ketika sudah mengikuti organisasi kampus.", true],
          ["Kepanitiaan", "Tambahkan pengalaman Anda ketika pernah terlibat dalam kepanitiaan.", true],
          ["Seminar atau Workshop", "Tambahkan pengalaman Anda setelah mengikuti kegiatan belajar yang relevan.", true],
          ["Kelompok Belajar", "Tambahkan pengalaman Anda ketika mengikuti kelompok belajar atau komunitas.", true],
          ["Proyek Bersama", "Tambahkan pengalaman Anda saat mengerjakan proyek bersama teman atau tim.", true]
        ]
      },
      certificates: {
        eyebrow: "Validasi Belajar",
        titleAccent: "Certificates",
        description: "Bagian ini siap digunakan ketika sertifikat pelatihan atau kursus sudah tersedia.",
        emptyTitle: "Belum ada sertifikat yang ditampilkan",
        emptyText: "Sertifikat akan ditambahkan setelah saya menyelesaikan pelatihan dan kursus yang relevan.",
        platformIntro: "Target platform belajar:",
        platforms: ["Dicoding", "MySkill", "RevoU", "Coursera", "freeCodeCamp", "Cisco Networking Academy", "Google Skillshop"],
        toggleShow: "Lihat struktur kartu",
        toggleHide: "Sembunyikan struktur kartu",
        template: {
          title: "Nama Sertifikat",
          issuer: "Lembaga penerbit",
          date: "Tanggal",
          credential: "Credential ID",
          button: "Lihat Sertifikat",
          note: "Ganti data dan gambar ini setelah sertifikat asli tersedia."
        }
      },
      blog: {
        eyebrow: "Catatan Belajar",
        titleAccent: "Blog",
        description: "Artikel pendek untuk merangkum hal yang dipelajari selama membangun dasar pemrograman dan desain antarmuka.",
        labels: {
          date: "Tanggal",
          category: "Kategori",
          readTime: "Waktu baca",
          readButton: "Baca Artikel"
        },
        items: [
          {
            title: "Apa yang Saya Pelajari dari HTML",
            date: "12 Juni 2026",
            category: "HTML",
            readTime: "3 menit",
            summary: "Catatan singkat tentang struktur halaman, heading, paragraf, link, gambar, dan semantic HTML.",
            paragraphs: [
              "HTML membantu saya memahami bahwa website dimulai dari struktur. Heading, paragraf, gambar, link, dan list perlu disusun dengan jelas agar halaman mudah dibaca.",
              "Saya juga belajar bahwa semantic HTML penting untuk aksesibilitas dan SEO dasar. Elemen seperti header, main, section, article, dan footer memberi makna pada konten."
            ]
          },
          {
            title: "Perbedaan HTML, CSS, dan JavaScript",
            date: "14 Juni 2026",
            category: "Dasar Web",
            readTime: "4 menit",
            summary: "Ringkasan sederhana tentang peran struktur, tampilan, dan interaksi dalam sebuah website.",
            paragraphs: [
              "HTML digunakan untuk menyusun struktur konten. CSS mengatur tampilan seperti warna, jarak, layout, dan responsivitas.",
              "JavaScript membuat halaman lebih interaktif, misalnya untuk validasi form, filter data, modal, atau menyimpan preferensi pengguna."
            ]
          },
          {
            title: "Pengalaman Membuat Website Pertama",
            date: "16 Juni 2026",
            category: "Refleksi",
            readTime: "5 menit",
            summary: "Cerita singkat tentang tantangan mengatur layout, memperbaiki error, dan membuat tampilan responsif.",
            paragraphs: [
              "Saat membuat website pertama, bagian yang paling menantang adalah menjaga tampilan tetap rapi di berbagai ukuran layar.",
              "Dari proses itu saya belajar membaca error, mencoba solusi kecil, dan mengecek hasil secara bertahap agar tidak bingung."
            ]
          },
          {
            title: "Cara Saya Mengatasi Error Saat Belajar Coding",
            date: "18 Juni 2026",
            category: "Belajar Coding",
            readTime: "4 menit",
            summary: "Langkah sederhana untuk membaca pesan error, mencari penyebab, dan memperbaiki kode secara perlahan.",
            paragraphs: [
              "Saya mulai dengan membaca pesan error, mencari baris kode yang disebutkan, lalu memeriksa perubahan terakhir yang saya buat.",
              "Jika belum selesai, saya mencoba membuat contoh yang lebih kecil agar penyebab masalah lebih mudah ditemukan."
            ]
          },
          {
            title: "Catatan Dasar Basis Data",
            date: "19 Juni 2026",
            category: "Basis Data",
            readTime: "3 menit",
            summary: "Pengenalan singkat tentang tabel, kolom, baris, relasi, dan pentingnya data yang rapi.",
            paragraphs: [
              "Basis data membantu menyimpan informasi secara terstruktur. Tabel terdiri dari kolom dan baris yang mewakili jenis data tertentu.",
              "Saya belajar bahwa penamaan kolom, relasi, dan konsistensi data sangat penting sebelum aplikasi menjadi lebih besar."
            ]
          },
          {
            title: "Mengenal UI dan UX untuk Pemula",
            date: "20 Juni 2026",
            category: "UI/UX",
            readTime: "4 menit",
            summary: "Ringkasan tentang perbedaan tampilan antarmuka dan pengalaman pengguna dalam produk digital.",
            paragraphs: [
              "UI berkaitan dengan tampilan antarmuka seperti warna, tombol, ikon, tipografi, dan layout.",
              "UX berkaitan dengan pengalaman pengguna saat menyelesaikan tujuan. Tampilan yang bagus tetap harus mudah dipahami dan digunakan."
            ]
          }
        ]
      },
      contact: {
        eyebrow: "Terhubung",
        titleAccent: "Contact",
        description: "Gunakan data kontak placeholder ini sebagai tempat mengganti email dan akun profesional milik Raihan.",
        copy: "Salin",
        items: [
          ["Email", "rehanrealmeduri@gmail.com"],
          ["Tiktok", "@ciakkkzz"],
          ["GitHub", "Dilla hey"],
          ["Instagram", "@_dillajala"],
          ["WhatsApp", ""]
        ],
        form: {
          name: "Nama",
          email: "Email",
          subject: "Subjek",
          message: "Pesan",
          namePlaceholder: "Masukkan nama Anda",
          emailPlaceholder: "nama@email.com",
          subjectPlaceholder: "Tulis subjek pesan",
          messagePlaceholder: "Tulis pesan dengan jelas",
          submit: "Kirim Pesan",
          sending: "Mengirim pesan...",
          success: "Pesan berhasil disiapkan. Form ini masih simulasi front-end.",
          required: "Bagian ini wajib diisi.",
          invalidEmail: "Masukkan format email yang valid."
        }
      },
      footer: {
        text: "© 2026 Raihan Baddillah. Dibuat sebagai bagian dari perjalanan belajar.",
        copyEmail: "Salin Email",
        backHome: "Kembali ke Home"
      }
    },
    en: {
      meta: {
        title: "Raihan Baddillah - Portfolio",
        description: "Personal portfolio of Raihan Baddillah, a second-semester student learning web development, UI/UX, and information technology."
      },
      accessibility: {
        skip: "Skip to main content"
      },
      controls: {
        languageLabel: "Change language",
        themeToLight: "Turn on light mode",
        themeToDark: "Turn on dark mode",
        closeModal: "Close modal",
        copied: "Text copied successfully.",
        copyUnavailable: "The browser did not allow automatic copying.",
        comingSoon: "The link will be added when it is available.",
        backToTop: "Back to top"
      },
      nav: {
        home: "Home",
        about: "About",
        education: "Education",
        skills: "Skills",
        projects: "Projects",
        journey: "Learning Journey",
        experience: "Experience",
        certificates: "Certificates",
        blog: "Blog",
        contact: "Contact"
      },
      home: {
        eyebrow: "Personal Portfolio",
        titlePrefix: "Hi, I'm",
        subtitle: "Student and Aspiring Web Developer",
        description: "I am a third-semester student currently learning web development, interface design, and information technology. I am developing my skills through personal projects, practical exercises, and continuous exploration of new technologies.",
        projectsButton: "View My Projects",
        contactButton: "Contact Me",
        avatarAlt: "Futuristic avatar illustration for Raihan Baddillah"
      },
      about: {
        eyebrow: "Short Profile",
        titleAccent: "About",
        titleRest: "Me",
        description: "I am a third-semester student interested in web development, interface design, and digital technology. I enjoy learning new things and trying to apply them through simple projects. This portfolio records my learning process, projects, and skill development during college.",
        facts: [
          ["Status", "Third-Semester Student"],
          ["Focus", "Web Development and UI/UX"],
          ["Location", "Indonesia"],
          ["Interest", "Technology and Digital Design"],
          ["Goal", "Create useful digital solutions"]
        ],
        details: [
          ["Background", "Building a foundation in web development through college courses, self-practice, and small projects that can grow over time."],
          ["Why Technology", "Technology gives me room to solve real problems, organize ideas, and create work that other people can use."],
          ["Areas of Interest", "Front-end development, interface design, user experience, basic databases, and project documentation."],
          ["Career Goal", "To become a developer who can build neat, usable, and useful digital products."],
          ["Current Activities", "Learning HTML, CSS, JavaScript, GitHub, Figma, and how to build an honest learning portfolio."],
          ["Learning Style", "Recording the process, fixing mistakes, reading basic documentation, and building simple projects step by step."]
        ]
      },
      education: {
        eyebrow: "Academic",
        titleAccent: "Education",
        description: "The education section is honest and easy to update when campus information is ready to show.",
        degree: "Bachelor of Information Systems",
        university: "Labuhan Batu University",
        period: "2026-2027 Present - Semester 3",
        coursesTitle: "Relevant courses",
        courses: ["Programming Fundamentals", "Introduction to Information Technology", "Algorithms and Logic", "Database Basics", "Web Design"]
      },
      skills: {
        eyebrow: "Capabilities",
        titleAccent: "Skills",
        titleRest: "in Progress",
        description: "This section shows skills currently being learned. The bars describe learning stages, not professional scoring.",
        toolsTitle: "Tools Used",
        levelTooltip: "This indicator describes a learning stage, not a professional skill percentage.",
        levels: {
          basic: "Basic",
          learning: "Currently Learning",
          understanding: "Good Basic Understanding",
          familiar: "Regularly Used"
        },
        items: [
          { name: "HTML", level: "understanding", value: 72 },
          { name: "CSS", level: "learning", value: 58 },
          { name: "JavaScript", level: "learning", value: 52 },
          { name: "UI/UX Design", level: "basic", value: 38 },
          { name: "Git and GitHub", level: "basic", value: 36 }
        ],
        tools: ["Visual Studio Code", "Figma", "Canva", "Microsoft Office", "GitHub"]
      },
      projects: {
        eyebrow: "Practice Work",
        titleAccent: "My",
        titleRest: "Projects",
        description: "A collection of early projects made for practice, learning documentation, and web technology exploration.",
        filters: {
          all: "All",
          website: "Website",
          javascript: "JavaScript",
          uiux: "UI/UX",
          program: "Simple Program"
        },
        labels: {
          purpose: "Project goal",
          tech: "Technology",
          challenge: "Challenge",
          learned: "What I learned",
          liveDemo: "Live Demo",
          github: "GitHub",
          details: "Details",
          comingSoon: "Coming Soon",
          noProjects: "No projects are available in this category yet."
        },
        items: [
          {
            id: "profile",
            title: "Personal Profile Website",
            categories: ["website"],
            image: commonProjectImages.profile,
            description: "A simple website to introduce personal information, education, skills, and projects in progress.",
            purpose: "Build an early digital identity and practice portfolio page structure.",
            tech: ["HTML", "CSS", "JavaScript"],
            challenge: "Keeping the content neat on smaller screens.",
            learned: "Page structure, responsive design, navigation, and simple animation.",
            liveUrl: "",
            githubUrl: ""
          },
          {
            id: "tasks",
            title: "Student Task List Website",
            categories: ["website", "javascript"],
            image: commonProjectImages.tasks,
            description: "A simple app for adding, marking, and deleting college assignments.",
            purpose: "Help record daily assignments with basic interaction.",
            tech: ["HTML", "CSS", "JavaScript", "localStorage"],
            challenge: "Keeping data saved after closing the page.",
            learned: "DOM manipulation, event handling, and local data storage.",
            liveUrl: "",
            githubUrl: ""
          },
          {
            id: "schedule",
            title: "Class Schedule Website",
            categories: ["website", "javascript"],
            image: commonProjectImages.schedule,
            description: "A website for displaying class schedules by day.",
            purpose: "Create a schedule view that is readable and filterable.",
            tech: ["HTML", "CSS", "JavaScript"],
            challenge: "Organizing schedule data so it can be displayed again easily.",
            learned: "Layout, responsive design, filtering, and simple data management.",
            liveUrl: "",
            githubUrl: ""
          },
          {
            id: "books",
            title: "Book Catalog Website",
            categories: ["website", "javascript"],
            image: commonProjectImages.books,
            description: "A website that displays book information as cards with a search feature.",
            purpose: "Practice card components, data lists, and simple search.",
            tech: ["HTML", "CSS", "JavaScript"],
            challenge: "Keeping search clear and fast as data changes.",
            learned: "Card creation, data searching, and filtering.",
            liveUrl: "",
            githubUrl: ""
          },
          {
            id: "library",
            title: "Library App Design",
            categories: ["uiux"],
            image: commonProjectImages.library,
            description: "A digital library interface prototype created in Figma.",
            purpose: "Study user flow for digital book searching and borrowing.",
            tech: ["Figma", "UI/UX Design"],
            challenge: "Defining information hierarchy so users do not feel lost.",
            learned: "Wireframes, hierarchy, prototypes, and user flow.",
            liveUrl: "",
            githubUrl: ""
          },
          {
            id: "calculator",
            title: "Simple Calculator Program",
            categories: ["program", "javascript"],
            image: commonProjectImages.calculator,
            description: "A calculator app for basic mathematical operations.",
            purpose: "Practice operator logic, input validation, and button interaction.",
            tech: ["HTML", "CSS", "JavaScript"],
            challenge: "Avoiding empty input and invalid results.",
            learned: "Programming logic, input validation, and event handling.",
            liveUrl: "",
            githubUrl: ""
          }
        ]
      },
      journey: {
        eyebrow: "Process Notes",
        titleAccent: "Learning",
        titleRest: "Journey",
        description: "This timeline helps record realistic learning progress from month to month.",
        items: [
          ["April 2023", "Started learning HTML basics and website page structure."],
          ["April 2023", "Learned CSS and created responsive pages."],
          ["April 2023", "Built the first personal profile website project."],
          ["June 2023", "Started learning JavaScript fundamentals."],
          ["May 2026", "Learned Git, GitHub, and how to document projects."],
          ["July 2026", "Developed a personal portfolio website with interactive features."]
        ]
      },
      experience: {
        eyebrow: "Activities",
        titleAccent: "Experience",
        titleRest: "and Organization",
        description: "No experience and organization, this is all still a lie, just for decoration, haha",
        items: [
          ["Course Project Group Member", "Helped prepare presentation visuals, process data, and coordinate the completion of group assignments.", false],
          ["Campus Organization", "Add your experience after joining a campus organization.", true],
          ["Committee Work", "Add your experience after participating in an event committee.", true],
          ["Seminar or Workshop", "Add your experience after joining relevant learning activities.", true],
          ["Study Group", "Add your experience after joining a study group or community.", true],
          ["Collaborative Project", "Add your experience after working on a project with friends or a team.", true]
        ]
      },
      certificates: {
        eyebrow: "Learning Validation",
        titleAccent: "Certificates",
        description: "This section is ready to use when training or course certificates are available.",
        emptyTitle: "No certificates displayed yet",
        emptyText: "Certificates will be added after I complete relevant training and courses.",
        platformIntro: "Learning platform targets:",
        platforms: ["Dicoding", "MySkill", "RevoU", "Coursera", "freeCodeCamp", "Cisco Networking Academy", "Google Skillshop"],
        toggleShow: "View card structure",
        toggleHide: "Hide card structure",
        template: {
          title: "Certificate Name",
          issuer: "Issuing organization",
          date: "Date",
          credential: "Credential ID",
          button: "View Certificate",
          note: "Replace this data and image after a real certificate is available."
        }
      },
      blog: {
        eyebrow: "Learning Notes",
        titleAccent: "Blog",
        description: "Short articles to summarize what I learn while building programming and interface design fundamentals.",
        labels: {
          date: "Date",
          category: "Category",
          readTime: "Read time",
          readButton: "Read Article"
        },
        items: [
          {
            title: "What I Learned from HTML",
            date: "June 12, 2026",
            category: "HTML",
            readTime: "3 min",
            summary: "A short note about page structure, headings, paragraphs, links, images, and semantic HTML.",
            paragraphs: [
              "HTML helped me understand that a website begins with structure. Headings, paragraphs, images, links, and lists need to be arranged clearly so the page is easy to read.",
              "I also learned that semantic HTML matters for accessibility and basic SEO. Elements like header, main, section, article, and footer give meaning to content."
            ]
          },
          {
            title: "The Difference Between HTML, CSS, and JavaScript",
            date: "June 14, 2026",
            category: "Web Basics",
            readTime: "4 min",
            summary: "A simple summary of structure, styling, and interaction in a website.",
            paragraphs: [
              "HTML is used to create the content structure. CSS controls the presentation such as colors, spacing, layout, and responsiveness.",
              "JavaScript makes pages more interactive, such as form validation, data filters, modals, or saving user preferences."
            ]
          },
          {
            title: "My Experience Building a First Website",
            date: "June 16, 2026",
            category: "Reflection",
            readTime: "5 min",
            summary: "A short story about arranging layouts, fixing errors, and making a responsive interface.",
            paragraphs: [
              "When building my first website, the hardest part was keeping the layout neat across different screen sizes.",
              "From that process, I learned to read errors, try small fixes, and check the result step by step so I would not get lost."
            ]
          },
          {
            title: "How I Handle Errors While Learning to Code",
            date: "June 18, 2026",
            category: "Coding Practice",
            readTime: "4 min",
            summary: "Simple steps for reading error messages, finding causes, and fixing code slowly.",
            paragraphs: [
              "I start by reading the error message, finding the line of code mentioned, and checking the latest change I made.",
              "If it is still unclear, I try making a smaller example so the source of the problem is easier to find."
            ]
          },
          {
            title: "Basic Database Notes",
            date: "June 19, 2026",
            category: "Database",
            readTime: "3 min",
            summary: "A short introduction to tables, columns, rows, relationships, and the value of tidy data.",
            paragraphs: [
              "Databases help store information in a structured way. Tables contain columns and rows that represent certain types of data.",
              "I learned that column naming, relationships, and data consistency are important before an application becomes larger."
            ]
          },
          {
            title: "Understanding UI and UX for Beginners",
            date: "June 20, 2026",
            category: "UI/UX",
            readTime: "4 min",
            summary: "A quick explanation of interface design and user experience in digital products.",
            paragraphs: [
              "UI relates to interface appearance such as colors, buttons, icons, typography, and layout.",
              "UX relates to the user experience when completing a goal. A good-looking interface still needs to be understandable and easy to use."
            ]
          }
        ]
      },
      contact: {
        eyebrow: "Connect",
        titleAccent: "Contact",
        description: "Use these contact placeholders as the place to replace Raihan's email and professional accounts.",
        copy: "Copy",
        items: [
          ["Email", "rehanrealmeduri@gmail.com"],
          ["Tiktok", "@ciakkkzz"],
          ["GitHub", "Dilla hey"],
          ["Instagram", "@_dillajala"],
          ["WhatsApp", ""]
        ],
        form: {
          name: "Name",
          email: "Email",
          subject: "Subject",
          message: "Message",
          namePlaceholder: "Enter your name",
          emailPlaceholder: "name@email.com",
          subjectPlaceholder: "Write the message subject",
          messagePlaceholder: "Write your message clearly",
          submit: "Send Message",
          sending: "Sending message...",
          success: "Message prepared successfully. This form is still a front-end simulation.",
          required: "This field is required.",
          invalidEmail: "Enter a valid email format."
        }
      },
      footer: {
        text: "© 2026 Raihan Baddillah. Built as part of my learning journey.",
        copyEmail: "Copy Email",
        backHome: "Back to Home"
      }
    }
  };
})();
