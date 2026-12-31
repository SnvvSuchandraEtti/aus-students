export interface Campus {
  id: string;
  name: string;
  fullName: string;
  accentHex: string;
  prefix?: string;
  type: 'engineering' | 'diploma' | 'pharma' | 'bba' | 'forensic';
}

export interface Department {
  id: string;
  name: string;
  code: string;
  fullName: string;
  shortTag: string;
}

export interface Student {
  rollNumber: string;
  displayName: string;
  campus: Campus;
  department: Department;
  year: string;
  imageUrl: string;
  isDemo: true;
}

export interface SearchFilters {
  searchTerm: string;
  selectedCampus: string;
  selectedDepartment: string;
  selectedYear: string;
  selectedCollegeType: string;
  isLateralEntry: boolean;
}

// Campus directory metadata (live institutional photo URLs intentionally removed for privacy)
export const CAMPUSES: Campus[] = [
  { id: 'aec-btech', name: 'AEC', fullName: 'Sample Engineering Campus A (B-Tech)', accentHex: '#0ea5e9', prefix: 'DEMO-A', type: 'engineering' },
  { id: 'acet-btech', name: 'ACET', fullName: 'Sample Engineering Campus B (B-Tech)', accentHex: '#10b981', prefix: 'DEMO-B', type: 'engineering' },
  { id: 'acem-btech', name: 'ACEM', fullName: 'Sample Engineering Campus C (B-Tech)', accentHex: '#f59e0b', prefix: 'DEMO-C', type: 'engineering' },
  { id: 'aec-diploma', name: 'AEC Poly', fullName: 'Sample Polytechnic Campus A', accentHex: '#6366f1', prefix: 'DP-A', type: 'diploma' },
  { id: 'acet-diploma', name: 'ACET Poly', fullName: 'Sample Polytechnic Campus B', accentHex: '#14b8a6', prefix: 'DP-B', type: 'diploma' },
  { id: 'acem-diploma', name: 'ACEM Poly', fullName: 'Sample Polytechnic Campus C', accentHex: '#8b5cf6', prefix: 'DP-C', type: 'diploma' },
  { id: 'agbs', name: 'AGBS', fullName: 'Sample Global Business School (BBA)', accentHex: '#ec4899', prefix: 'BB', type: 'bba' },
  { id: 'apc', name: 'APC', fullName: 'Sample Pharmacy College', accentHex: '#ef4444', prefix: 'PH', type: 'pharma' },
  { id: 'forensic', name: 'Forensic', fullName: 'Sample Institute of Forensic Science', accentHex: '#64748b', prefix: 'FR', type: 'forensic' }
];

export const DEPARTMENTS: Department[] = [
  { id: 'ce', name: 'CE', code: '01', fullName: 'Civil Engineering', shortTag: 'CE' },
  { id: 'eee', name: 'EEE', code: '02', fullName: 'Electrical & Electronics Engineering', shortTag: 'EE' },
  { id: 'me', name: 'ME', code: '03', fullName: 'Mechanical Engineering', shortTag: 'ME' },
  { id: 'ece', name: 'ECE', code: '04', fullName: 'Electronics & Communication Engineering', shortTag: 'EC' },
  { id: 'cse', name: 'CSE', code: '05', fullName: 'Computer Science & Engineering', shortTag: 'CS' },
  { id: 'cse-ds', name: 'CSE-DS', code: '44', fullName: 'Computer Science & Engineering (Data Science)', shortTag: 'DS' },
  { id: 'it', name: 'IT', code: '12', fullName: 'Information Technology', shortTag: 'IT' },
  { id: 'mining', name: 'MINING', code: '26', fullName: 'Mining Engineering', shortTag: 'MN' },
  { id: 'petroleum', name: 'PETRO', code: '27', fullName: 'Petroleum Technology', shortTag: 'PT' },
  { id: 'ae', name: 'AE', code: '35', fullName: 'Agricultural Engineering', shortTag: 'AE' },
  { id: 'aiml', name: 'AI&ML', code: '61', fullName: 'Artificial Intelligence & Machine Learning', shortTag: 'AI' },
  { id: 'iot', name: 'IoT', code: '49', fullName: 'Internet of Things', shortTag: 'IO' },
  { id: 'diploma-me', name: 'ME', code: 'M', fullName: 'Mechanical Engineering', shortTag: 'ME' },
  { id: 'diploma-ce', name: 'CE', code: 'C', fullName: 'Civil Engineering', shortTag: 'CE' },
  { id: 'diploma-eee', name: 'EEE', code: 'EE', fullName: 'Electrical & Electronics Engineering', shortTag: 'EE' },
  { id: 'diploma-ece', name: 'ECE', code: 'EC', fullName: 'Electronics & Communication Engineering', shortTag: 'EC' },
  { id: 'diploma-cse', name: 'CSE', code: 'CM', fullName: 'Computer Science & Engineering', shortTag: 'CS' },
  { id: 'bba', name: 'BBA', code: '', fullName: 'Bachelor of Business Administration', shortTag: 'BB' },
  { id: 'pharma', name: 'PHARMA', code: '', fullName: 'Pharmacy', shortTag: 'PH' },
  { id: 'forensic', name: 'FORENSIC', code: '', fullName: 'Forensic Science', shortTag: 'FR' }
];

