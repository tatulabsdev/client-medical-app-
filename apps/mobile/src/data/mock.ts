export const years = [
  { id: '1', name: '1st Year' },
  { id: '2', name: '2nd Year' },
  { id: '3', name: '3rd Year' },
  { id: '4', name: '4th Year' },
];

export const subjectsByYear: Record<string, Array<{ id: string; name: string; topics: number; completed: number }>> = {
  '1': [
    { id: 'anatomy', name: 'Anatomy', topics: 124, completed: 78 },
    { id: 'biochem', name: 'Biochemistry', topics: 86, completed: 42 },
    { id: 'physio', name: 'Physiology', topics: 102, completed: 65 },
  ],
  '2': [
    { id: 'micro', name: 'Microbiology', topics: 96, completed: 52 },
    { id: 'patho', name: 'Pathology', topics: 148, completed: 88 },
    { id: 'pharma', name: 'Pharmacology', topics: 88, completed: 34 },
  ],
  '3': [
    { id: 'psm', name: 'Preventive & Social Medicine', topics: 78, completed: 28 },
    { id: 'forensic', name: 'Forensic Medicine & Toxicology', topics: 68, completed: 41 },
    { id: 'ophthal', name: 'Ophthalmology', topics: 72, completed: 45 },
    { id: 'ent', name: 'Otorhinolaryngology (ENT)', topics: 64, completed: 39 },
  ],
  '4': [
    { id: 'medicine', name: 'General Medicine', topics: 156, completed: 78 },
    { id: 'surgery', name: 'General Surgery', topics: 142, completed: 68 },
    { id: 'obg', name: 'Obstetrics & Gynaecology', topics: 118, completed: 52 },
    { id: 'pediatrics', name: 'Pediatrics', topics: 96, completed: 61 },
    { id: 'ortho', name: 'Orthopedics', topics: 88, completed: 45 },
    { id: 'anesthesia', name: 'Anesthesia', topics: 42, completed: 18 },
    { id: 'psychiatry', name: 'Psychiatry', topics: 38, completed: 22 },
    { id: 'dermat', name: 'Dermatology', topics: 46, completed: 24 },
    { id: 'radiol', name: 'Radiology', topics: 54, completed: 26 },
  ],
};
