import { Question, Subject, subjectsByYear, sampleQuestions, years } from './mock';

const VISUAL: Record<string, Question['diagramType']> = {
  bones: 'bone', bone: 'bone', instruments: 'instrument', instrument: 'instrument',
  histology: 'slide', microscopy: 'slide', slides: 'slide', cytology: 'slide',
  'x-ray': 'xray', xray: 'xray', 'x-rays': 'xray', 'bones and x-ray': 'xray',
  'gross specimens': 'specimen', spotter: 'specimen',
};

function diagramFor(cat: string): Question['diagramType'] {
  const k = cat.toLowerCase();
  for (const key of Object.keys(VISUAL)) if (k.includes(key)) return VISUAL[key];
  return 'specimen';
}
const abbr = (t: string, n: number) => t.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean).map((w) => w[0]).join('').slice(0, n).toUpperCase().padEnd(n, 'X');

const cache = new Map<string, Question[]>();

/** Questions for one section of a subject. Placeholder content until the faculty uploads real sets. */
export function questionsFor(subject: Subject, categoryName: string): Question[] {
  const key = `${subject.id}|${categoryName}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const real = sampleQuestions.filter((q) => q.subjectName === subject.name && q.categoryName === categoryName);
  const sub = abbr(subject.name, 3);
  const cat = categoryName.split(/[\s/]/)[0].slice(0, 4).toUpperCase();
  const out: Question[] = [...real];
  for (let i = real.length; i < 7; i++) {
    const n = i + 1;
    out.push({
      id: `${subject.id}:${categoryName}:${n}`,
      code: `${sub}-${cat}-${String(n).padStart(3, '0')}`,
      diagramName: `${subject.name} — ${categoryName} ${n}`,
      keyPoints: 'Key points will appear here once the faculty publishes this set.',
      answer: `Sample answer.\n\n1. Identify the item and name it correctly.\n2. State the two or three features examiners look for.\n3. Add one applied or clinical point.\n4. Close with the book reference.`,
      booksReference: 'Reference will be added with the final content',
      isFree: n <= 2,
      categoryName,
      subjectName: subject.name,
      diagramType: diagramFor(categoryName),
    });
  }
  cache.set(key, out);
  return out;
}

let allCache: Question[] | null = null;
export function allQuestions(): Question[] {
  if (allCache) return allCache;
  const list: Question[] = [];
  years.forEach((y) => (subjectsByYear[y.id] ?? []).forEach((s) => s.categories.forEach((c) => list.push(...questionsFor(s, c.name)))));
  allCache = list;
  return list;
}

export function findSubject(subjectName: string): { subject: Subject; yearId: string } | null {
  for (const y of years) for (const s of subjectsByYear[y.id] ?? []) if (s.name === subjectName) return { subject: s, yearId: y.id };
  return null;
}

/* ---------------- topic of the day ---------------- */
export type DailyTopic = { title: string; subjectName: string; categoryName: string; blurb: string };

const POOL: Record<string, DailyTopic[]> = {
  '1': [
    { title: 'Humerus — posterior view', subjectName: 'Anatomy', categoryName: 'Bones', blurb: 'Side, view, two attachments, then features.' },
    { title: 'Brachial plexus: surface marking', subjectName: 'Anatomy', categoryName: 'Surface Markings', blurb: 'Mark the roots, trunks and cords in order.' },
    { title: 'Estimation of blood glucose', subjectName: 'Biochemistry', categoryName: 'Lab Stations', blurb: 'Principle, procedure and normal values.' },
    { title: 'Haemoglobin estimation', subjectName: 'Physiology', categoryName: 'Tests', blurb: 'Sahli method — steps and sources of error.' },
    { title: 'Brachial plexus: histology slide', subjectName: 'Anatomy', categoryName: 'Histology', blurb: 'Identify the slide in three lines.' },
    { title: 'Common lab instruments', subjectName: 'Biochemistry', categoryName: 'Instruments', blurb: 'Name, use and one precaution.' },
    { title: 'Blood pressure recording', subjectName: 'Physiology', categoryName: 'OSCE', blurb: 'Checklist for the clinical skill station.' },
  ],
  '2': [
    { title: 'Gram staining', subjectName: 'Microbiology', categoryName: 'OSCE', blurb: 'Steps, reagents and what each colour means.' },
    { title: 'Gross specimen: cirrhosis of liver', subjectName: 'Pathology', categoryName: 'Gross Specimens', blurb: 'Describe, diagnose, complications.' },
    { title: 'Writing a prescription', subjectName: 'Pharmacology', categoryName: 'Prescription Form & Audit', blurb: 'Format, generic names, common errors.' },
    { title: 'Peripheral blood smear', subjectName: 'Pathology', categoryName: 'Histology and Cytology Slides', blurb: 'Spot the cell, name the condition.' },
    { title: 'Culture media', subjectName: 'Microbiology', categoryName: 'Spotter', blurb: 'Identify the medium and its use.' },
    { title: 'Drug dosage calculation', subjectName: 'Pharmacology', categoryName: 'OSPE', blurb: 'A calculation you can do in under two minutes.' },
    { title: 'Ziehl–Neelsen staining', subjectName: 'Microbiology', categoryName: 'Microscopy', blurb: 'Why acid-fast organisms stay red.' },
  ],
  '3': [
    { title: 'ORS preparation and use', subjectName: 'Preventive and Social Medicine', categoryName: 'OSCE', blurb: 'Steps you must say aloud to the examiner.' },
    { title: 'Injury certificate writing', subjectName: 'Forensic Medicine & Toxicology', categoryName: 'Certificate Writing', blurb: 'The format examiners expect.' },
    { title: 'Direct ophthalmoscopy', subjectName: 'Ophthalmology', categoryName: 'OSCE', blurb: 'Stepwise checklist with common mistakes.' },
    { title: 'Tuning fork tests', subjectName: 'Otorhinolaryngology [ENT]', categoryName: 'OSCE', blurb: 'Rinne and Weber with interpretation.' },
    { title: 'Epidemiological case performa', subjectName: 'Preventive and Social Medicine', categoryName: 'Case Performa', blurb: 'What to write in each box.' },
    { title: 'Identify the instrument: Ophthalmology', subjectName: 'Ophthalmology', categoryName: 'Instruments', blurb: 'Name, use, one complication.' },
    { title: 'Long bones identification', subjectName: 'Forensic Medicine & Toxicology', categoryName: 'Bones And X-Ray', blurb: 'Side, age and sex clues.' },
  ],
  '4': [
    { title: 'Abdominal examination', subjectName: 'General Medicine', categoryName: 'OSCE', blurb: 'Inspection to percussion, in order.' },
    { title: 'Instruments of general surgery', subjectName: 'General Surgery', categoryName: 'Instruments And X-Rays', blurb: 'Name, use and a safety point.' },
    { title: 'Mechanism of labour', subjectName: 'Obstetrics And Gynaecology', categoryName: 'Labor', blurb: 'Cardinal movements step by step.' },
    { title: 'Immunisation schedule', subjectName: 'Pediatrics', categoryName: 'Vaccine', blurb: 'Birth to 16 years at a glance.' },
    { title: 'Fracture X-ray reading', subjectName: 'Orthopedics', categoryName: 'Instruments And X-Rays', blurb: 'A, B, C, S approach.' },
    { title: 'Airway equipment', subjectName: 'Anesthesia', categoryName: 'Instruments', blurb: 'Laryngoscope, ET tube sizes and checks.' },
    { title: 'Chest X-ray basics', subjectName: 'Radiology', categoryName: 'X-Ray', blurb: 'Quality, then systematic review.' },
  ],
};

export function dayNumber(d = new Date()) {
  return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 86400000);
}

/** Different pool per year; the pick rotates daily and is offset per year so the four never match. */
export function topicOfDay(yearId: string, d = new Date()): DailyTopic {
  const pool = POOL[yearId] ?? POOL['1'];
  return pool[(dayNumber(d) + Number(yearId) * 2) % pool.length];
}

/** Year → subject resolver for a daily topic (so a tap opens the right place). */
export function resolveTopic(yearId: string, t: DailyTopic) {
  const s = (subjectsByYear[yearId] ?? []).find((x) => x.name === t.subjectName);
  const c = s?.categories.find((x) => x.name.toLowerCase().startsWith(t.categoryName.toLowerCase().slice(0, 6)));
  return { subject: s, category: c?.name ?? s?.categories[0]?.name };
}