export const COLLEGE_TYPES = [
  { id: 'engineering', name: 'B-Tech', icon: 'EN' },
  { id: 'diploma', name: 'Diploma', icon: 'DP' },
  { id: 'bba', name: 'BBA', icon: 'BB' },
  { id: 'pharma', name: 'Pharma', icon: 'PH' },
  { id: 'forensic', name: 'Forensic', icon: 'FR' }
];

export const getDepartmentsByType = (type: string) => {
  switch (type) {
    case 'engineering':
      return DEPARTMENTS.filter(d => ['ce', 'eee', 'me', 'ece', 'cse', 'cse-ds', 'it', 'mining', 'petroleum', 'ae', 'aiml', 'iot'].includes(d.id));
    case 'diploma':
      return DEPARTMENTS.filter(d => ['diploma-me', 'diploma-ce', 'diploma-eee', 'diploma-ece', 'diploma-cse'].includes(d.id));
    case 'bba':
      return DEPARTMENTS.filter(d => d.id === 'bba');
    case 'pharma':
      return DEPARTMENTS.filter(d => d.id === 'pharma');
    case 'forensic':
      return DEPARTMENTS.filter(d => d.id === 'forensic');
    default:
      return DEPARTMENTS;
  }
};

function makeOfflineAvatarSvg(initials: string, accent: string, deptTag: string, year: string): string {
  const safeInitials = initials.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase();
  const safeDept = deptTag.replace(/[^A-Za-z0-9&]/g, '').slice(0, 4);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 320" width="240" height="320">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0.88"/>
      </linearGradient>
    </defs>
    <rect width="240" height="320" fill="url(#g)"/>
    <circle cx="195" cy="54" r="72" fill="#ffffff" fill-opacity="0.06"/>
    <circle cx="42" cy="240" r="88" fill="#ffffff" fill-opacity="0.05"/>
    <circle cx="120" cy="128" r="46" fill="#ffffff" fill-opacity="0.14" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
    <text x="120" y="141" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="34" font-weight="700" letter-spacing="2">${safeInitials}</text>
    <text x="120" y="206" text-anchor="middle" fill="#e2e8f0" font-family="ui-monospace,monospace" font-size="13" font-weight="600" letter-spacing="2">${safeDept} · ${year}</text>
    <text x="120" y="228" text-anchor="middle" fill="#cbd5e1" fill-opacity="0.78" font-family="system-ui,sans-serif" font-size="10" letter-spacing="1.5">DEMO PROFILE</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const DEMO_FIRST = ['Aarav', 'Ananya', 'Karthik', 'Divya', 'Rohan', 'Sneha', 'Vikram', 'Meera', 'Arjun', 'Priya', 'Siddharth', 'Kavya'];
const DEMO_LAST = ['Nair', 'Reddy', 'Rao', 'Verma', 'Iyer', 'Menon', 'Patel', 'Sharma', 'Das', 'Kumar'];

let _cachedStudents: Student[] | null = null;

// Generates an offline fictional demo directory (no real student IDs or external photo URLs)
export const generateStudentData = (): Student[] => {
  if (_cachedStudents) return _cachedStudents;

  const students: Student[] = [];
  let seq = 0;

  CAMPUSES.forEach((campus) => {
    const depts = getDepartmentsByType(campus.type);
    const years = campus.type === 'diploma'
      ? ['2021', '2022', '2023', '2024']
      : ['2020', '2021', '2022', '2023'];

    depts.forEach((department) => {
      years.forEach((year) => {
        const count = campus.type === 'engineering' ? 4 : 6;
        for (let i = 1; i <= count; i++) {
          seq += 1;
          const fn = DEMO_FIRST[seq % DEMO_FIRST.length];
          const ln = DEMO_LAST[(seq * 3) % DEMO_LAST.length];
          const initials = `${fn[0]}${ln[0]}`;
          const isLE = campus.type === 'engineering' && i === count;
          const yy = year.slice(2);
          const leToken = isLE ? '5A' : '1A';
          const codePart = department.code || department.shortTag;
          const rollNumber = `${yy}${campus.prefix}-${leToken}-${codePart}-${String(i).padStart(2, '0')}`;

          students.push({
            rollNumber,
            displayName: `${fn} ${ln}`,
            campus,
            department,
            year,
            imageUrl: makeOfflineAvatarSvg(initials, campus.accentHex, department.shortTag, year),
            isDemo: true
          });
        }
      });
    });
  });

  _cachedStudents = students;
  return students;
};
