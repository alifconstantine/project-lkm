"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "./ui/fade-in";

const materiData = [
  {
    num: "01",
    title: "ANALISIS & PENGEMBANGAN MASYARAKAT",
    pemateri: "A Ace",
    desc: [
      "1. Filosofi dan Pengertian Dasar",
      "Analisis dan Pengembangan Masyarakat (APM) merupakan sebuah metodologi strategis yang digunakan untuk menciptakan perubahan sosial yang positif dan terukur.",
      "a. Analisis Masyarakat: Merupakan proses diagnostik untuk membedah secara mendalam struktur sosial, mengidentifikasi masalah inti, serta memetakan kebutuhan nyata yang ada di lapangan.",
      "b. Pengembangan Masyarakat: Adalah aksi nyata berupa proses-proses terencana yang bertujuan untuk meningkatkan kualitas hidup masyarakat melalui pelibatan aktif warga sebagai subjek pembangunan.",
      "2. Tinjauan Perspektif Organisasi",
      "Dalam menjalankan APM, organisasi harus mengikuti siklus manajemen yang disiplin agar program tepat sasaran:",
      "a. Perumusan: Tahap awal merancang strategi dan program berdasarkan data mentah hasil analisis.",
      "b. Implementasi: Pelaksanaan program di lapangan dengan mengedepankan kolaborasi.",
      "c. Evaluasi: Menilai sejauh mana program berdampak dan apa saja yang perlu diperbaiki untuk masa depan.",
      "3. Tujuan Strategis Pemberdayaan",
      "Tujuan akhir dari APM bukan sekadar memberi bantuan, melainkan membangun ekosistem yang tangguh:",
      "a. Kemandirian (Self-Reliance): Mendorong masyarakat agar mampu berdiri di atas kaki sendiri dan tidak bergantung pada pihak luar.",
      "b. Peningkatan Kesejahteraan: Membuka jalan bagi akses yang lebih baik terhadap sektor ekonomi, kesehatan, dan pendidikan.",
      "c. Optimasi Potensi Lokal: Mengidentifikasi dan mengelola kekayaan Sumber Daya Manusia (SDM) serta Sumber Daya Alam (SDA) secara maksimal.",
      "d. Keadilan Sosial: Berupaya mengurangi kesenjangan sosial agar manfaat pembangunan dapat dirasakan secara merata.",
      "4. Prinsip, Metode, dan Alat Bantu",
      "Keberhasilan APM sangat bergantung pada cara pendekatan yang digunakan:",
      "a. Prinsip Utama: Menjunjung tinggi partisipasi aktif masyarakat, inklusivitas terhadap semua golongan, dan keberlanjutan program dalam jangka panjang.",
      "b. Metode Lapangan: Menggunakan teknik seperti Focus Group Discussion (FGD) untuk menggali pendapat mendalam dan Social Mapping untuk memetakan dinamika sosial.",
      "c. Analisis SWOT: Alat bantu vital untuk memetakan Strengths (Kekuatan), Weaknesses (Kelemahan), Opportunities (Peluang), dan Threats (Ancaman) di masyarakat.",
      "5. Tahapan Pelaksanaan dan Tantangan Lapangan",
      "Perjalanan pemberdayaan seringkali menghadapi hambatan yang harus diantisipasi:",
      "a. Tahap: Dimulai dari identifikasi masalah, perencanaan, aksi nyata, monitoring berkala, hingga terminasi (saat masyarakat sudah dianggap mandiri).",
      "b. Tantangan: Resistensi atau penolakan dari sebagian warga, keterbatasan dana, konflik kepentingan di lapangan, hingga kurangnya dukungan dari otoritas setempat.",
      "6. Faktor Pendorong Keberhasilan",
      "Perubahan sosial dipengaruhi oleh dua pilar utama:",
      "a. Faktor Internal: Meliputi tingkat pendidikan masyarakat, munculnya inovasi lokal, dan adanya kemauan kuat dari warga untuk berubah menjadi lebih baik.",
      "b. Faktor Eksternal: Kebijakan pemerintah yang mendukung, kemajuan teknologi informasi, serta dukungan bantuan dari pihak luar."
    ]
  },
  {
    num: "02",
    title: "DINAMIKA SOSIAL DAN POLITIK",
    pemateri: "A Arul",
    desc: [
      "1. Memahami Realitas Dinamika Sosial & Politik",
      "Dinamika sosial dan politik adalah studi tentang perubahan, pergeseran kekuatan, dan interaksi antar kelompok dalam masyarakat yang dipengaruhi oleh kebijakan, kekuasaan, dan ideologi. Bagi mahasiswa, memahami dinamika ini adalah kunci untuk memetakan posisi strategis dalam melakukan kontrol sosial.",
      "2. Spektrum Ideologi Politik",
      "Dinamika politik global maupun nasional sering kali bergerak di antara kutub-kutub ideologi yang lahir sejak era Reformasi Prancis:",
      "a. Ideologi Kiri (Sosialis/Komunis): Menitikberatkan pada konsep kesetaraan (equal) dan peran negara yang kuat dalam menjamin kesejahteraan serta keadilan sosial bagi seluruh rakyat.",
      "b. Ideologi Kanan (Kapitalis/Liberal): Lebih condong pada kebebasan individu, kompetisi pasar bebas, dan kepatuhan pada aturan yang ada yang kemudian melahirkan kapitalisme.",
      "c. Posisi Moderat: Berusaha mengambil jalan tengah dengan pandangan yang lebih luas dan seimbang, tidak terjebak pada ekstremitas satu pihak saja.",
      "3. Tipologi Sikap Mahasiswa yang Ideal",
      "Di tengah tarik-ulur kepentingan politik, mahasiswa harus memiliki integritas berpikir yang kokoh:",
      "a. Menghindari Fanatisme Buta: Mahasiswa tidak boleh membela sesuatu secara berlebihan tanpa dasar data yang kuat, karena hal ini akan mematikan kemampuan analisis objektif.",
      "b. Berpikir Objektif: Mampu melihat sebuah fenomena atau kebijakan dari dua sisi (pro dan kontra) secara adil.",
      "c. Berpandangan Luas (Moderat): Memiliki pemikiran yang jauh ke depan dan tidak mudah terprovokasi oleh isu jangka pendek.",
      "d. Kritis dan Teliti: Selalu memikirkan matang-matang setiap tindakan dan informasi sebelum mengambil sikap atau keputusan.",
      "4. Teknologi sebagai Instrumen Perubahan",
      "Dalam konteks mahasiswa Informatika, teknologi memiliki peran ganda dalam dinamika sosial politik:",
      "a. Sisi Positif: Teknologi dapat memotong birokrasi informasi, mempercepat koordinasi gerakan, dan menjadi alat transparansi.",
      "b. Sisi Negatif: Bahaya hoaks dan disinformasi dapat memecah belah masyarakat secara instan.",
      "c. Peran Mahasiswa Informatika: Wajib memberikan edukasi literasi digital kepada masyarakat (dimulai dari keluarga) untuk memastikan teknologi digunakan demi kemajuan, bukan perpecahan."
    ]
  },
  {
    num: "03",
    title: "MANAJEMEN AKSI",
    pemateri: "A Defri",
    desc: [
      "1. Filosofi dan Latar Belakang Aksi",
      "Manajemen aksi adalah sebuah instrumen atau model penyampaian aspirasi, pendapat, dan tuntutan yang dilakukan oleh massa yang terorganisir. Gerakan ini biasanya muncul sebagai respon ketika jalur dialog formal mengalami kebuntuan atau saat lembaga legislatif dianggap tidak lagi mampu mewakili aspirasi rakyat secara efektif.",
      "2. Tujuan Strategis dan Landasan Hukum",
      "Setiap aksi yang dilakukan oleh mahasiswa harus memiliki tujuan yang jelas dan pijakan hukum yang kuat:",
      "a. Tujuan Utama: Memberikan tekanan kepada pembuat keputusan (pemerintah atau lembaga terkait) agar meninjau ulang, mengubah, atau mengeluarkan kebijakan yang lebih berpihak pada kepentingan publik.",
      "b. Landasan Hukum: Kemerdekaan menyampaikan pendapat di muka umum dijamin oleh konstitusi dan secara spesifik diatur dalam UU No. 9 Tahun 1998.",
      "3. Struktur Perangkat Aksi",
      "Agar aksi berjalan kondusif dan mencapai target, diperlukan pembagian peran yang sistematis:",
      "a. Korlap (Koordinator Lapangan): Pemegang komando tertinggi yang mengatur ritme dan pergerakan massa.",
      "b. Orator: Penyambung lidah yang menyampaikan poin-poin tuntutan secara lugas kepada publik.",
      "c. Negosiator: Tim diplomasi yang bertugas melakukan lobi langsung dengan pihak sasaran atau aparat keamanan.",
      "d. Agitator: Bertugas menjaga semangat dan emosi massa agar tetap solid selama aksi berlangsung.",
      "e. Tim Support: Meliputi bagian Logistik, Medis, Humas, serta Dokumentasi/Border yang menjaga narasi pergerakan di media sosial.",
      "4. Mekanisme Pengambilan Keputusan",
      "Keputusan untuk turun aksi tidak diambil secara spontan, melainkan melalui proses analitis:",
      "a. Analisis SWOT: Memetakan kekuatan massa, kelemahan internal, peluang momentum, dan ancaman dari pihak luar.",
      "b. Diskusi Bertahap: Dimulai dari diskusi awal untuk membedah isu, pembentukan tim, hingga simulasi teknis di lapangan.",
      "5. Tahapan Perancangan Aksi yang Efektif",
      "Keberhasilan sebuah aksi ditentukan oleh kematangan persiapannya:",
      "a. Penentuan Tema (Grand Issue): Isu yang diangkat harus faktual, relevan, dan didukung oleh data yang akurat.",
      "b. Penyusunan Target: Menetapkan sasaran aksi secara spesifik, baik itu target kebijakan maupun target publikasi media.",
      "c. Skenario Lapangan: Menyusun alur kegiatan (rundown), penggunaan atribut, hingga aksi teatrikal (happening art) untuk menarik perhatian.",
      "d. Pemberitahuan Resmi: Melakukan koordinasi dan mengirimkan surat pemberitahuan aksi sesuai dengan prosedur hukum yang berlaku.",
      "6. Fungsi Teknologi dan Kredibilitas Informasi",
      "Dalam era digital, manajemen aksi juga harus merambah ranah teknologi:",
      "a. Fungsi Kanal Digital: Penggunaan website resmi berfungsi sebagai pusat data, penyebaran manifesto pergerakan, dan loket pelaporan publik yang transparan.",
      "b. Otoritas Narasi: Informasi yang dirilis melalui kanal resmi organisasi memiliki kredibilitas yang jauh lebih kuat dibandingkan sekadar utas di media sosial, sehingga lebih sulit untuk dibantah atau dipelintir oleh pihak lawan."
    ]
  },
  {
    num: "04",
    title: "OTORITAS INFORMASI",
    pemateri: "A Akmal Riza",
    desc: [
      "1. Filosofi Kekuasaan di Era Reformasi",
      "Pada era reformasi dan keterbukaan informasi saat ini, filosofi kekuasaan telah bergeser. Data telah bertransformasi menjadi \"senjata\" utama karena kemampuannya dalam menyimpan, mengolah, dan menyebarkan informasi apa pun untuk memengaruhi opini publik maupun kebijakan. Seorang pemimpin masa kini dinilai dari kemampuannya menjaga keamanan data dan informasi demi terwujudnya ketertiban serta kesejahteraan masyarakat.",
      "2. Tiga Pilar Utama Otoritas Informasi",
      "Untuk membangun otoritas yang kredibel, terdapat tiga pilar yang harus ditegakkan:",
      "a. Struktur: Membangun hierarki informasi yang jelas agar alur data terorganisir.",
      "b. Validasi: Proses krusial untuk memastikan apakah suatu informasi benar, akurat, dan dapat dipertanggungjawabkan.",
      "c. Hak Akses: Prinsip bahwa tidak semua informasi bisa diberikan kepada semua orang; harus ada batasan berdasarkan wewenang dan urgensi.",
      "3. Peran Mahasiswa Informatika: Arsitek Hukum Digital",
      "Informatika bukan sekadar teknis koding, melainkan arsitek dari Digital Sovereignty (Kedaulatan Digital). Sebagai mahasiswa Informatika, kamu memegang peran strategis:",
      "a. Pengelola Web: Menentukan siapa saja yang berhak mengakses informasi melalui sistem yang dibangun.",
      "b. Otoritas Tertinggi: Menjadi pihak yang memegang dan menyaring informasi sebelum disampaikan kepada anggota organisasi atau publik.",
      "c. Krisis Sistemik: Kegagalan dalam menjaga data (seperti kasus kebocoran data jutaan mahasiswa) adalah bukti nyata kegagalan dalam menjalankan fungsi otoritas informasi.",
      "4. Klasifikasi Otoritas Informasi",
      "Informasi harus diklasifikasikan untuk menentukan tingkat perlindungannya:",
      "a. Publik: Digunakan untuk profil organisasi, agenda berita, transparansi, dan branding.",
      "b. Internal: Digunakan untuk pengambilan keputusan dan alur koordinasi di dalam organisasi.",
      "c. Rahasia: Data sensitif yang menyangkut strategi dan prioritas organisasi yang tidak boleh bocor ke luar.",
      "5. Siklus Manajemen Otoritas",
      "Pengelolaan informasi yang sistematis melalui tahapan:",
      "a. Akuisisi: Proses pengumpulan data mentah dari berbagai sumber.",
      "b. Klasifikasi: Pengelompokan data berdasarkan kategori dan tingkat kerahasiaannya.",
      "c. Distribusi: Penyebaran data yang sudah menjadi informasi kepada pihak yang berhak.",
      "d. Proteksi: Pemeriksaan kembali keaslian (validitas) informasi untuk mencegah manipulasi.",
      "6. Kesimpulan: Pentingnya Analisis",
      "Informasi adalah aset yang sangat berharga di masa kini. Namun, perlu diingat bahwa informasi tanpa analisis tidak akan berarti apa-apa; hanya melalui analisis mendalam, data bisa berubah menjadi kekuatan yang membawa perubahan."
    ]
  },
  {
    num: "05",
    title: "RETORIKA: SENI BERBICARA DAN PERSUASI",
    pemateri: "A Gilang",
    desc: [
      "1. Definisi dan Hakikat Retorika",
      "Retorika secara etimologi adalah seni berbicara dan menulis secara efektif serta persuasif. Retorika bukan sekadar rangkaian kata-kata, melainkan sebuah strategi komunikasi yang bertujuan untuk memengaruhi audiens melalui penggunaan bahasa yang tepat dan terencana. Dalam konteks pergerakan, retorika adalah alat untuk mengubah opini menjadi aksi.",
      "2. Tiga Pilar Dasar Retorika (Segitiga Aristoteles)",
      "Agar sebuah pembicaraan memiliki daya pengaruh yang kuat, diperlukan kombinasi tiga prinsip utama:",
      "a. Etos (Kredibilitas): Menitikberatkan pada kualitas dan karakter pembicara. Audiens akan lebih percaya jika pembicara memiliki integritas dan keahlian di bidangnya.",
      "b. Patos (Emosi): Cara menyampaikan informasi dengan menyentuh perasaan audiens, seperti membangkitkan rasa simpati, amarah terhadap ketidakadilan, rasa bangga, hingga semangat perjuangan.",
      "c. Logos (Logika): Sebuah argumen akan jauh lebih meyakinkan jika masuk akal, memiliki struktur yang kuat, dan berbasis pada data atau fakta yang valid.",
      "3. Teknik dan Struktur Berbicara yang Efektif",
      "Berbicara di depan publik membutuhkan teknik khusus agar pesan tersampaikan dengan hidup:",
      "a. Storytelling: Menghubungkan audiens melalui faktor emosional melalui narasi atau cerita.",
      "b. Etika dan Olah Vokal: Memperhatikan bahasa tubuh serta intonasi suara agar argumen yang disampaikan terasa lebih \"hidup\".",
      "c. Struktur yang Jelas: Penyampaian harus mengalir secara sistematis, dimulai dari Pembuka yang menarik, Isi yang berbobot, hingga Penutup yang kuat (kesimpulan/ajakan).",
      "d. Bukti Konkrit: Penggunaan data dan contoh nyata di lapangan sangat efektif untuk meningkatkan kepercayaan audiens.",
      "4. Adaptasi dan Pemahaman Audiens",
      "Seorang orator yang baik adalah mereka yang mampu menyesuaikan gaya bicaranya dengan siapa mereka berbicara:",
      "a. Latar Belakang: Menyesuaikan apakah menggunakan gaya bicara formal atau non-formal berdasarkan audiens.",
      "b. Istilah Relevan: Menggunakan terminologi yang dipahami oleh audiens agar pesan tidak mengalami miskomunikasi.",
      "c. Koneksi Emosional: Memahami kebutuhan dan kondisi psikologis audiens sebelum mulai berbicara.",
      "5. Pentingnya Kombinasi Logika dan Emosi",
      "Dalam retorika, tujuan utamanya adalah memengaruhi dan mengajak. Oleh karena itu, kombinasi antara Logika (untuk meyakinkan pikiran) dan Emosi (untuk menggerakkan hati) adalah formula ideal. Tanpa logika, bicara akan terasa kosong; tanpa emosi, bicara akan terasa kaku dan sulit menggerakkan massa.",
      "6. Kesimpulan: Kunci Kepercayaan Diri",
      "Kunci utama dari retorika adalah latihan yang konsisten untuk membangun kepercayaan diri. Dengan memahami siapa audiens kita dan menjaga kredibilitas sebagai pembicara, retorika akan menjadi senjata yang sangat kuat dalam memimpin maupun berorganisasi."
    ]
  },
  {
    num: "06",
    title: "ANALISIS ORGANISASI",
    pemateri: "A Fauzan",
    desc: [
      "1. Pengertian dan Filosofi Dasar",
      "Analisa organisasi adalah sebuah proses sistematis untuk memahami kondisi internal dan eksternal suatu organisasi secara mendalam. Tujuannya adalah untuk menemukan akar masalah, memetakan potensi yang belum tergarap, serta menentukan arah perbaikan yang paling efektif agar organisasi dapat bergerak lebih lincah dan berdaya guna.",
      "2. Tujuan Strategis Analisa",
      "Melakukan analisa bukan sekadar rutinitas, melainkan kebutuhan strategis untuk:",
      "a. Mengetahui Kondisi Nyata: Mendapatkan gambaran objektif tentang kesehatan organisasi saat ini.",
      "b. Identifikasi Akar Masalah: Memastikan perbaikan dilakukan pada sumber masalah, bukan sekadar gejalanya.",
      "c. Mendukung Keputusan Tepat: Mengambil keputusan berdasarkan fakta dan data yang tersedia, bukan berdasarkan perasaan atau sentimen pribadi terhadap individu tertentu.",
      "d. Dasar Perbaikan Strategi: Menjadi fondasi dalam menyusun ulang rencana kerja agar lebih relevan dengan tantangan zaman.",
      "3. Ruang Lingkup Analisa",
      "Analisa yang komprehensif harus menyentuh dua dimensi utama:",
      "a. Dimensi Internal: Meliputi kualitas Sumber Daya Manusia (SDM), efektivitas struktur organisasi, budaya kerja, serta pola komunikasi antar anggota.",
      "b. Dimensi Eksternal: Memetakan peluang, tantangan, aturan hukum, kebutuhan lingkungan, serta hubungan antar lembaga yang memengaruhi gerak organisasi.",
      "4. Metodologi Pengumpulan Data",
      "Untuk mendapatkan analisa yang valid, diperlukan metode pengambilan data yang beragam:",
      "a. Observasi: Mengamati secara langsung aktivitas harian, pola kerja, dan efektivitas komunikasi dalam organisasi.",
      "b. Wawancara & Diskusi: Menggali hambatan, kebutuhan, dan pengalaman langsung dari para pengurus melalui dialog mendalam.",
      "c. Studi Dokumen: Membedah aturan kerja, Program Kerja (Proker), Laporan Pertanggungjawaban (LPJ), serta hasil evaluasi sebelumnya sebagai rujukan data historis.",
      "5. Dari Analisa Menuju Problem Solving",
      "Setelah data terkumpul dan diklasifikasikan (misal menggunakan SWOT), organisasi harus melangkah ke tahap penyelesaian masalah:",
      "a. Temukan Fakta: Fokus pada data objektif yang ditemukan di lapangan.",
      "b. Utamakan Masalah Prioritas: Menilai dampak dari setiap masalah dan menentukan mana yang harus diselesaikan terlebih dahulu berdasarkan ketersediaan data.",
      "c. Susun Alternatif Solusi: Menciptakan berbagai pilihan tindakan yang logis dan memungkinkan untuk dijalankan oleh organisasi.",
      "d. Tindak Lanjut: Eksekusi solusi yang terpilih dengan pembagian tugas yang jelas.",
      "6. Evaluasi dan Sudut Pandang",
      "Evaluasi diperlukan untuk melihat efektivitas dari solusi yang telah dijalankan, baik sebelum, saat, maupun setelah program berlangsung. Evaluasi yang baik harus melihat dari berbagai sudut pandang (multiperspektif) agar hasilnya dapat menjadi bahan pertimbangan keputusan yang jauh lebih matang di masa depan."
    ]
  },
  {
    num: "07",
    title: "PEMBANGUNAN & PENGEMBANGAN ORGANISASI",
    pemateri: "A Wildan",
    desc: [
      "1. Pengertian dan Filosofi Dasar",
      "Pembangunan dan pengembangan organisasi adalah sebuah proses terencana dan berkelanjutan yang bertujuan untuk meningkatkan efektivitas organisasi secara menyeluruh. Fokus utamanya terletak pada perbaikan sistem, optimalisasi struktur, penguatan budaya kerja, dan peningkatan kualitas Sumber Daya Manusia (SDM). Ini adalah bentuk pertahanan berkelanjutan demi mencapai visi dan tujuan jangka panjang organisasi.",
      "2. Tujuan Strategis Pengembangan",
      "Upaya pengembangan ini diarahkan untuk mencapai beberapa target utama:",
      "a. Meningkatkan Produktivitas: Menciptakan efisiensi kerja yang lebih tinggi dalam setiap lini organisasi.",
      "b. Adaptabilitas: Menyesuaikan organisasi dengan perubahan lingkungan eksternal yang dinamis.",
      "c. Kualitas SDM: Meningkatkan kompetensi anggota serta kapasitas kepemimpinan (leadership) di semua tingkatan.",
      "d. Budaya Positif: Menciptakan lingkungan dan budaya kerja yang sehat, suportif, dan produktif.",
      "3. Ciri-Ciri Perkembangan Organisasi",
      "Sebuah proses pengembangan dapat dikatakan berhasil jika memiliki karakteristik sebagai berikut:",
      "a. Berorientasi pada Perubahan Terencana: Perubahan dilakukan secara sengaja dan memiliki arah yang jelas, bukan sekadar bereaksi terhadap masalah.",
      "b. Melibatkan Seluruh Anggota: Tidak hanya bersifat top-down, tetapi merangkul seluruh elemen organisasi.",
      "c. Kolaboratif & Partisipatif: Mengedepankan kerja sama dan keterlibatan aktif dari setiap anggota dalam proses pengambilan keputusan.",
      "d. Fokus Kinerja: Orientasi akhirnya selalu bermuara pada peningkatan efektivitas dan kinerja organisasi.",
      "4. Faktor Pendukung Keberhasilan",
      "Beberapa pilar yang mempercepat proses pembangunan organisasi meliputi:",
      "a. Kepemimpinan Visioner: Pemimpin yang mampu melihat jauh ke depan dan menginspirasi perubahan.",
      "b. Budaya Adaptif: Organisasi yang memiliki keterbukaan terhadap ide-ide baru dan fleksibel terhadap perubahan.",
      "c. Komunikasi Efektif: Alur informasi yang lancar dan transparan di seluruh tingkatan organisasi.",
      "d. SDM Kompeten: Anggota yang memiliki keahlian mumpuni dan mentalitas yang terbuka terhadap pembaruan.",
      "5. Tahapan dan Manfaat",
      "Proses pengembangan dilakukan melalui langkah-langkah sistematis:",
      "a. Identifikasi: Menemukan kebutuhan atau area yang memerlukan perubahan.",
      "b. Perencanaan: Menyusun strategi dan bentuk intervensi yang akan dilakukan (meliputi perilaku, struktur, atau teknologi).",
      "c. Implementasi: Pelaksanaan strategi perubahan secara nyata di lapangan.",
      "d. Evaluasi: Menilai hasil perubahan dan menentukan tindak lanjut untuk penyempurnaan.",
      "Manfaat Utama: Organisasi yang terus berkembang akan memiliki daya saing yang lebih kuat, tingkat kepuasan anggota yang lebih tinggi, dan kemampuan yang lebih baik dalam mencapai tujuan jangka panjangnya.",
      "6. Kesimpulan",
      "Pembangunan dan perkembangan organisasi adalah perjalanan tanpa henti. Organisasi yang berhenti berkembang adalah organisasi yang sedang menunggu keruntuhannya. Dengan melibatkan intervensi terhadap perilaku, struktur, dan teknologi secara seimbang, efektivitas organisasi jangka panjang dapat tercapai dengan solid."
    ]
  },
  {
    num: "08",
    title: "KEKELUARGAAN",
    pemateri: "Teh Anisa Esha Utami",
    desc: [
      "1. Pengertian dan Hakikat Kekeluargaan",
      "Kekeluargaan dalam konteks organisasi bukan sekadar ikatan formal, melainkan kondisi di mana beberapa orang memiliki perasaan emosional yang kuat, rasa kebersamaan, dan kesamaan pola pikir. Kekeluargaan adalah fondasi yang membuat sebuah perkumpulan tidak hanya terasa seperti tempat bekerja, tetapi sebagai \"rumah\" bagi para anggotanya.",
      "2. Dinamika Kekeluargaan: Mengapa Bisa Naik-Turun?",
      "Rasa kekeluargaan dalam organisasi bersifat dinamis dan fluktuatif. Salah satu faktor utama yang menyebabkannya adalah intensitas koneksi secara langsung. Pertemuan fisik dalam sebuah kegiatan atau event memiliki pengaruh besar. Tanpa adanya interaksi yang intens, rasa memiliki terhadap organisasi akan cenderung menurun.",
      "3. Makna Luas Kekeluargaan",
      "Penting untuk dipahami bahwa kekeluargaan memiliki makna yang sangat luas:",
      "a. Bukan Sekadar Nama: Kekeluargaan bukan hanya label yang ditempelkan pada sebuah kelompok.",
      "b. Kepedulian (Care): Makna kekeluargaan yang paling mendasar adalah kesediaan untuk memantau dan mengatur kondisi satu sama lain, memastikan tidak ada anggota yang merasa sendirian dalam menghadapi kendala.",
      "c. Ikatan Emosional: Orang yang aktif dalam organisasi cenderung lebih terikat secara emosional karena intensitas pertemuan yang tinggi.",
      "4. Kekuatan Beban yang Sama (Shared Experience)",
      "Salah satu alasan mengapa rasa kekeluargaan begitu kuat di organisasi adalah karena adanya kesamaan beban. Ketika anggota berbagi cerita dan menghadapi tantangan yang sama, tercipta rasa senasib sepenanggungan. Proses saling berbagi cerita ini memberikan efek relaksasi dan memperkuat solidaritas, sehingga masalah yang berat terasa lebih ringan karena dihadapi bersama.",
      "5. Penyelesaian dengan Sistem Kekeluargaan",
      "Penyelesaian masalah melalui sistem kekeluargaan artinya:",
      "a. Dialog di Atas Konfrontasi: Mengutamakan komunikasi dua arah yang hangat untuk mencapai mufakat.",
      "b. Pendekatan Humanis: Menangani konflik atau kesalahan anggota dengan mempertimbangkan kondisi psikologis dan latar belakang individu, bukan hanya berdasarkan aturan kaku hitam di atas putih.",
      "c. Solusi Win-Win: Mencari jalan keluar yang tetap menjaga keutuhan hubungan tanpa mengabaikan tanggung jawab organisasi.",
      "6. Kesimpulan",
      "Kekeluargaan adalah investasi emosional. Organisasi yang kuat bukan hanya organisasi yang memiliki program kerja hebat, tetapi yang mampu menciptakan ruang aman bagi anggotanya untuk bertumbuh, berbagi beban, dan saling peduli layaknya keluarga kandung."
    ]
  }
];

