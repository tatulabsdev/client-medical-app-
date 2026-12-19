export type Category = { id: string; name: string };
export type Subject = {
  id: string;
  name: string;
  accent: string;
  categories: Category[];
  topics: number;
  completed: number;
};
export type Question = {
  id: string;
  code: string;
  diagramName: string;
  keyPoints: string;
  answer: string;
  booksReference: string;
  isFree: boolean;
  categoryName: string;
  subjectName: string;
  diagramType: 'bone' | 'instrument' | 'slide' | 'xray' | 'specimen';
};

export const userProfile = {
  name: 'Arjun Mehta',
  phone: '+91 98765 43210',
  email: 'arjun.mehta@mbbs.app',
  college: 'AIIMS New Delhi',
  batch: '2024 Batch',
  joiningYear: 2024,
  registeredYearId: '3', // 3rd Year registered
  registeredYearLabel: '3rd Year',
  plan: 'Free Starter',
  validTill: 'Free plan · Upgrade anytime',
  avatarInitial: 'A',
};

export const years = [
  { id: '1', name: '1st Year', short: '1st' },
  { id: '2', name: '2nd Year', short: '2nd' },
  { id: '3', name: '3rd Year', short: '3rd' },
  { id: '4', name: '4th Year', short: '4th' },
];

