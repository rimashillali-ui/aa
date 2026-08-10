export const LEVELS = ['9eme', '1sec', '2sc', '3eme', 'bac'] as const
export type Level = typeof LEVELS[number]

export const TRACKS_BY_LEVEL: Record<Level, string[]> = {
  '9eme': [],
  '1sec': [],
  '2sc': [],
  '3eme': ['maths', 'sciences', 'info'],
  'bac': ['maths', 'sciences', 'info', 'eco', 'tech'],
}

export const LEVEL_LABELS: Record<Level, { ar: string; fr: string }> = {
  '9eme': { ar: 'التاسعة أساسي', fr: '9ème année' },
  '1sec': { ar: 'الأولى ثانوي', fr: '1ère secondaire' },
  '2sc': { ar: 'الثانية علوم', fr: '2ème sciences' },
  '3eme': { ar: 'الثالثة ثانوي', fr: '3ème secondaire' },
  'bac': { ar: 'البكالوريا', fr: 'Baccalauréat' },
}

export const TRACK_LABELS: Record<string, { ar: string; fr: string }> = {
  'maths': { ar: 'رياضيات', fr: 'Mathématiques' },
  'sciences': { ar: 'علوم', fr: 'Sciences' },
  'info': { ar: 'إعلامية', fr: 'Informatique' },
  'eco': { ar: 'اقتصاد', fr: 'Économie' },
  'tech': { ar: 'تكنولوجيا', fr: 'Technologie' },
}

const BASE_BAC = [
  'math', 'physique', 'svt', 'français', 'arabe', 'anglais',
  'philo', 'histoire-geo', 'education-islamique', 'informatique',
]

export const SUBJECTS_BY_LEVEL_TRACK: Record<string, string[]> = {
  '9eme': ['math', 'svt', 'français', 'arabe', 'anglais'],
  '1sec': ['math', 'svt', 'physique', 'français', 'arabe'],
  '2sc': ['math', 'physique', 'svt', 'français'],
  '3eme:maths': ['math', 'physique', 'svt', 'français'],
  '3eme:sciences': ['math', 'physique', 'svt', 'français'],
  '3eme:info': ['math', 'physique', 'sti', 'algo', 'français'],
  'bac:maths': BASE_BAC,
  'bac:sciences': BASE_BAC,
  'bac:info': [...BASE_BAC, 'algo', 'sti'],
  'bac:eco': [...BASE_BAC, 'economie', 'gestion'],
  'bac:tech': [...BASE_BAC, 'electrique', 'mecanique'],
}

export function getSubjects(level: string, track?: string): string[] {
  const key = track ? `${level}:${track}` : level
  return SUBJECTS_BY_LEVEL_TRACK[key] ?? []
}

export function getTracks(level: string): string[] {
  return TRACKS_BY_LEVEL[level as Level] ?? []
}

export const SUBJECT_LABELS: Record<string, { ar: string; fr: string }> = {
  'math': { ar: 'رياضيات', fr: 'Mathématiques' },
  'physique': { ar: 'فيزياء', fr: 'Physique' },
  'svt': { ar: 'علوم الحياة', fr: 'SVT' },
  'français': { ar: 'فرنسية', fr: 'Français' },
  'arabe': { ar: 'عربية', fr: 'Arabe' },
  'anglais': { ar: 'إنجليزية', fr: 'Anglais' },
  'philo': { ar: 'فلسفة', fr: 'Philosophie' },
  'histoire-geo': { ar: 'تاريخ وجغرافيا', fr: 'Histoire-Géo' },
  'education-islamique': { ar: 'تربية إسلامية', fr: 'Éd. islamique' },
  'informatique': { ar: 'إعلامية', fr: 'Informatique' },
  'algo': { ar: 'خوارزميات', fr: 'Algorithmique' },
  'sti': { ar: 'تكنولوجيا', fr: 'STI' },
  'economie': { ar: 'اقتصاد', fr: 'Économie' },
  'gestion': { ar: 'تصرف', fr: 'Gestion' },
  'electrique': { ar: 'كهرباء', fr: 'Électrique' },
  'mecanique': { ar: 'ميكانيك', fr: 'Mécanique' },
}

export const SECTIONS = ['cours', 'series', 'devoirs', 'texte', 'conseils'] as const
export type Section = typeof SECTIONS[number]

export const SECTION_LABELS: Record<Section, { ar: string; fr: string }> = {
  'cours': { ar: 'الدروس', fr: 'Cours' },
  'series': { ar: 'سلسلة تمارين', fr: 'Séries' },
  'devoirs': { ar: 'فروض مع الإصلاح', fr: 'Devoirs' },
  'texte': { ar: 'شرح نص', fr: 'Textes' },
  'conseils': { ar: 'نصائح', fr: 'Conseils' },
}

export const ARTICLE_SECTIONS = new Set<Section>(['texte', 'conseils'])
export const ARABIC_ONLY_SECTIONS = new Set<Section>(['texte'])
export const TEXT_SUBJECTS = new Set(['arabe', 'français'])

export const TERMS = ['T1', 'T2', 'T3'] as const

export function getExamSlots(subject: string): Record<string, string[]> {
  if (subject === 'math') {
    return {
      'T1': ['C1', 'C2', 'S1'],
      'T2': ['C3', 'C4', 'S2'],
      'T3': ['C5', 'C6', 'S3'],
    }
  }
  return {
    'T1': ['C1', 'S1'],
    'T2': ['C3', 'S2'],
    'T3': ['C5', 'S3'],
  }
}

export const AD_SLOTS = [
  'header', 'footer', 'corner_tl', 'corner_tr', 'corner_bl', 'corner_br',
  'sidebar_left', 'sidebar_right', 'inlist',
] as const
