export interface PathReport {
  files: string[];
  roundTrips: number;
}

export function analyse(doc: Document, htmlName = 'menu.html'): PathReport {
  const files: string[] = [htmlName];

  doc.querySelectorAll('head link[rel="stylesheet"]').forEach((link) => {
    if (link.getAttribute('media') !== 'print') {
      files.push(link.getAttribute('href') ?? '');
    }
  });

  doc.querySelectorAll('head script[src]').forEach((script) => {
    const isClassic =
      script.getAttribute('type') !== 'module' &&
      !script.hasAttribute('defer') &&
      !script.hasAttribute('async');
    if (isClassic) {
      files.push(script.getAttribute('src') ?? '');
    }
  });

  const roundTrips = files.length > 1 ? 2 : 1;

  return { files, roundTrips };
}