export const subjectsByYear: Record<string, Subject[]> = {
  '1': [
    {
      id: 'anatomy',
      name: 'Anatomy',
      accent: '#7C3AED',
      topics: 124,
      completed: 78,
      categories: [
        { id: 'ana-mm', name: 'Must Master / Exam Essentials' },
        { id: 'ana-spot', name: 'Spotter' },
        { id: 'ana-osce', name: 'OSCE' },
        { id: 'ana-histo', name: 'Histology' },
        { id: 'ana-embryo', name: 'Embryology' },
        { id: 'ana-bones', name: 'Bones' },
        { id: 'ana-surface', name: 'Surface Markings' },
        { id: 'ana-xray', name: 'X-Ray' },
      ],
    },
    {
      id: 'biochem',
      name: 'Biochemistry',
      accent: '#FB7C5C',
      topics: 86,
      completed: 42,
      categories: [
        { id: 'bio-mm', name: 'Must Master / Exam Essentials' },
        { id: 'bio-spot', name: 'Spotter' },
        { id: 'bio-osce', name: 'OSCE' },
        { id: 'bio-lab', name: 'Lab Stations' },
        { id: 'bio-instr', name: 'Instruments' },
      ],
    },
    {
      id: 'physio',
      name: 'Physiology',
      accent: '#06B6D4',
      topics: 102,
      completed: 65,
      categories: [
        { id: 'phy-mm', name: 'Must Master / Exam Essentials' },
        { id: 'phy-spot', name: 'Spotter' },
        { id: 'phy-osce', name: 'OSCE' },
        { id: 'phy-tests', name: 'Tests' },
        { id: 'phy-case', name: 'Case Performa' },
      ],
    },
  ],
  '2': [
    {
      id: 'micro',
      name: 'Microbiology',
      accent: '#EC4899',
      topics: 96,
      completed: 52,
      categories: [
        { id: 'mic-mm', name: 'Must Master / Exam Essentials' },
        { id: 'mic-spot', name: 'Spotter' },
        { id: 'mic-osce', name: 'OSCE' },
        { id: 'mic-micro', name: 'Microscopy' },
      ],
    },
    {
      id: 'patho',
      name: 'Pathology',
      accent: '#EF4444',
      topics: 148,
      completed: 88,
      categories: [
        { id: 'pat-mm', name: 'Must Master / Exam Essentials' },
        { id: 'pat-gross', name: 'Gross Specimens' },
        { id: 'pat-histo', name: 'Histology and Cytology Slides' },
        { id: 'pat-osce', name: 'OSCE' },
      ],
    },
    {
      id: 'pharma',
      name: 'Pharmacology',
      accent: '#10B981',
      topics: 88,
      completed: 34,
      categories: [
        { id: 'pha-mm', name: 'Must Master / Exam Essentials' },
        { id: 'pha-osce', name: 'OSCE' },
        { id: 'pha-rx', name: 'Prescription Form & Audit' },
        { id: 'pha-ospe', name: 'OSPE' },
      ],
    },
  ],
  '3': [
    {
      id: 'psm',
      name: 'Preventive and Social Medicine',
      accent: '#6366F1',
      topics: 78,
      completed: 28,
      categories: [
        { id: 'psm-mm', name: 'Must Master / Exam Essentials' },
        { id: 'psm-spot', name: 'Spotter' },
        { id: 'psm-osce', name: 'OSCE' },
        { id: 'psm-case', name: 'Case Perform' },
        { id: 'psm-nutri', name: 'Nutrition' },
      ],
    },
    {
      id: 'forensic',
      name: 'Forensic Medicine & Toxicology',
      accent: '#F59E0B',
      topics: 68,
      completed: 41,
      categories: [
        { id: 'for-mm', name: 'Must Master / Exam Essentials' },
        { id: 'for-spot', name: 'Spotter' },
        { id: 'for-osce', name: 'OSCE' },
        { id: 'for-cert', name: 'Certificate Writing' },
        { id: 'for-bones', name: 'Bones and X-Ray' },
      ],
    },
    {
      id: 'ophthal',
      name: 'Ophthalmology',
      accent: '#14B8A6',
      topics: 72,
      completed: 45,
      categories: [
        { id: 'oph-mm', name: 'Must Master / Exam Essentials' },
        { id: 'oph-spot', name: 'Spotter' },
        { id: 'oph-osce', name: 'OSCE' },
        { id: 'oph-case', name: 'Case Perform' },
        { id: 'oph-instr', name: 'Instruments' },
      ],
    },
    {
      id: 'ent',
      name: 'Otorhinolaryngology [ENT]',
      accent: '#3B82F6',
      topics: 64,
      completed: 39,
      categories: [
        { id: 'ent-mm', name: 'Must Master / Exam Essentials' },
        { id: 'ent-spot', name: 'Spotter' },
        { id: 'ent-osce', name: 'OSCE' },
        { id: 'ent-case', name: 'Case Perform' },
        { id: 'ent-instr', name: 'Instruments' },
      ],
    },
  ],
  '4': [
    {
      id: 'medicine',
      name: 'General Medicine',
      accent: '#3B82F6',
      topics: 156,
      completed: 78,
      categories: [
        { id: 'med-mm', name: 'Must Master / Exam Essentials' },
        { id: 'med-spot', name: 'Spotter' },
        { id: 'med-osce', name: 'OSCE' },
        { id: 'med-case', name: 'Case Performa' },
        { id: 'med-xray', name: 'X-Rays' },
        { id: 'med-drugs', name: 'Drugs' },
      ],
    },
    {
      id: 'surgery',
      name: 'General Surgery',
      accent: '#14B8A6',
      topics: 142,
      completed: 68,
      categories: [
        { id: 'sur-mm', name: 'Must Master / Exam Essentials' },
        { id: 'sur-spot', name: 'Spotter' },
        { id: 'sur-osce', name: 'OSCE' },
        { id: 'sur-instr', name: 'Instruments and X-Rays' },
        { id: 'sur-case', name: 'Case Performa' },
      ],
    },
    {
      id: 'obg',
      name: 'Obstetrics and Gynaecology',
      accent: '#F472B6',
      topics: 118,
      completed: 52,
      categories: [
        { id: 'obg-mm', name: 'Must Master / Exam Essentials' },
        { id: 'obg-spot', name: 'Spotter' },
        { id: 'obg-drugs', name: 'Drugs' },
        { id: 'obg-osce', name: 'OSCE' },
        { id: 'obg-labor', name: 'Labor' },
        { id: 'obg-case', name: 'Case Performa' },
        { id: 'obg-instr', name: 'Instruments' },
      ],
    },
    {
      id: 'peds',
      name: 'Pediatrics',
      accent: '#FB923C',
      topics: 96,
      completed: 61,
      categories: [
        { id: 'ped-mm', name: 'Must Master / Exam Essentials' },
        { id: 'ped-spot', name: 'Spotter' },
        { id: 'ped-osce', name: 'OSCE' },
        { id: 'ped-instr', name: 'Instruments and X-Rays' },
        { id: 'ped-case', name: 'Case Performa' },
        { id: 'ped-nutri', name: 'Nutrition' },
        { id: 'ped-vac', name: 'Vaccine' },
        { id: 'ped-drugs', name: 'Drugs' },
      ],
    },
    {
      id: 'ortho',
      name: 'Orthopedics',
      accent: '#8B5CF6',
      topics: 88,
      completed: 45,
      categories: [
        { id: 'ort-mm', name: 'Must Master / Exam Essentials' },
        { id: 'ort-spot', name: 'Spotter' },
        { id: 'ort-osce', name: 'OSCE' },
        { id: 'ort-instr', name: 'Instruments and X-Rays' },
        { id: 'ort-case', name: 'Case Perform' },
      ],
    },
    {
      id: 'anesthesia',
      name: 'Anesthesia',
      accent: '#06B6D4',
      topics: 42,
      completed: 18,
      categories: [
        { id: 'ane-mm', name: 'Must Master / Exam Essentials' },
        { id: 'ane-instr', name: 'Instruments' },
        { id: 'ane-drugs', name: 'Drugs' },
      ],
    },
    {
      id: 'psychiatry',
      name: 'Psychiatry',
      accent: '#EC4899',
      topics: 38,
      completed: 22,
      categories: [{ id: 'psy-mm', name: 'Must Master / Exam Essentials' }],
    },
    {
      id: 'dermat',
      name: 'Dermatology',
      accent: '#F59E0B',
      topics: 46,
      completed: 24,
      categories: [
        { id: 'der-mm', name: 'Must Master / Exam Essentials' },
        { id: 'der-spot', name: 'Spotter' },
      ],
    },
    {
      id: 'radiol',
      name: 'Radiology',
      accent: '#6366F1',
      topics: 54,
      completed: 26,
      categories: [
        { id: 'rad-mm', name: 'Must Master / Exam Essentials' },
        { id: 'rad-xray', name: 'X-Ray' },
        { id: 'rad-usg', name: 'USG' },
        { id: 'rad-ct', name: 'CT' },
        { id: 'rad-mri', name: 'MRI' },
      ],
    },
  ],
};

