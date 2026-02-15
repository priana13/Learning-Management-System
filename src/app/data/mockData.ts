// Mock data untuk demonstrasi
export interface User {
  id: string;
  name: string;
  email: string;
  position: string;
  avatar?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  totalLessons: number;
  completedLessons: number;
  status: 'active' | 'completed' | 'locked' | 'available';
  category: string;
  startDate?: string;
  endDate?: string;
  progress: number;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  day: number;
  type: 'text' | 'video' | 'audio' | 'pdf';
  content: string;
  videoUrl?: string;
  audioUrl?: string;
  pdfUrl?: string;
  duration: string;
  isLocked: boolean;
  isCompleted: boolean;
  scheduledDate?: string;
}

export interface Question {
  id: string;
  lessonId: string;
  type: 'multiple-choice' | 'true-false' | 'essay';
  question: string;
  options?: string[];
  correctAnswer?: string;
  userAnswer?: string;
  points: number;
}

export interface QuizResult {
  id: string;
  lessonId: string;
  score: number;
  maxScore: number;
  completedAt: string;
  answers: {
    questionId: string;
    answer: string;
    isCorrect?: boolean;
  }[];
}

export interface Certificate {
  id: string;
  moduleId: string;
  moduleName: string;
  issuedDate: string;
  score: number;
  certificateNumber: string;
}

export interface Announcement {
  id: string;
  title: string;
  description: string;
  image?: string;
  type: 'info' | 'event' | 'training';
  date: string;
}

// Current user
export const currentUser: User = {
  id: '1',
  name: 'Budi Santoso',
  email: 'budi.santoso@perusahaan.com',
  position: 'Marketing Manager',
};

// My modules (assigned by admin)
export const myModules: Module[] = [
  {
    id: '1',
    title: 'Digital Marketing Fundamentals',
    description: 'Pelajari dasar-dasar pemasaran digital untuk meningkatkan brand awareness dan customer engagement.',
    duration: '30 hari',
    totalLessons: 30,
    completedLessons: 12,
    status: 'active',
    category: 'Marketing',
    startDate: '2026-01-15',
    progress: 40,
  },
  {
    id: '2',
    title: 'Leadership & Management',
    description: 'Kembangkan kemampuan kepemimpinan dan manajemen tim yang efektif.',
    duration: '21 hari',
    totalLessons: 21,
    completedLessons: 21,
    status: 'completed',
    category: 'Leadership',
    startDate: '2025-12-01',
    endDate: '2025-12-21',
    progress: 100,
  },
];

// Available modules (can be enrolled)
export const availableModules: Module[] = [
  {
    id: '3',
    title: 'Data Analytics for Business',
    description: 'Analisis data untuk pengambilan keputusan bisnis yang lebih baik.',
    duration: '25 hari',
    totalLessons: 25,
    completedLessons: 0,
    status: 'available',
    category: 'Data Science',
    progress: 0,
  },
  {
    id: '4',
    title: 'Effective Communication Skills',
    description: 'Tingkatkan kemampuan komunikasi interpersonal dan presentasi.',
    duration: '15 hari',
    totalLessons: 15,
    completedLessons: 0,
    status: 'available',
    category: 'Soft Skills',
    progress: 0,
  },
  {
    id: '5',
    title: 'Project Management Professional',
    description: 'Manajemen proyek modern dengan metodologi Agile dan Scrum.',
    duration: '45 hari',
    totalLessons: 45,
    completedLessons: 0,
    status: 'available',
    category: 'Project Management',
    progress: 0,
  },
];

