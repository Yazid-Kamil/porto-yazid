export type ArtworkPlateVariant =
  | 'waveform-study'
  | 'orbital-typography'
  | 'prussian-grid'
  | 'chromatic-spectrum'
  | 'bauhaus-clock'
  | 'kinetic-blueprint';

export type ProjectCategory =
  | 'All work'
  | '3D & Spatial'
  | 'Motion & Film'
  | 'Brand & Print'
  | 'Interactive Web'
  | 'Audio & Kinetic';

export interface SpaceCardItem {
  id: string;
  label: string;
  discipline: string;
  projectId: string;
  note: string;
  imageSrc?: string;
  plateVariant?: ArtworkPlateVariant;
  aspectWidth: number;
  aspectHeight: number;
  baseWidth: number;
}

export interface ProjectPiece {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All work'>;
  year: string;
  client: string;
  durationOrFormat: string;
  summary: string;
  deliverables: string[];
  tools: string[];
  imageSrc?: string;
  plateVariant?: ArtworkPlateVariant;
  aspectClass: 'aspect-[16/9]' | 'aspect-[4/3]' | 'aspect-square' | 'aspect-[3/4]';
  featuredSpan?: boolean;
  externalUrl?: string;
}

export interface EngineeringProject {
  id: string;
  name: string;
  kind: string;
  year: string;
  accent: string;
  about: string;
  architecture: string;
  stack: string[];
  metrics: string;
  repoUrl: string;
  liveUrl?: string;
}

export interface SkillGroup {
  title: string;
  items: { name: string; level: string }[];
}

export interface ExperienceItem {
  meta: string;
  title: string;
  org: string;
  about: string;
  highlights?: string[];
  stack: string[];
}

export interface EducationItem {
  period: string;
  institution: string;
  program: string;
  location: string;
}

export interface ChapterItem {
  roman: string;
  chapterLabel: string;
  title: string;
  body: string;
}

export const STUDIO_INFO = {
  brand: 'Yazid Kamil',
  creator: 'Yazid Kamil',
  role: 'Fresh Graduate S1 Teknologi Informasi · Web, Mobile, IoT & System Engineer',
  tagline:
    'Fresh Graduate Teknologi Informasi Universitas Darma Persada dengan IPK 3.64 yang memiliki pengalaman magang sebagai pengembang web dan system engineer di industri manufaktur serta IT solutions. Memiliki keahlian dalam pengembangan web, mobile, serta perancangan sistem Internet of Things (IoT), didukung pemecahan masalah, manajemen waktu, dan kerja tim untuk memberikan solusi teknologi yang handal dan responsif.',
  address: 'Jl. Rorotan III RT 10/010 NO.06, Jakarta Utara',
  location: 'Jakarta Utara, Indonesia · WIB (UTC+7)',
  since: '2022',
  gpa: '3.64 / 4.00',
  university: 'Universitas Darma Persada',
  email: 'yazidkamil04@gmail.com',
  cvUrl: '/assets/aistudio/CV_Yazid_Kamil_340a70ec.pdf',
  socials: [
    { label: 'Email', href: 'mailto:yazidkamil04@gmail.com' },
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
  ],
};

export const GENERATED_IMAGES = {
  monolith: '/src/assets/images/art_kinetic_monolith_1797238063869.jpg',
  sculpture: '/src/assets/images/art_sound_sculpture_1797238065166.jpg',
  poster: '/src/assets/images/art_editorial_poster_1797238065031.jpg',
  motionFrame: '/src/assets/images/art_motion_frame_1797238064319.jpg',
  artifact3d: '/src/assets/images/art_3d_artifact_1797238065541.jpg',
  portrait: '/src/assets/images/art_portrait_studio_1797238066257.jpg',
};

export type CertificateCategory =
  | 'All'
  | 'Security & Compliance'
  | 'Networking & Systems'
  | 'Data & Visualization';