export const sampleQuestions: Question[] = [
  {
    id: 'q1',
    code: 'ANA-BONE-001',
    diagramName: 'Humerus — Posterior View',
    keyPoints: 'Head, anatomical neck, surgical neck, radial groove, olecranon fossa, medial epicondyle.',
    answer:
      'Identify the bone as the right humerus viewed posteriorly.\n\n1. Head articulates with glenoid cavity.\n2. Radial groove transmits radial nerve and profunda brachii artery.\n3. Olecranon fossa receives olecranon process in extension.\n4. Medial epicondyle is subcutaneous and gives attachment to ulnar nerve behind it.',
    booksReference: "BD Chaurasia's Human Anatomy, Vol. 1 — Chapter 2 (Upper Limb)",
    isFree: true,
    categoryName: 'Spotter',
    subjectName: 'Anatomy',
    diagramType: 'bone',
  },
  {
    id: 'q2',
    code: 'ANA-BONE-002',
    diagramName: 'Femur — Anterior View',
    keyPoints: 'Head, neck, greater trochanter, lesser trochanter, linea aspera, patellar surface.',
    answer:
      'Right femur, anterior view.\n\n1. Head forms hip joint with acetabulum.\n2. Neck-shaft angle ~125° in adults.\n3. Greater trochanter is insertion of gluteus medius/minimus.\n4. Patellar surface articulates with patella.',
    booksReference: "BD Chaurasia's Human Anatomy, Vol. 2 — Lower Limb",
    isFree: false,
    categoryName: 'Spotter',
    subjectName: 'Anatomy',
    diagramType: 'bone',
  },
  {
    id: 'q3',
    code: 'SUR-INSTR-010',
    diagramName: 'Scalpel Handle No. 3 with Blade No. 15',
    keyPoints: 'Bard-Parker handle, blade attachment slot, uses in small incisions.',
    answer:
      'Scalpel handle No. 3 paired with blade No. 15.\n\nUses:\n- Short precise incisions\n- Plastic surgery / hand surgery\n- Dermatological excisions\n\nSterilisation: Autoclave (reusable handle); blade is single-use.',
    booksReference: "SRB's Manual of Surgery — Instruments",
    isFree: true,
    categoryName: 'Instruments',
    subjectName: 'General Surgery',
    diagramType: 'instrument',
  },
  {
    id: 'q4',
    code: 'MED-OSCE-021',
    diagramName: 'ECG — ST-Elevation in Leads II, III, aVF',
    keyPoints: 'Inferior wall STEMI, reciprocal depression in aVL, urgent PCI.',
    answer:
      'ECG shows ST elevation in leads II, III, aVF with reciprocal ST depression in aVL.\n\nDiagnosis: Inferior wall STEMI.\nImmediate management: Aspirin, clopidogrel, heparin, primary PCI within 90 minutes.',
    booksReference: 'Harrison’s Principles of Internal Medicine, 21e — Ischemic Heart Disease',
    isFree: false,
    categoryName: 'OSCE',
    subjectName: 'General Medicine',
    diagramType: 'xray',
  },
  {
    id: 'q5',
    code: 'PAT-GROSS-003',
    diagramName: 'Gross Specimen — Cirrhotic Liver',
    keyPoints: 'Nodular surface, firm consistency, loss of normal lobular architecture.',
    answer:
      'Gross specimen of liver showing diffuse micronodular and macronodular cirrhosis.\n\nKey features:\n- Firm, nodular external surface\n- Fibrous septa replacing normal parenchyma\n- Common causes: alcohol, hepatitis B/C, NAFLD.',
    booksReference: 'Robbins Basic Pathology, 10e — Liver and Biliary Tract',
    isFree: true,
    categoryName: 'Gross Specimens',
    subjectName: 'Pathology',
    diagramType: 'specimen',
  },
];

