// Bahasa Indonesia copy. Must match the shape of en.ts.
import type { Copy } from './en';

export const id: Copy = {
  lang: 'id',
  ogLocale: 'id_ID',
  langName: 'Bahasa Indonesia',
  meta: {
    title: 'Jasa Chatbot & Follow Up Customer WhatsApp | Qustomer',
    description:
      'Jasa chatbot WhatsApp yang disiapkan dan dijalankan tim kami: balas chat, follow up customer, dan booking untuk klinik, properti, kursus, dan bisnis jasa.',
  },
  a11y: { skip: 'Langsung ke konten', langSwitch: 'Bahasa', mainNav: 'Utama', menu: 'Menu' },
  nav: [
    { label: 'Layanan kami', href: '/id/layanan-kami' },
    { label: 'Cara kerja', href: '#process' },
    { label: 'Tim', href: '#team' },
    { label: 'FAQ', href: '#faq' },
  ],
  cta: 'Jadwalkan call',

  hero: {
    eyebrow: 'Tim chat & leads WhatsApp untuk bisnis jasa',
    h1: 'Kami balas, booking, dan follow up chat WhatsApp pelanggan Anda.',
    lead: 'Tim yang bekerja di dalam WhatsApp, website, Instagram, dan email Anda. Bersama Anda, bukan menggantikan Anda.',
    primary: 'Jadwalkan discovery call',
    secondary: 'Cara kerja kami',
    cloud: [
      { tag: 'WhatsApp', msg: 'Sabtu masih ada slot?' },
      { tag: 'WhatsApp', msg: 'Berapa harga sesi pertama?' },
      { tag: 'Website', msg: 'Bisa minta penawaran?' },
      { tag: 'Instagram', msg: 'Lokasinya di mana ya?' },
      { tag: 'Email', msg: 'Boleh ganti jadwal ke Jumat?' },
      { tag: 'WhatsApp', msg: 'Ada promo bulan ini?' },
      { tag: 'Website', msg: 'Saya mau booking kunjungan' },
      { tag: 'Instagram', msg: 'Buka jam berapa?' },
      { tag: 'WhatsApp', msg: 'Terima kasih, sampai besok ya!' },
      { tag: 'Email', msg: 'Ini data saya sesuai permintaan' },
      { tag: 'WhatsApp', msg: 'Parkirnya ada?' },
      { tag: 'Website', msg: 'Ada sesi percobaan?' },
    ],
    anchor: { tag: 'WhatsApp', msg: 'Halo, bisa booking kunjungan hari Sabtu?' },
  },

  video: {
    label: 'Video: cara kerja layanan Qustomer',
  },

  channels: {
    eyebrow: 'Satu catatan per pelanggan',
    h2: 'Kami satukan semua channel ke satu catatan pelanggan',
    p: 'Senin lewat WhatsApp, Kamis lewat form website, Jumat lewat email. Satu orang dengan satu riwayat, bukan tiga chat yang tercecer.',
    listTitle: 'Catatan yang kami simpan untuk setiap pelanggan',
    record: {
      sample: 'Contoh',
      name: 'Sinta',
      sub: '3 channel, 1 riwayat',
      stage: 'Terkualifikasi',
      history: [
        { ch: 'WhatsApp', day: 'Sen', note: 'Menanyakan Sabtu masih kosong' },
        { ch: 'Form website', day: 'Kam', note: 'Mengirim datanya' },
        { ch: 'Email', day: 'Jum', note: 'Mengonfirmasi kunjungan' },
      ],
      nextLabel: 'Berikutnya',
      next: 'Kunjungan Sabtu, 10.00',
    },
    pills: ['WhatsApp', 'Chat website', 'Media sosial', 'Email'],
    laneCaption: 'Satu pelanggan, satu riwayat',
    anchor: { tag: 'WhatsApp', msg: 'Halo, bisa booking kunjungan hari Sabtu?' },
  },

  assistant: {
    h2: 'Chatbot WhatsApp yang dijalankan tim kami',
    items: [
      { t: 'Menjawab pertanyaan umum', d: 'Dari jawaban yang Anda setujui. Tidak mengarang.' },
      { t: 'Follow-up terjadwal', d: 'Sapaan saat lead diam, tidak di malam hari.' },
      { t: 'Penawaran terjadwal', d: 'Penawaran yang pas, di waktu pilihan Anda.' },
      { t: 'Membantu booking', d: 'Cek kalender, konfirmasi, dan ingatkan.' },
      { t: 'Serah terima ke tim Anda', d: 'Soal harga dan komplain, lengkap dengan ringkasan.' },
    ],
    note: 'Ia menyebut dirinya otomatis saat ditanya. Tidak pernah menawar atau menutup penjualan. Itu tetap di tangan Anda.',
    laneCaption: 'Membalas dalam hitungan detik',
    anchor: { tag: 'Asisten', msg: 'Bisa! Sabtu jam 10.00 masih kosong. Mau saya tahan slotnya?' },
  },

  funnel: {
    h2: 'Follow up customer dari chat pertama sampai booking',
    lead: 'Ikuti satu pertanyaan pelanggan menuruni funnel. Tahapannya kami sesuaikan dengan proses penjualan Anda, dan setiap langkah kami tangani, catat, serta tunjukkan kepada Anda.',
    step: 'Langkah',
    stages: [
      { t: 'Pertanyaan masuk', d: 'Dari WhatsApp, website, media sosial, atau email. Tersimpan begitu masuk.', tag: 'WhatsApp', msg: 'Halo, bisa booking kunjungan hari Sabtu?' },
      { t: 'Dibalas seketika', d: 'Asisten menjawab dalam hitungan detik, jam berapa pun.', tag: 'Asisten', msg: 'Dengan senang hati! Layanan apa yang Kakak cari?' },
      { t: 'Dikualifikasi', d: 'Beberapa pertanyaan ringan mencari tahu kebutuhan mereka dan apakah cocok.', tag: 'Terkualifikasi', msg: 'Kunjungan pertama, facial, Sabtu.' },
      { t: 'Terjadwal', d: 'Jadwal masuk ke kalender Anda. Pelanggan menerima konfirmasi dan pengingat.', tag: 'Terjadwal', msg: 'Sabtu 10.00 ✓' },
      { t: 'Ditindaklanjuti', d: 'Kami mengejar yang tidak hadir atau diam, sampai ada jawaban ya atau tidak yang jelas.', tag: 'Follow-up', msg: 'Terima kasih sudah datang! Bagaimana kunjungannya?' },
    ],
  },

  process: {
    eyebrow: 'Cara kerja kami',
    h2: 'Kami membangunnya mengikuti bisnis Anda, bukan sebaliknya',
    lead: 'Tidak ada paket baku. Kami pelajari cara Anda berjualan, siapkan agar cocok, dan tetap menjalankannya bersama Anda.',
    steps: [
      { t: 'Memahami cara kerja Anda', d: 'Kami petakan cara pertanyaan ditangani sekarang.', tag: 'Mulai dalam hitungan hari' },
      { t: 'Membangun sesuai kebutuhan', d: 'Kami siapkan channel, jawaban, follow-up, dan booking sesuai layanan Anda.', tag: 'Dibuat sesuai bisnis' },
      { t: 'Berjalan bersama tim Anda', d: 'Kami mulai bersama tim Anda. Anda melihat setiap chat.', tag: 'Bersama tim Anda' },
      { t: 'Terus disempurnakan', d: 'Kami tinjau pertanyaan pelanggan dan menyesuaikan saat bisnis berubah.', tag: 'Review rutin' },
    ],
    rolesTitle: 'Siapa mengerjakan apa',
    we: { t: 'Kami', sub: 'Ditangani tim kami', items: ['Menyiapkan channel, jawaban, aturan booking', 'Menjalankan chat sehari-hari', 'Satu kontak tetap untuk Anda', 'Review rutin, perbaikan berkelanjutan'] },
    you: { t: 'Anda', sub: 'Tetap di tangan Anda', items: ['Menyetujui jawaban dan penawaran', 'Menangani harga, menutup penjualan', 'Menjaga hubungan dengan pelanggan', 'Memberi tahu kami saat ada perubahan'] },
    tailorTitle: 'Yang kami sesuaikan dengan bisnis Anda',
    tailor: ['Layanan dan harga', 'Jam buka dan jam tenang', 'Aturan booking dan kalender', 'Gaya dan bahasa', 'Waktu follow-up', 'Penawaran dan promo', 'Tahap pipeline', 'Aturan serah terima'],
  },

  team: {
    h2: 'Bagian dari tim Anda, bukan tool lain yang harus diurus',
    notsTitle: 'Yang bukan kami',
    nots: [
      'Chatbot yang harus Anda atur sendiri.',
      'Lisensi CRM.',
      'Dashboard yang harus Anda buka dan jalankan sendiri.',
      'Agensi iklan yang menyerahkan leads lalu menghilang.',
    ],
    we: 'Kami hadir di dalam percakapan pelanggan Anda dan bertahan sampai setiap lead terjadwal dan di-follow-up. Anda memegang hubungan dan penutupan.',
    storiesTitle: 'Dua cara bisnis datang kepada kami',
    stories: [
      { t: 'Anda beriklan', d: 'Anda membayar setiap klik. Kami membalas seketika dan menjadwalkan mereka.' },
      { t: 'Pelanggan datang dari mana-mana', d: 'Pelanggan sudah chat Anda. Kami follow-up sebelum mereka dingin.' },
    ],
  },

  faq: {
    h2: 'Pertanyaan yang sering kami terima',
    sub: 'Jawaban singkatnya ada di sini. Untuk hal lain, tanyakan langsung kepada kami.',
    ask: 'Ajukan pertanyaan',
    talk: 'Lebih suka bicara? Jadwalkan discovery call',
    items: [
      { q: 'Qustomer itu software atau layanan?', a: 'Layanan. Anda tidak membeli software atau belajar tool baru. Kami menyiapkan sistem untuk bisnis Anda dan menjalankan percakapan pelanggan bersama Anda.' },
      { q: 'Apakah ini jasa chatbot WhatsApp?', a: 'Chatbot adalah salah satu bagiannya. Asisten kami menjawab pertanyaan umum dari informasi yang Anda setujui, lalu tim kami menyiapkan, menjalankan, dan melakukan follow up leads Anda setiap hari.' },
      { q: 'Apa bedanya dengan aplikasi CRM WhatsApp?', a: 'CRM adalah software yang harus diisi dan dijalankan tim Anda. Di Qustomer, Anda mendapat catatan pelanggan sekaligus orang yang mengerjakannya: balasan, follow up, dan booking ditangani bersama Anda.' },
      { q: 'Cocok untuk bisnis apa?', a: 'Bisnis jasa di Indonesia yang penjualannya diawali percakapan: klinik kecantikan dan wellness, properti, kursus dan sekolah, serta jasa rumah dan profesional.' },
      { q: 'Bisakah disesuaikan dengan proses bisnis kami?', a: 'Bisa, itulah tugas kami. Kami mulai dari cara Anda bekerja saat ini, lalu menyiapkan channel, jawaban, jadwal, dan aturan serah terima agar cocok. Jika ada yang tidak pas, kami ubah pengaturannya, bukan proses Anda.' },
      { q: 'Channel apa saja yang didukung?', a: 'WhatsApp adalah channel utama kami, lewat WhatsApp Business Platform resmi. Form dan chat website, media sosial, dan email disimpan ke catatan pelanggan yang sama.' },
      { q: 'Apakah asisten akan mengatakan hal yang belum saya setujui?', a: 'Tidak. Asisten hanya menjawab dari informasi yang Anda setujui, seperti layanan, jam buka, dan FAQ. Jika tidak tahu, ia meneruskan ke tim Anda, bukan menebak.' },
      { q: 'Bisakah pelanggan bicara dengan orang sungguhan?', a: 'Kapan saja. Pelanggan bisa meminta orang, dan asisten juga menyerahkan percakapan saat ada negosiasi harga, komplain, atau hal yang tidak ia yakini. Tim Anda menerima ringkasan chat.' },
      { q: 'Bahasa apa yang didukung?', a: 'Bahasa Indonesia dan English.' },
      { q: 'Apa yang saya perlukan untuk memulai?', a: 'Sebuah percakapan. Kami melihat bagaimana pertanyaan pelanggan Anda ditangani saat ini, menunjukkan apa yang terlewat, lalu merencanakan langkahnya.' },
    ],
  },

  finalCta: {
    h2: 'Lihat apa yang lolos dari chat Anda',
    p: 'Ceritakan dari mana pertanyaan pelanggan Anda datang. Kami lihat bagaimana semuanya ditangani sekarang, dan tunjukkan apa yang terlewat.',
    button: 'Jadwalkan discovery call',
    note: 'Tanpa pitch. Hanya ngobrol.',
  },

  services: {
    metaTitle: 'Layanan Kami: Penanganan Leads & Chat Pelanggan | Qustomer',
    metaDescription: 'Semua yang Qustomer siapkan dan jalankan untuk Anda: satu catatan pelanggan, balasan instan, kualifikasi, booking, follow-up, dan serah terima ke tim Anda.',
    label: 'Layanan kami',
    eyebrow: 'Layanan kami',
    h1: 'Semua yang kami siapkan dan jalankan untuk Anda',
    lead: 'Dari pesan pertama sampai follow-up setelah kunjungan. Setiap bagian kami bangun sesuai cara kerja Anda, lalu kami jalankan bersama Anda.',
    pointsLabel: 'Yang kami tangani',
    groups: [
      { t: 'Tangkap setiap pertanyaan', d: 'Tidak ada yang hilang di antara channel.', points: ['WhatsApp lewat WhatsApp Business Platform resmi', 'Chat dan form website, media sosial, dan email disimpan di tempat yang sama', 'Satu catatan pelanggan dengan riwayat lengkap lintas channel'], vis: ['WhatsApp', 'Website', 'Media sosial', 'Email', 'Satu catatan pelanggan'] },
      { t: 'Balas dalam hitungan detik', d: 'Pelanggan dijawab saat mereka masih tertarik.', points: ['Jawaban disusun bersama Anda dan disetujui Anda, tidak mengarang', 'Harga, jam buka, lokasi, cara kerja, kapan pun', 'Bahasa Indonesia dan English'], vis: ['Halo, Sabtu buka tidak?', 'Buka! 09.00 sampai 17.00. Mau saya buatkan jadwal?', 'Dibalas dalam detik'] },
      { t: 'Kualifikasi lead', d: 'Tim Anda berbicara dengan orang yang cocok.', points: ['Beberapa pertanyaan natural tentang kebutuhan mereka', 'Lead diberi label sesuai kriteria Anda sendiri', 'Tahapan mengikuti proses penjualan Anda'], vis: ['Halo, saya mau kunjungan pertama.', 'Layanan: facial', 'Kapan: Sabtu ini', 'Kunjungan pertama: ya', 'Terkualifikasi'] },
      { t: 'Booking jadwal', d: 'Dari "tertarik" sampai ada jam di kalender Anda.', points: ['Memeriksa kalender dan menawarkan slot yang kosong', 'Konfirmasi dan pengingat sebelum kunjungan', 'Ganti jadwal diurus di chat yang sama'], vis: ['Sabtu', '10.00', '11.00', '13.00', 'Terjadwal ✓'] },
      { t: 'Follow-up sampai ada jawaban jelas', d: 'Lead yang diam dan no-show tidak hilang begitu saja.', points: ['Pengingat dengan waktu pilihan Anda, tidak di luar jam tenang', 'Pemulihan no-show dan sapaan setelah kunjungan', 'Pesan win-back dan penawaran sesuai jadwal Anda'], vis: ['Hari 1', 'Terima kasih sudah bertanya! Mau pilih jadwal?', 'Hari 3', 'Masih tertarik? Sabtu masih kosong.', 'Ya, jam 10.00 ya!'] },
      { t: 'Serahkan ke tim Anda', d: 'Manusia mengambil alih saat itu penting.', points: ['Soal harga, komplain, dan topik sensitif diteruskan ke orang', 'Serah terima disertai ringkasan chat', 'Pelanggan bisa minta bicara dengan orang kapan saja'], vis: ['Bisa dapat diskon?', 'Diteruskan ke tim Anda', 'Menanyakan harga', 'Ringkasan chat dilampirkan'] },
      { t: 'Lihat apa yang terjadi', d: 'Anda tahu posisi setiap lead.', points: ['Tampilan funnel: pertanyaan, dibalas, terkualifikasi, booking, follow-up', 'Riwayat percakapan lengkap per pelanggan', 'Review berkala atas pertanyaan pelanggan dan titik lead berhenti'], vis: ['Pertanyaan', 'Dibalas', 'Terkualifikasi', 'Terjadwal', 'Di-follow-up'] },
      { t: 'Dibangun dan dijalankan bersama Anda', d: 'Tim, bukan tools yang harus Anda kelola.', points: ['Kami pelajari cara Anda menjual dan menyiapkan semuanya agar cocok', 'Kami mulai bersama tim Anda, bukan menggantikannya', 'Kami terus menyesuaikan skrip, waktu, dan penawaran mengikuti bisnis Anda'], vis: ['Pelajari', 'Bangun', 'Luncurkan', 'Perbaiki'] },
    ],
    notTitle: 'Yang tidak kami lakukan',
    nots: [
      'Menawar harga atau menutup penjualan. Itu tetap di tangan Anda.',
      'Memberi penawaran harga yang mengikat.',
      'Berpura-pura jadi manusia. Asisten menyebut dirinya otomatis saat ditanya.',
    ],
    industriesTitle: 'Cocok untuk',
    industriesLead: 'Dibuat untuk bisnis jasa yang penjualannya diawali percakapan.',
    industries: [
      { t: 'Klinik dan wellness', d: 'Pertanyaan soal perawatan, kunjungan pertama, dan perawatan lanjutan.' },
      { t: 'Properti', d: 'Permintaan viewing dan calon pembeli yang diam setelah kunjungan pertama.' },
      { t: 'Pendidikan dan kursus', d: 'Pertanyaan soal program, kelas percobaan, dan pendaftaran.' },
      { t: 'Jasa rumah dan profesional', d: 'Permintaan penawaran, survei lokasi, dan konsultasi.' },
    ],
    ctaTitle: 'Belum yakin apa yang Anda butuhkan?',
    ctaP: 'Ceritakan dari mana pertanyaan pelanggan masuk. Kami lihat cara penanganannya sekarang dan sarankan apa yang disiapkan lebih dulu.',
  },

  book: {
    metaTitle: 'Jadwalkan Discovery Call | Qustomer',
    metaDescription: 'Pilih waktu untuk discovery call dengan tim Qustomer. Kami melihat bagaimana pertanyaan pelanggan Anda dari WhatsApp, website, sosial media, dan email ditangani saat ini.',
    label: 'Jadwalkan discovery call',
    eyebrow: 'Discovery call',
    h1: 'Jadwalkan discovery call',
    lead: 'Pilih waktu yang cocok untuk Anda. Kami akan melihat bagaimana pertanyaan pelanggan Anda ditangani saat ini dan menunjukkan apa yang terlewat.',
    coverTitle: 'Yang akan kita bahas',
    cover: [
      'Dari mana pertanyaan pelanggan datang: WhatsApp, website, media sosial, dan email',
      'Siapa yang membalas, seberapa cepat, dan di mana leads sering terlewat',
      'Bagaimana follow-up dan booking berjalan sekarang',
      'Langkah berikutnya yang masuk akal untuk bisnis Anda',
    ],
    bringTitle: 'Yang perlu disiapkan',
    bring: 'Gambaran singkat bisnis Anda, serta satu atau dua percakapan pelanggan yang menurut Anda kurang tertangani.',
    note: 'Tanpa pitch. Hanya ngobrol.',
    calTitle: 'Pilih waktu',
    loading: 'Memuat kalender\u2026',
    fallback: 'Kalender tidak muncul?',
    openCal: 'Buka di tab baru',
    emailPrefix: 'Lebih suka menulis kepada kami?',
  },

  footer: {
    tagline: 'Tim yang menangani leads dan chat pelanggan Anda, disesuaikan dengan cara kerja bisnis Anda.',
    rights: 'Seluruh hak cipta dilindungi.',
    login: 'Login tim',
    cols: [
      {
        title: 'Layanan kami',
        links: [
          { label: 'Semua layanan kami', href: '/id/layanan-kami' },
          { label: 'Manajemen leads WhatsApp', href: '/id/manajemen-leads-whatsapp' },
          { label: 'Follow-up leads otomatis', href: '/id/follow-up-leads' },
          { label: 'Booking janji via WhatsApp', href: '/id/booking-via-whatsapp' },
          { label: 'Setup WhatsApp Business API', href: '/id/whatsapp-business-api' },
        ],
      },
      {
        title: 'Untuk siapa',
        links: [
          { label: 'Klinik kecantikan dan wellness', href: '/id/industri/kecantikan-wellness' },
          { label: 'Pendidikan dan kursus', href: '/id/industri/pendidikan' },
          { label: 'Panduan kecepatan respons leads', href: '/id/panduan/kecepatan-respons-leads' },
          { label: 'Panduan follow up lewat WA', href: '/id/panduan/cara-follow-up-customer-lewat-wa' },
        ],
      },
      {
        title: 'Perusahaan',
        links: [
          { label: 'Kebijakan privasi', href: '/id/privasi' },
          { label: 'Syarat layanan', href: '/id/syarat' },
        ],
      },
    ],
  },

  notFound: { title: 'Halaman tidak ditemukan', back: 'Kembali ke beranda' },
};