export interface CertificateRecord {
  id: string;
  title: string;
  issuer: string;
  issuerCode: string;
  category: Exclude<CertificateCategory, 'All'>;
  issuedDate: string;
  validUntil: string;
  credentialId?: string;
  hoursOrScore: string;
  summary: string;
  competencies: string[];
  imageUrl: string;
  pdfUrl: string;
  accentColor: string;
  aspectWidth: number;
  aspectHeight: number;
  baseWidth: number;
}

export const CERTIFICATES: CertificateRecord[] = [
  {
    id: 'cert-dashgrid-powerbi',
    title: 'PowerBI Training: Dashboard Visualisasi Data Pemantauan Penerapan SNI',
    issuer: 'DashGrid',
    issuerCode: 'DASHGRID · POWER BI',
    category: 'Data & Visualization',
    issuedDate: '30 Nov 2026',
    validUntil: 'No Expiration',
    hoursOrScore: 'Certificate of Completion',
    summary:
      'Certificate of Completion atas penyelesaian pelatihan Power BI dengan topik "Dashboard Visualisasi Data Pemantauan Penerapan SNI" yang diselenggarakan oleh DashGrid pada 30 November 2026 dan ditandatangani oleh Dony Martha Ajie (Founder DashGrid).',
    competencies: [
      'Microsoft Power BI',
      'SNI Monitoring Dashboards',
      'Data Visualization',
      'KPI Reporting',
    ],
    imageUrl: '/assets/aistudio/Yazid_Kamil_Certificate_PowerBI_Training-DashGrid_page-0001_a8cfad86.jpg',
    pdfUrl: '/assets/aistudio/Yazid_Kamil_Certificate_PowerBI_Training-DashGrid_f789312c.pdf',
    accentColor: '#E5A93C',
    aspectWidth: 4,
    aspectHeight: 3,
    baseWidth: 215,
  },
  {
    id: 'cert-bsn-pdp',
    title: 'Pemahaman Pelindungan Data Pribadi Pasca PP 33/2026 di Lingkungan BSN',
    issuer: 'Badan Standardisasi Nasional (BSN)',
    issuerCode: 'BSN · PDP PP 33/2026',
    category: 'Security & Compliance',
    issuedDate: '10 Nov 2026',
    validUntil: 'No Expiration',
    credentialId: '0019/DLI/BSN/VIII/2026',
    hoursOrScore: '3 Jam Pelajaran (JP)',
    summary:
      'Sertifikat partisipasi kegiatan Knowledge Sharing "Pemahaman Pelindungan Data Pribadi Pasca PP 33/2026 di Lingkungan BSN" yang diselenggarakan oleh Perpustakaan Badan Standardisasi Nasional pada 10 November 2026 dan disahkan oleh Kepala Pusat Data dan Informasi BSN (Zul Amri).',
    competencies: [
      'Pelindungan Data Pribadi',
      'PP 33/2026 Compliance',
      'Data Governance',
      'Privacy Awareness',
    ],
    imageUrl: '/assets/aistudio/Sertifikat_PDP_Yazid_Kamil_page-0001_5d40342a.jpg',
    pdfUrl: '/assets/aistudio/Sertifikat_PDP_Yazid_Kamil_0a4e70c3.pdf',
    accentColor: '#3B82F6',
    aspectWidth: 16,
    aspectHeight: 9,
    baseWidth: 225,
  },
  {
    id: 'cert-bsn-iso19011',
    title: 'Sharing Knowledge ISO 19011:2026',
    issuer: 'Badan Standardisasi Nasional (BSN)',
    issuerCode: 'BSN · ISO 19011:2026',
    category: 'Security & Compliance',
    issuedDate: '3 Nov 2026',
    validUntil: 'Tersertifikasi BSrE',
    credentialId: '1421-INT/STF/PSD/2026',
    hoursOrScore: '3 Jam Pelajaran (JP) · Online',
    summary:
      'Sertifikat keikutsertaan Sharing Knowledge ISO 19011:2026 yang dilaksanakan secara online pada 2 November 2026. Dokumen ditandatangani secara elektronik (BSrE) oleh Arini Widyastuti selaku Kepala Pusat Pengembangan SDM SPK, Tangerang Selatan.',
    competencies: [
      'ISO 19011:2026',
      'Management System Auditing',
      'Audit Guidelines',
      'Compliance Verification',
    ],
    imageUrl: '/assets/aistudio/signed_1537_YAZID_KAMIL_page-0001_a33f012b.jpg',
    pdfUrl: '/assets/aistudio/signed_1537_YAZID_KAMIL_0027cb1b.pdf',
    accentColor: '#E5A93C',
    aspectWidth: 3,
    aspectHeight: 4,
    baseWidth: 175,
  },
  {
    id: 'cert-bsn-iso27001',
    title: 'Sharing Knowledge Peningkatan Awareness Keamanan Informasi Berdasarkan SNI ISO/IEC 27001:2022',
    issuer: 'Badan Standardisasi Nasional (BSN)',
    issuerCode: 'BSN · ISO/IEC 27001:2022',
    category: 'Security & Compliance',
    issuedDate: '30 Sep 2026',
    validUntil: 'Tersertifikasi BSrE',
    credentialId: '1124-INT/STF/PSD/2026',
    hoursOrScore: '3 Jam Pelajaran (JP) · Online',
    summary:
      'Sertifikat keikutsertaan Sharing Knowledge Peningkatan Awareness Keamanan Informasi berdasarkan SNI ISO/IEC 27001:2022 pada 29 September 2026. Dokumen ditandatangani secara elektronik (BSrE) oleh Arini Widyastuti selaku Kepala Pusat Pengembangan SDM SPK, Tangerang Selatan.',
    competencies: [
      'SNI ISO/IEC 27001:2022',
      'Information Security Awareness',
      'ISMS Controls',
      'Risk Awareness',
    ],
    imageUrl: '/assets/aistudio/signed_1124_Yazid_Kamil_page-0001_8ba739af.jpg',
    pdfUrl: '/assets/aistudio/signed_1124_Yazid_Kamil_9e4c4f40.pdf',
    accentColor: '#E5A93C',
    aspectWidth: 3,
    aspectHeight: 4,
    baseWidth: 175,
  },
  {
    id: 'cert-cisco-ccna',
    title: 'CCNAv7: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    issuerCode: 'CISCO · CCNAv7',
    category: 'Networking & Systems',
    issuedDate: '20 Jul 2024',
    validUntil: 'No Expiration',
    credentialId: '72f5f782-93a5-40c7-af28-7d646fd74ea4',
    hoursOrScore: 'Course Completion',
    summary:
      'Sertifikat kelulusan program Cisco Networking Academy untuk CCNAv7: Introduction to Networks yang disahkan oleh Lynn Bloomer (Director, Cisco Networking Academy), mencakup arsitektur jaringan, pengalamatan IPv4/IPv6, routing, switching, dan keamanan jaringan dasar.',
    competencies: [
      'IPv4 & IPv6 Subnetting',
      'Switching & Routing',
      'OSI & TCP/IP Models',
      'Network Security Basics',
    ],
    imageUrl:
      '/assets/aistudio/CCNA-_Introduction_to_Networks_certificate_yazidkamil04-gmail-com_72f5f782-93a5-40c7-af28-7d646fd74ea4_page-0001_f0fc1f1f.jpg',
    pdfUrl:
      '/assets/aistudio/CCNA-_Introduction_to_Networks_certificate_yazidkamil04-gmail-com_72f5f782-93a5-40c7-af28-7d646fd74ea4_5e86527b.pdf',
    accentColor: '#3B82F6',
    aspectWidth: 4,
    aspectHeight: 3,
    baseWidth: 210,
  },
  {
    id: 'cert-cisco-ite',
    title: 'IT Essentials: PC Hardware and Software',
    issuer: 'Cisco Networking Academy',
    issuerCode: 'CISCO · IT ESSENTIALS',
    category: 'Networking & Systems',
    issuedDate: '17 Mar 2023',
    validUntil: 'No Expiration',
    credentialId: '87b60119-bfaa-497d-b74d-0cb78b403098',
    hoursOrScore: 'Course Completion',
    summary:
      'Sertifikat kelulusan program Cisco Networking Academy untuk IT Essentials: PC Hardware and Software yang disahkan oleh Lynn Bloomer (Director, Cisco Networking Academy), mencakup perakitan perangkat keras, sistem operasi, troubleshooting, dan dukungan jaringan.',
    competencies: [
      'PC Hardware Assembly',
      'OS Deployment',
      'System Troubleshooting',
      'IT Support & Networking',
    ],
    imageUrl:
      '/assets/aistudio/IT_Essentials_certificate_yazidkamil04-gmail-com_87b60119-bfaa-497d-b74d-0cb78b403098_page-0001_6e1aa420.jpg',
    pdfUrl:
      '/assets/aistudio/IT_Essentials_certificate_yazidkamil04-gmail-com_87b60119-bfaa-497d-b74d-0cb78b403098_b676b4b8.pdf',
    accentColor: '#3B82F6',
    aspectWidth: 4,
    aspectHeight: 3,
    baseWidth: 210,
  },
];

