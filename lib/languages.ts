export const languages = [
  { id: 'java', label: 'Java', color: '#E76F00' },
  { id: 'kotlin', label: 'Kotlin', color: '#7F52FF' },
  { id: 'typescript', label: 'TypeScript', color: '#3178C6' },
  { id: 'dart', label: 'Dart', color: '#0175C2' },
  { id: 'swift', label: 'Swift', color: '#F05138' },
  { id: 'python', label: 'Python', color: '#3776AB' },
] as const;

export type LanguageId = (typeof languages)[number]['id'];

export const languageIds = languages.map((l) => l.id) as LanguageId[];

export function getLanguage(id: string) {
  return languages.find((l) => l.id === id);
}

export function isLanguageId(id: unknown): id is LanguageId {
  return typeof id === 'string' && languageIds.includes(id as LanguageId);
}
