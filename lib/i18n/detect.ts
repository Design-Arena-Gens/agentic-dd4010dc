import { franc } from 'franc-min';

export function detectLanguage(text: string): 'en' | 'th' | 'vi' | undefined {
  try {
    const code = franc(text);
    if (code === 'eng') return 'en';
    if (code === 'tha') return 'th';
    if (code === 'vie') return 'vi';
  } catch {}
  return undefined;
}