export const communityHalls = [
  { id: 'hall-doubts', name: 'Doubts Hall', icon: 'help-buoy-outline', members: 1420, accent: '#7C3AED' },
  { id: 'hall-viva', name: 'Viva Prep', icon: 'mic-outline', members: 980, accent: '#FB7C5C' },
  { id: 'hall-spotter', name: 'Spotter Talk', icon: 'eye-outline', members: 2100, accent: '#06B6D4' },
  { id: 'hall-batch', name: 'Batch Lounge', icon: 'people-outline', members: 3100, accent: '#10B981' },
];

export const communityPosts = [
  {
    id: 'p1',
    author: 'Priya Sharma',
    batch: '3rd Year · Medicine',
    hall: 'Doubts Hall',
    time: '2h ago',
    body: 'How do you differentiate S1 and S2 in mitral stenosis during practical viva? My examiner kept asking about opening snap timing.',
    likes: 34,
    comments: 12,
  },
  {
    id: 'p2',
    author: 'Rahul Verma',
    batch: '2nd Year · Pathology',
    hall: 'Spotter Talk',
    time: '5h ago',
    body: 'Sharing my gross specimen short-notes format for cirrhosis — diagram + 4 bullet points works every time.',
    likes: 28,
    comments: 8,
  },
  {
    id: 'p3',
    author: 'Ananya Iyer',
    batch: '1st Year · Anatomy',
    hall: 'Viva Prep',
    time: 'Yesterday',
    body: 'Quick tip: for spotter bones always mention side, view, and two muscle attachments before features.',
    likes: 51,
    comments: 19,
  },
];

export const weakTopics = [
  { id: 'w1', subject: 'Anatomy', topic: 'Bones — Upper Limb', accuracy: 45, questions: 12 },
  { id: 'w2', subject: 'General Medicine', topic: 'ECG Interpretation', accuracy: 48, questions: 9 },
  { id: 'w3', subject: 'Pathology', topic: 'Gross Specimens', accuracy: 52, questions: 8 },
  { id: 'w4', subject: 'Pharmacology', topic: 'Prescription Audit', accuracy: 56, questions: 7 },
];

export const remindersList = [
  { id: 'r1', title: 'Morning Spotter Revision', time: '07:30 AM', days: 'Mon–Sat', enabled: true, type: 'study' },
  { id: 'r2', title: 'Pomodoro Break Alert', time: 'Every 25 min', days: 'Daily', enabled: true, type: 'break' },
  { id: 'r3', title: 'Evening Viva Practice', time: '07:00 PM', days: 'Mon–Fri', enabled: true, type: 'study' },
  { id: 'r4', title: 'Weak Topic Drill Reminder', time: '09:00 PM', days: 'Sun', enabled: false, type: 'weak' },
];

export const bookmarkedQuestions = sampleQuestions.slice(0, 3);

export const plans = [
  { id: 'free', name: 'Free Starter', price: '₹0', period: 'forever', features: ['Limited free questions', 'Community Hall access', 'Basic streak tracking'] },
  { id: 'monthly', name: 'Monthly Pro', price: '₹199', period: '/month', features: ['All subjects & categories', 'Weak topic detector', 'Offline notes & bookmarks'] },
  { id: 'yearly', name: 'Yearly Pro', price: '₹1,299', period: '/year', features: ['Everything in Pro', 'Save 45%', 'Priority doubt support'] },
];

export const purchasesList = [
  { id: 'pur1', label: 'Free Starter Plan', status: 'Active', date: 'Joined Dec 2026', amount: '₹0' },
  { id: 'pur2', label: 'Referral Coupon WELCOME20', status: 'Available', date: 'Single-use · 20% off', amount: '20% OFF' },
];

export const weeklyStudyData = [
  { day: 'Mon', mins: 42, q: 18 },
  { day: 'Tue', mins: 65, q: 26 },
  { day: 'Wed', mins: 30, q: 12 },
  { day: 'Thu', mins: 80, q: 34 },
  { day: 'Fri', mins: 55, q: 22 },
  { day: 'Sat', mins: 95, q: 41 },
  { day: 'Sun', mins: 70, q: 28 },
];