// Lessons for module 1
export const lessons: Lesson[] = [
  {
    id: '1-1',
    moduleId: '1',
    title: 'Introduction to Digital Marketing',
    day: 1,
    type: 'video',
    content: 'Pengenalan konsep dasar digital marketing dan mengapa penting di era modern.',
    videoUrl: 'https://example.com/video1.mp4',
    duration: '15 menit',
    isLocked: false,
    isCompleted: true,
    scheduledDate: '2026-01-15',
  },
  {
    id: '1-2',
    moduleId: '1',
    title: 'Understanding Your Target Audience',
    day: 2,
    type: 'text',
    content: 'Memahami target audiens adalah kunci kesuksesan dalam digital marketing. Dalam materi ini, kita akan belajar cara mengidentifikasi, menganalisis, dan memahami karakteristik target audiens Anda.\n\n## Mengapa Target Audience Penting?\n\nTarget audience adalah kelompok spesifik konsumen yang paling mungkin tertarik dengan produk atau layanan Anda. Memahami mereka membantu Anda:\n\n1. Membuat pesan marketing yang lebih relevan\n2. Mengoptimalkan budget marketing\n3. Meningkatkan conversion rate\n4. Membangun loyalitas pelanggan\n\n## Cara Mengidentifikasi Target Audience\n\n**Demographics**: Usia, jenis kelamin, lokasi, pendapatan, pendidikan\n**Psychographics**: Minat, nilai, gaya hidup, kepribadian\n**Behavior**: Kebiasaan belanja, loyalitas brand, usage rate\n\n## Membuat Buyer Persona\n\nBuyer persona adalah representasi semi-fiksi dari customer ideal Anda berdasarkan data dan riset. Contoh:\n\n**Persona: Digital Marketing Manager Maya**\n- Usia: 28-35 tahun\n- Pekerjaan: Marketing Manager di perusahaan teknologi\n- Goals: Meningkatkan brand awareness dan lead generation\n- Challenges: Budget terbatas, perlu ROI yang jelas\n- Preferred channels: LinkedIn, Google, Email\n\n## Kesimpulan\n\nMemahami target audience adalah fondasi strategi digital marketing yang sukses. Investasikan waktu untuk riset dan analisis yang mendalam.',
    duration: '20 menit',
    isLocked: false,
    isCompleted: true,
    scheduledDate: '2026-01-16',
  },
  {
    id: '1-3',
    moduleId: '1',
    title: 'Social Media Marketing Strategy',
    day: 3,
    type: 'video',
    content: 'Strategi pemasaran media sosial yang efektif untuk berbagai platform.',
    videoUrl: 'https://example.com/video3.mp4',
    duration: '25 menit',
    isLocked: false,
    isCompleted: true,
    scheduledDate: '2026-01-17',
  },
  {
    id: '1-4',
    moduleId: '1',
    title: 'Content Marketing Basics',
    day: 4,
    type: 'text',
    content: 'Content marketing adalah pendekatan strategis untuk membuat dan mendistribusikan konten yang valuable, relevan, dan konsisten untuk menarik dan mempertahankan audiens.',
    duration: '18 menit',
    isLocked: false,
    isCompleted: false,
    scheduledDate: '2026-02-15',
  },
  {
    id: '1-5',
    moduleId: '1',
    title: 'Email Marketing Fundamentals',
    day: 5,
    type: 'video',
    content: 'Dasar-dasar email marketing dan cara membangun kampanye yang efektif.',
    videoUrl: 'https://example.com/video5.mp4',
    duration: '22 menit',
    isLocked: true,
    isCompleted: false,
    scheduledDate: '2026-02-16',
  },
];