export const CREATIVE_SPACE_ITEMS: SpaceCardItem[] = [];

export const PROJECTS: ProjectPiece[] = [
  {
    id: 'proj-monolith',
    title: 'Refractive Monolith IV',
    category: '3D & Spatial',
    year: '2026',
    client: 'Kunstwerk Pavilion',
    durationOrFormat: '4K Still & Real-Time Shader',
    summary:
      'An architectural light installation study exploring how smoked borosilicate planes bend warm grazing spotlights across a pitch-black exhibition hall.',
    deliverables: ['3D Look Development', 'Volumetric Lighting Pass', 'Interactive WebGL Viewer'],
    tools: ['Blender', 'Cycles', 'Three.js', 'GLSL'],
    imageSrc: GENERATED_IMAGES.monolith,
    aspectClass: 'aspect-[4/3]',
    featuredSpan: true,
  },
  {
    id: 'proj-nocturne',
    title: 'Overpass Nocturne Title Sequence',
    category: 'Motion & Film',
    year: '2026',
    client: 'Cineforum Jakarta',
    durationOrFormat: '01:45 Anamorphic Cut',
    summary:
      'Opening title sequence combining practical long-exposure traffic light trails on brutalist concrete flyovers with kinetic serif typography.',
    deliverables: ['Direction', 'Time-Lapse Compositing', 'Title Typography', 'Sound Sync'],
    tools: ['After Effects', 'DaVinci Resolve', 'Cinema 4D'],
    imageSrc: GENERATED_IMAGES.motionFrame,
    aspectClass: 'aspect-[16/9]',
    featuredSpan: true,
  },
  {
    id: 'proj-totem',
    title: 'Harmonic Brass Totem',
    category: 'Audio & Kinetic',
    year: '2025',
    client: 'Sonor Gallery',
    durationOrFormat: 'Sculptural Audio Study',
    summary:
      'Physical-to-digital sculpture translating a 48-second cello and modular synth composition into 24 contoured ribs of brushed brass and basalt.',
    deliverables: ['Procedural Geometry', 'Material Study', 'Exhibition Plates'],
    tools: ['Houdini', 'Blender', 'Ableton Live'],
    imageSrc: GENERATED_IMAGES.sculpture,
    aspectClass: 'aspect-square',
  },
  {
    id: 'proj-kunsthalle',
    title: 'Kunsthalle Typographic Folio',
    category: 'Brand & Print',
    year: '2025',
    client: 'Archiv Zürich Monograph',
    durationOrFormat: 'A1 Silkscreen Series',
    summary:
      'Constructivist poster series balancing strict modular grid divisions against bold Prussian blue and vermilion ink overlays on heavy cotton stock.',
    deliverables: ['Poster Series (6 Prints)', 'Grid Guidelines', 'Exhibition Signage'],
    tools: ['Illustrator', 'InDesign', 'Risograph Separation'],
    imageSrc: GENERATED_IMAGES.poster,
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'proj-astrolabe',
    title: 'Astrolabe Gyroscope',
    category: '3D & Spatial',
    year: '2026',
    client: 'Krona Works R&D',
    durationOrFormat: 'Interactive 60fps WebGL',
    summary:
      'Real-time geometric centerpiece engineered with Three.js physical materials, cursor-driven angular momentum, and harmonic click pulses.',
    deliverables: ['Procedural Three.js Rig', 'Inertia Physics', 'Shader Rim Glow'],
    tools: ['Three.js', 'TypeScript', 'WebGL2'],
    imageSrc: GENERATED_IMAGES.artifact3d,
    aspectClass: 'aspect-square',
  },
  {
    id: 'proj-atelier-film',
    title: 'Atelier Study 09 — Analog Notes',
    category: 'Motion & Film',
    year: '2025',
    client: 'Internal Monograph',
    durationOrFormat: 'Medium Format Documentary',
    summary:
      'A quiet study on studio craft, measuring natural north-facing window falloff against monochrome film grain and tactile darkroom prints.',
    deliverables: ['Art Direction', 'Film Grading', 'Editorial Essay'],
    tools: ['Hasselblad 500C/M', 'DaVinci Resolve'],
    imageSrc: GENERATED_IMAGES.portrait,
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'proj-oscilloscope',
    title: 'Sub-Beat Oscilloscope Visuals',
    category: 'Audio & Kinetic',
    year: '2026',
    client: 'Vesper Live Tour',
    durationOrFormat: '60fps Stage Reactive',
    summary:
      'Phase-locked waveform generator reacting in real time to kick transients and harmonic overtones on a 14-meter LED stage wall.',
    deliverables: ['Live Visual Engine', 'MIDI Sync Bridge', 'Stage Cue Sheet'],
    tools: ['TouchDesigner', 'GLSL', 'Web Audio API'],
    plateVariant: 'waveform-study',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'proj-meridian',
    title: 'Meridian Optical Type System',
    category: 'Brand & Print',
    year: '2025',
    client: 'Meridian Press',
    durationOrFormat: 'Editorial Identity',
    summary:
      'Complete typographic identity and print monograph template engineered around optical serif sizing, tabular indices, and zero-ornament restraint.',
    deliverables: ['Identity System', 'Specimen Book', 'Digital Type Scale'],
    tools: ['Figma', 'Glyphs', 'CSS Variable Fonts'],
    plateVariant: 'orbital-typography',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'proj-drafting-matrix',
    title: 'Drafting Matrix 04',
    category: 'Interactive Web',
    year: '2026',
    client: 'Studio Archive Platform',
    durationOrFormat: 'Interactive Spatial Grid',
    summary:
      'High-density archival workspace combining paper-ink daylight legibility with crisp Prussian hairline coordinates and keyboard-first navigation.',
    deliverables: ['Design System', 'Keyboard Palette', 'Terminal Emulation'],
    tools: ['React', 'TypeScript', 'Tailwind CSS'],
    plateVariant: 'prussian-grid',
    aspectClass: 'aspect-square',
  },
  {
    id: 'proj-spectral',
    title: 'Spectral Calibration Suite',
    category: 'Motion & Film',
    year: '2024',
    client: 'Lumen Post House',
    durationOrFormat: '3D LUT & Pipeline',
    summary:
      'Custom film emulation curves designed to keep brass highlights warm and concrete shadows deep without crushing skin tones.',
    deliverables: ['65-Point Cube LUTs', 'Look Bible', 'DaVinci DCTL'],
    tools: ['DaVinci Resolve', 'DCTL', 'ACEScct'],
    plateVariant: 'chromatic-spectrum',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'proj-chrono',
    title: 'Chrono Dial Micro-System',
    category: 'Interactive Web',
    year: '2025',
    client: 'Horology Digital',
    durationOrFormat: 'Interactive Web Component',
    summary:
      'Tactile web timepiece interface modeling escapement easing curves and synthesized mechanical clicks through Web Audio.',
    deliverables: ['Spring Motion Spec', 'SVG Mechanical Dial', 'Audio Synth'],
    tools: ['TypeScript', 'Motion', 'Web Audio API'],
    plateVariant: 'bauhaus-clock',
    aspectClass: 'aspect-square',
  },
  {
    id: 'proj-spatial-rig',
    title: 'Spatial Rig Blueprint',
    category: '3D & Spatial',
    year: '2026',
    client: 'Krona Works Web',
    durationOrFormat: 'Quaternion Sphere Engine',
    summary:
      'Mathematical framework powering this portfolio’s Creative Space: Fibonacci sphere projection, quaternion drag inertia, and depth-based focus.',
    deliverables: ['Quaternion Math Core', 'Pointer Inertia', 'DOM 3D Projector'],
    tools: ['TypeScript', 'CSS Matrix3D', 'React'],
    plateVariant: 'kinetic-blueprint',
    aspectClass: 'aspect-[4/3]',
  },
];

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: 'proj-smart-aquaponik',
    name: 'Smart Aquaponik Berbasis IoT (Skripsi)',
    kind: 'Internet of Things · Embedded Sensors · Dashboard',
    year: '2026',
    accent: '#047857',
    about:
      'Mengembangkan sistem monitoring akuaponik berbasis IoT menggunakan dashboard interaktif serta menerapkan fungsi sensor untuk pemantauan kondisi air dan pertumbuhan tanaman secara real-time.',
    architecture: 'Mikrokontroler C++ (Arduino IDE) + Sensor Suhu, pH, TDS & Ultrasonik + Dashboard Web.',
    stack: ['Arduino IDE', 'C++', 'IoT Sensors', 'Web Dashboard'],
    metrics: 'Suhu, pH, TDS & Ultrasonik',
    repoUrl: 'https://github.com',
  },
  {
    id: 'proj-portal-qcc',
    name: 'Portal QCC — PT. Toyota Motor Manufacturing Indonesia',
    kind: 'Web Monitoring · PHP · MySQL',
    year: '2025',
    accent: '#1D4ED8',
    about:
      'Mengembangkan sistem website monitoring real-time untuk penilaian kinerja karyawan QCC di Divisi PBOD PT. TMMIN guna meningkatkan efisiensi pemantauan operasional.',
    architecture: 'Server-rendered PHP + MySQL relational schema + real-time KPI monitoring view.',
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    metrics: 'Real-Time PBOD Monitoring',
    repoUrl: 'https://github.com',
  },
  {
    id: 'proj-mis-alwathoniyah',
    name: 'MIS Alwathoniyah 14 (Web Profile Sekolah)',
    kind: 'Full-Stack Web · Laravel · Admin CRUD',
    year: '2024',
    accent: '#B45309',
    about:
      'Membuat website profil sekolah lengkap dengan panel admin dan fitur manajemen konten CRUD menggunakan PHP (Laravel) dan MySQL.',
    architecture: 'Laravel MVC + panel admin CRUD terstruktur + basis data MySQL.',
    stack: ['PHP (Laravel)', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    metrics: 'Profile & Admin CRUD Panel',
    repoUrl: 'https://github.com',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    period: '2022 – 2026',
    institution: 'Universitas Darma Persada',
    program: 'S1 Teknologi Informasi (IPK: 3.64 / 4.00)',
    location: 'Jakarta, Indonesia',
  },
  {
    period: '2019 – 2022',
    institution: 'MA Madinatunnajah',
    program: 'Jurusan Ilmu Pengetahuan Alam (IPA)',
    location: 'Jakarta, Indonesia',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    meta: 'Sep 2026 – Sekarang · Jakarta, Indonesia (MagangHub)',
    title: 'Pengembang Sistem Pengendalian SPK',
    org: 'Badan Standardisasi Nasional (BSN)',
    about:
      'Mengembangkan aplikasi web berbasis Laravel untuk sistem pengendalian SPK serta melakukan migrasi, standardisasi, dan integrasi data terpadu.',
    highlights: [
      'Mengembangkan aplikasi web berbasis Laravel untuk sistem pengendalian SPK guna mendukung proses pemantauan dan pengelolaan data.',
      'Melakukan migrasi data ke dalam sistem dengan memperhatikan kelengkapan dan konsistensi data.',
      'Merapikan dan menstandarkan data agar lebih akurat, terstruktur, dan mudah diolah.',
      'Melakukan integrasi data agar informasi dapat dikelola secara terpadu dalam satu sistem.',
    ],
    stack: ['PHP (Laravel)', 'MySQL', 'Data Migration', 'Data Standardization'],
  },
  {
    meta: '2025 · Karawang / Jakarta',
    title: 'PBOD Internship',
    org: 'PT. Toyota Motor Manufacturing Indonesia',
    about:
      'Mengembangkan sistem website monitoring kinerja karyawan QCC di Divisi PBOD dan memonitoring target produktivitas secara berkala.',
    highlights: [
      'Mengembangkan sistem website monitoring kinerja karyawan QCC di Divisi PBOD untuk meningkatkan efisiensi pemantauan operasional.',
      'Memonitoring kinerja karyawan Divisi PBOD secara berkala guna memastikan keselarasan target produktivitas perusahaan.',
    ],
    stack: ['PHP', 'MySQL', 'QCC Monitoring', 'Operational KPI'],
  },
  {
    meta: '2025 · Jakarta, Indonesia',
    title: 'System Engineer',
    org: 'PT. Metrocom Global Solusi',
    about:
      'Menangani set up, konfigurasi, pemeliharaan, dan troubleshooting server fisik sesuai kebutuhan operasional dan standar keamanan sistem.',
    highlights: [
      'Melakukan set up dan maintenance server fisik untuk memastikan infrastruktur jaringan dan server berjalan stabil.',
      'Mengkonfigurasi server sesuai dengan kebutuhan operasional perusahaan dan standar keamanan sistem.',
      'Melakukan troubleshooting server secara cepat dan tepat untuk meminimalisir waktu henti sistem (downtime).',
    ],
    stack: ['Server Configuration', 'Physical Server Maintenance', 'Network Troubleshooting', 'System Security'],
  },
  {
    meta: '2022 – Sekarang · Remote / Jakarta',
    title: 'Web & Mobile Developer',
    org: 'Freelance / Independent',
    about:
      'Mengembangkan website dinamis dan aplikasi lintas platform sesuai kebutuhan klien serta organisasi.',
    highlights: [
      'Mengembangkan website dinamis dan aplikasi sesuai kebutuhan klien serta organisasi menggunakan HTML, CSS, JavaScript, PHP (Laravel), MySQL, Flutter, dan Visual Basic (.NET).',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP (Laravel)', 'MySQL', 'Flutter', 'Visual Basic (.NET)'],
  },
];

export const SKILLS_GROUPS: SkillGroup[] = [
  {
    title: 'Hard Skills — Languages & Frameworks',
    items: [
      { name: 'HTML / CSS / JavaScript', level: 'Web Core' },
      { name: 'PHP (Laravel)', level: 'Full-Stack Web' },
      { name: 'MySQL / MariaDB', level: 'Database' },
      { name: 'Flutter', level: 'Mobile' },
      { name: 'Visual Basic (.NET)', level: 'Desktop' },
      { name: 'C++ (Arduino IDE)', level: 'IoT / Embedded' },
    ],
  },
  {
    title: 'Infrastructure & Dev Environment',
    items: [
      { name: 'Server Configuration', level: 'System Engineer' },
      { name: 'Network Troubleshooting', level: 'Infrastructure' },
      { name: 'Git', level: 'Version Control' },
      { name: 'Visual Studio Code', level: 'IDE' },
      { name: 'Android Studio', level: 'Mobile IDE' },
      { name: 'Arduino IDE', level: 'IoT IDE' },
    ],
  },
  {
    title: 'Tools & Analytics',
    items: [
      { name: 'Power BI', level: 'Data Visualization' },
      { name: 'Microsoft Office (Word, Excel, PowerPoint)', level: 'Productivity' },
      { name: 'Google Workspace', level: 'Collaboration' },
      { name: 'Canva', level: 'Visual Design' },
    ],
  },
  {
    title: 'Soft Skills & Languages',
    items: [
      { name: 'Pemecahan Masalah & Berpikir Kritis', level: 'Soft Skill' },
      { name: 'Teliti & Kreatif', level: 'Soft Skill' },
      { name: 'Manajemen Waktu & Kerja Sama Tim', level: 'Soft Skill' },
      { name: 'Bahasa Indonesia', level: 'Aktif' },
      { name: 'Bahasa Inggris', level: 'Pasif & Aktif Dasar' },
    ],
  },
];

export const CV_CERTIFICATIONS_SUMMARY = [
  'BSN: Knowledge Sharing "Pemahaman Pelindungan Data Pribadi Pasca PP 33/2026 di Lingkungan BSN" (3 JP, November 2026)',
  'BSN: Sharing Knowledge ISO 19011:2026 (3 JP, November 2026)',
  'BSN: Sharing Knowledge Peningkatan Awareness Keamanan Informasi Berdasarkan SNI ISO/IEC 27001:2022 (3 JP, September 2026)',
  'Cisco Networking Academy: IT Essentials, CCNAv7: Introduction to Networks, Pengenalan Keamanan Siber',
  'Oracle Cloud Infrastructure: Oracle Cloud Infrastructure Foundations 1 - English',
  'PT. Toyota Motor Manufacturing Indonesia: Internship Certificate',
];

export const CAPABILITIES = [
  {
    title: 'Web & Mobile Development',
    items: [
      'PHP (Laravel)',
      'HTML, CSS & JavaScript',
      'MySQL & MariaDB',
      'Flutter',
      'Visual Basic (.NET)',
    ],
  },
  {
    title: 'System & Server Engineering',
    items: [
      'Physical Server Setup',
      'Server Configuration',
      'Network Troubleshooting',
      'System Security Standards',
      'Downtime Minimization',
    ],
  },
  {
    title: 'IoT & Embedded Systems',
    items: [
      'C++ & Arduino IDE',
      'Sensor Suhu, pH & TDS',
      'Sensor Ultrasonik',
      'Interactive IoT Dashboard',
      'Real-Time Telemetry',
    ],
  },
  {
    title: 'Data, BI & Standards',
    items: [
      'Power BI Dashboards',
      'Data Migration & Cleansing',
      'SNI ISO/IEC 27001:2022',
      'ISO 19011:2026',
      'PP 33/2026 PDP Awareness',
    ],
  },
];

export const CHAPTERS: ChapterItem[] = [
  {
    roman: 'I',
    chapterLabel: 'Ch. One',
    title: 'On the beat',
    body: 'Every cut begins with sound. Before placing a single frame on the timeline, I map the rhythmic accents, breaths, and silences of the score so each visual shift lands where the ear already expects it. Whether editing stage visuals or UI transitions, timing is the first thing people feel and the last thing they can name.',
  },
  {
    roman: 'II',
    chapterLabel: 'Ch. Two',
    title: 'Motion with a job',
    body: 'Animation earns its keep only when it clarifies spatial hierarchy or weight. I treat easing curves as physical law—keeping velocity profiles consistent across typography, camera pans, and interactive states so movement reads as quiet mechanics rather than decoration.',
  },
  {
    roman: 'III',
    chapterLabel: 'Ch. Three',
    title: 'Restraint in light',
    body: '3D lets us stage architecture that could never be built on a soundstage. A persuasive frame rarely needs ten lights; it needs one deliberate key light, honest surface roughness, and the discipline to remove anything in the frame that is not serving the silhouette.',
  },
  {
    roman: 'IV',
    chapterLabel: 'Ch. Four',
    title: 'Built by hand to ship',
    body: 'I write the code behind the pixels. Because the designer and the engineer answer to the same standard, nothing gets lost in translation between storyboard and browser—letting typography, shaders, and state logic ship as one coherent instrument.',
  },
];
