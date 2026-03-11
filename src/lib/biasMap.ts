import sourcesData from '../data/sources.json';

type Bias = 'left' | 'center' | 'right' | 'global' | 'unknown';

interface SourcesData {
  left: string[];
  center: string[];
  right: string[];
  global: string[];
}

const sources = sourcesData as SourcesData;

export function getBias(url: string | null): Bias {
  if (!url) return 'unknown';
  
  try {
    const domain = new URL(url).hostname.replace(/^www\./, '').toLowerCase();
    
    if (sources.left.some(s => domain.includes(s))) return 'left';
    if (sources.center.some(s => domain.includes(s))) return 'center';
    if (sources.right.some(s => domain.includes(s))) return 'right';
    if (sources.global.some(s => domain.includes(s))) return 'global';
    
    return 'unknown';
  } catch (e) {
    return 'unknown';
  }
}