// Questions for lessons
export const questions: Question[] = [
  {
    id: 'q1-1',
    lessonId: '1-1',
    type: 'multiple-choice',
    question: 'Apa definisi dari Digital Marketing?',
    options: [
      'Pemasaran menggunakan media cetak',
      'Pemasaran menggunakan platform dan teknologi digital',
      'Pemasaran door to door',
      'Pemasaran melalui telepon',
    ],
    correctAnswer: 'Pemasaran menggunakan platform dan teknologi digital',
    points: 10,
  },
  {
    id: 'q1-2',
    lessonId: '1-1',
    type: 'true-false',
    question: 'Digital marketing hanya efektif untuk produk teknologi.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    points: 5,
  },
  {
    id: 'q1-3',
    lessonId: '1-1',
    type: 'essay',
    question: 'Jelaskan mengapa digital marketing penting untuk bisnis di era modern? (Minimal 100 kata)',
    points: 15,
  },
  // Questions for lesson 1-2
  {
    id: 'q1-2-1',
    lessonId: '1-2',
    type: 'multiple-choice',
    question: 'Apa yang dimaksud dengan "Target Audience"?',
    options: [
      'Kelompok spesifik konsumen yang paling mungkin tertarik dengan produk atau layanan Anda',
      'Semua orang di dunia yang membeli produk',
      'Kompetitor bisnis Anda',
      'Tim internal perusahaan Anda',
    ],
    correctAnswer: 'Kelompok spesifik konsumen yang paling mungkin tertarik dengan produk atau layanan Anda',
    points: 10,
  },
  {
    id: 'q1-2-2',
    lessonId: '1-2',
    type: 'true-false',
    question: 'Demographics meliputi usia, jenis kelamin, lokasi, pendapatan, dan pendidikan.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    points: 5,
  },
  {
    id: 'q1-2-3',
    lessonId: '1-2',
    type: 'multiple-choice',
    question: 'Apa yang dimaksud dengan "Buyer Persona"?',
    options: [
      'Nama customer yang membeli produk',
      'Representasi semi-fiksi dari customer ideal berdasarkan data dan riset',
      'Jumlah pembeli dalam sebulan',
      'Platform e-commerce yang digunakan',
    ],
    correctAnswer: 'Representasi semi-fiksi dari customer ideal berdasarkan data dan riset',
    points: 10,
  },
  {
    id: 'q1-2-4',
    lessonId: '1-2',
    type: 'essay',
    question: 'Buatlah buyer persona untuk produk atau layanan pilihan Anda. Jelaskan karakteristik demographics, psychographics, dan behavior dari persona tersebut.',
    points: 15,
  },
  // Questions for lesson 1-3
  {
    id: 'q1-3-1',
    lessonId: '1-3',
    type: 'multiple-choice',
    question: 'Platform media sosial mana yang paling efektif untuk B2B marketing?',
    options: [
      'TikTok',
      'Instagram',
      'LinkedIn',
      'Snapchat',
    ],
    correctAnswer: 'LinkedIn',
    points: 10,
  },
  {
    id: 'q1-3-2',
    lessonId: '1-3',
    type: 'true-false',
    question: 'Konsistensi posting di media sosial tidak mempengaruhi engagement rate.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    points: 5,
  },
  {
    id: 'q1-3-3',
    lessonId: '1-3',
    type: 'multiple-choice',
    question: 'Apa metrik terpenting untuk mengukur keberhasilan media sosial marketing?',
    options: [
      'Jumlah followers saja',
      'Engagement rate, reach, dan conversion',
      'Jumlah likes saja',
      'Frekuensi posting',
    ],
    correctAnswer: 'Engagement rate, reach, dan conversion',
    points: 10,
  },
  {
    id: 'q1-3-4',
    lessonId: '1-3',
    type: 'essay',
    question: 'Buat strategi media sosial marketing untuk produk atau jasa Anda meliputi: platform yang dipilih, konten yang akan dibuat, dan frekuensi posting.',
    points: 15,
  },
  // Questions for lesson 1-4
  {
    id: 'q1-4-1',
    lessonId: '1-4',
    type: 'multiple-choice',
    question: 'Content marketing fokus pada apa?',
    options: [
      'Menjual produk secara langsung',
      'Membuat dan mendistribusikan konten yang valuable, relevan, dan konsisten',
      'Iklan berbayar di Google',
      'Email blasting kepada semua orang',
    ],
    correctAnswer: 'Membuat dan mendistribusikan konten yang valuable, relevan, dan konsisten',
    points: 10,
  },
  {
    id: 'q1-4-2',
    lessonId: '1-4',
    type: 'true-false',
    question: 'Content marketing memberikan hasil yang cepat dalam waktu singkat.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    points: 5,
  },
  {
    id: 'q1-4-3',
    lessonId: '1-4',
    type: 'multiple-choice',
    question: 'Jenis konten mana yang paling baik untuk membangun authority?',
    options: [
      'Meme yang lucu',
      'Artikel mendalam, whitepaper, dan case studies',
      'Konten promosi setiap hari',
      'Video pendek yang tidak informatif',
    ],
    correctAnswer: 'Artikel mendalam, whitepaper, dan case studies',
    points: 10,
  },
  {
    id: 'q1-4-4',
    lessonId: '1-4',
    type: 'essay',
    question: 'Rancang content calendar 3 bulan untuk brand Anda dengan minimal 5 jenis konten berbeda dan tujuan dari setiap konten tersebut.',
    points: 15,
  },
  // Questions for lesson 1-5
  {
    id: 'q1-5-1',
    lessonId: '1-5',
    type: 'multiple-choice',
    question: 'Apa keuntungan utama email marketing dibandingkan social media?',
    options: [
      'Email marketing lebih baru',
      'ROI yang lebih tinggi dan kontrol penuh atas subscriber list',
      'Tidak perlu konten yang berkualitas',
      'Bisa mengirim spam tanpa konsekuensi',
    ],
    correctAnswer: 'ROI yang lebih tinggi dan kontrol penuh atas subscriber list',
    points: 10,
  },
  {
    id: 'q1-5-2',
    lessonId: '1-5',
    type: 'true-false',
    question: 'Subject line email tidak mempengaruhi open rate.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    points: 5,
  },
  {
    id: 'q1-5-3',
    lessonId: '1-5',
    type: 'multiple-choice',
    question: 'Berapa waktu terbaik untuk mengirim email marketing?',
    options: [
      'Tengah malam',
      'Tergantung target audience Anda dan dilakukan A/B testing',
      'Jumat sore',
      'Waktu tidak penting',
    ],
    correctAnswer: 'Tergantung target audience Anda dan dilakukan A/B testing',
    points: 10,
  },
  {
    id: 'q1-5-4',
    lessonId: '1-5',
    type: 'essay',
    question: 'Buat copy email marketing untuk campaign launching produk baru Anda. Sertakan subject line yang menarik, greeting, body, call-to-action, dan closing.',
    points: 15,
  },
];