export function MateriSection() {
  const [selectedMateri, setSelectedMateri] = useState<any | null>(null);

  useEffect(() => {
    if (selectedMateri) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; }
  }, [selectedMateri]);

  return (
    <section id="materi" className={`relative ${selectedMateri ? 'z-[100]' : 'z-10'} bg-white rounded-t-[60px] px-5 sm:px-10 py-32 flex flex-col items-center`}>
      <FadeIn y={30} duration={0.8}>
        <h2 className="font-heading text-[#0C0C0C] text-center mb-20" style={{ fontSize: "clamp(3rem, 12vw, 120px)", lineHeight: 1 }}>
          Materi LKM
        </h2>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl">
        {materiData.map((item, index) => (
          <FadeIn key={item.num} delay={index * 0.1}>
            <motion.div
              whileHover={{ y: -10 }}
              onClick={() => setSelectedMateri(item)}
              className="cursor-pointer bg-[#F5F5F7] border border-[#E5E5EA] rounded-[30px] p-8 flex flex-col h-full hover:shadow-2xl transition-all duration-300"
            >
              <span className="text-5xl font-black text-[#D1D1D6] mb-4">{item.num}</span>
              <h3 className="text-2xl font-bold text-[#1C1C1E] mb-4 leading-tight">{item.title}</h3>
              <p className="text-sm font-semibold text-[#8E8E93] mt-auto pt-4 uppercase tracking-wider border-t border-[#E5E5EA]">
                Pemateri: {item.pemateri}
              </p>
            </motion.div>
          </FadeIn>
        ))}
      </div>

      <AnimatePresence>
        {selectedMateri && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8 pointer-events-none">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
              onClick={() => setSelectedMateri(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-[40px] shadow-2xl overflow-hidden pointer-events-auto flex flex-col"
            >
              {/* Header */}
              <div className="flex-shrink-0 p-6 md:p-10 border-b border-[#E5E5EA] flex justify-between items-start bg-[#F5F5F7]/50">
                <div>
                  <span className="text-lg font-black text-[#D1D1D6] mb-2 block">Materi {selectedMateri.num}</span>
                  <h3 className="text-2xl md:text-4xl font-bold text-[#1C1C1E] leading-tight">
                    {selectedMateri.title}
                  </h3>
                  <p className="text-sm md:text-base font-semibold text-[#007AFF] mt-3 uppercase tracking-wider">
                    Pemateri: {selectedMateri.pemateri}
                  </p>
                </div>
                <button 
                  onClick={() => setSelectedMateri(null)}
                  className="p-3 bg-white border border-[#E5E5EA] rounded-full hover:bg-gray-100 transition-colors text-[#1C1C1E] shadow-sm ml-4"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="overflow-y-auto p-6 md:p-10 flex-grow">
                <div className="flex flex-col gap-6">
                  {selectedMateri.desc.map((paragraph: string, pIdx: number) => {
                    const isHeader = /^\d+\./.test(paragraph);
                    const isSubItem = /^[a-z]\.\s/.test(paragraph);

                    if (isSubItem) {
                      const splitIndex = paragraph.indexOf(':');
                      if (splitIndex !== -1) {
                        const boldPart = paragraph.slice(0, splitIndex + 1);
                        const restPart = paragraph.slice(splitIndex + 1);
                        return (
                          <p key={pIdx} className="font-light text-[#3A3A3C] leading-relaxed text-[1rem] md:text-lg ml-6">
                            <span className="font-semibold text-[#1C1C1E]">{boldPart}</span>
                            {restPart}
                          </p>
                        );
                      }
                      return (
                        <p key={pIdx} className="font-light text-[#3A3A3C] leading-relaxed text-[1rem] md:text-lg ml-6">
                          {paragraph}
                        </p>
                      );
                    }

                    return (
                      <p
                        key={pIdx}
                        className={`font-light leading-relaxed text-[1rem] md:text-lg ${isHeader ? 'font-semibold text-[#1C1C1E] mt-4 text-xl' : 'text-[#3A3A3C]'
                          }`}
                      >
                        {paragraph}
                      </p>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}