// Certificates
export const certificates: Certificate[] = [
  {
    id: 'cert-1',
    moduleId: '2',
    moduleName: 'Leadership & Management',
    issuedDate: '2025-12-21',
    score: 92,
    certificateNumber: 'CERT-2025-LM-001234',
  },
];

// Announcements
export const announcements: Announcement[] = [
  {
    id: '1',
    title: 'Pelatihan Leadership Offline',
    description: 'Ikuti workshop leadership 2 hari di Jakarta Convention Center',
    type: 'training',
    date: '2026-03-15',
  },
  {
    id: '2',
    title: 'Company Gathering 2026',
    description: 'Acara gathering tahunan perusahaan di Bali',
    type: 'event',
    date: '2026-04-20',
  },
  {
    id: '3',
    title: 'Kebijakan Baru: Work From Home',
    description: 'Pengumuman kebijakan WFH yang baru mulai berlaku Maret 2026',
    type: 'info',
    date: '2026-03-01',
  },
];

// Quiz results history
export const quizResults: QuizResult[] = [
  {
    id: 'qr-1',
    lessonId: '1-1',
    score: 25,
    maxScore: 30,
    completedAt: '2026-01-15T14:30:00',
    answers: [],
  },
  {
    id: 'qr-2',
    lessonId: '1-2',
    score: 28,
    maxScore: 30,
    completedAt: '2026-01-16T09:15:00',
    answers: [],
  },
  {
    id: 'qr-3',
    lessonId: '1-3',
    score: 30,
    maxScore: 30,
    completedAt: '2026-01-17T16:45:00',
    answers: [],
  },
];
