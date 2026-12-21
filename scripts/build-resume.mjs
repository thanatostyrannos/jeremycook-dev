// Builds public/resume/Jeremy-Cook-Resume.docx from the same data the site uses,
// so the download never drifts from the web pages.
import { mkdir, writeFile } from 'node:fs/promises';
import {
  Document, Packer, Paragraph, TextRun, AlignmentType, BorderStyle, TabStopType, ExternalHyperlink,
} from 'docx';
import { site } from '../src/data/site.js';
import { experience, certifications, skills, earlierCareer, independentWork, education, summary, selectedWork, splitLead } from '../src/data/experience.js';
import { range } from '../src/data/format.js';

const FONT = 'Calibri';
const ACCENT = '0F6E66';
const RIGHT = 10080; // twips: 7in text width at 0.75in margins on Letter

const heading = (text) =>
  new Paragraph({
    spacing: { before: 240, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 2 } },
    children: [new TextRun({ text: text.toUpperCase(), bold: true, size: 22, color: ACCENT, font: FONT })],
  });

const bullet = (text) => {
  const { lead, text: rest } = splitLead(text);
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 40 },
    children: [
      ...(lead ? [new TextRun({ text: `${lead}: `, bold: true, size: 20, font: FONT })] : []),
      new TextRun({ text: rest, size: 20, font: FONT }),
    ],
  });
};

const entry = (title, when, sub) => [
  new Paragraph({
    spacing: { before: 120 },
    tabStops: [{ type: TabStopType.RIGHT, position: RIGHT }],
    children: [
      new TextRun({ text: title, bold: true, size: 21, font: FONT }),
      new TextRun({ text: `\t${when}`, size: 20, color: '555555', font: FONT }),
    ],
  }),
  ...sub.filter(Boolean).map((t, i) => new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: t, italics: i === 0, bold: i === 1, size: 20, font: FONT })] })),
];

const contact = [site.email, site.url.replace('https://', ''), 'Open to remote', site.clearance, 'U.S. Navy veteran'];

const children = [
  new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: site.name, bold: true, size: 40, font: FONT })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [new TextRun({ text: site.role, size: 22, color: ACCENT, font: FONT })] }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 120 },
    children: contact.flatMap((c, i) => [
      ...(i ? [new TextRun({ text: '  |  ', size: 19, color: '777777', font: FONT })] : []),
      c === site.email
        ? new ExternalHyperlink({ link: `mailto:${c}`, children: [new TextRun({ text: c, size: 19, style: 'Hyperlink', font: FONT })] })
        : new TextRun({ text: c, size: 19, font: FONT }),
    ]),
  }),
  heading('Professional Summary'),
  new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ size: 20, font: FONT, text: summary })] }),
  heading('Core Technical Skills'),
  ...skills.map((s) => new Paragraph({
    spacing: { after: 40 },
    children: [new TextRun({ text: `${s.group}: `, bold: true, size: 20, font: FONT }), new TextRun({ text: s.items.join(', ') + '.', size: 20, font: FONT })],
  })),
  heading('Selected Dashboard, Automation & Migration Work'),
  ...selectedWork.map(bullet),
  heading('Professional Experience'),
  ...experience.flatMap((job) => [
    ...entry(job.title, range(job.start, job.end), [`${job.org}  |  ${job.place}`, job.role]),
    ...job.bullets.map(bullet),
  ]),
  ...entry(earlierCareer.title, earlierCareer.years, [earlierCareer.subtitle]),
  ...earlierCareer.bullets.map(bullet),
  heading('Independent Technology Work'),
  ...independentWork.flatMap((w) => [...entry(w.title, w.years, [w.subtitle]), ...w.bullets.map(bullet)]),
  heading('Certifications & Education'),
  ...certifications.map((c) => bullet(`${c.name}, ${c.issuer}: ${c.status}.`)),
  ...education.map((e) => bullet(`${e.name}: ${e.detail}.`)),
];

const doc = new Document({
  creator: site.name,
  title: `${site.name} Resume`,
  styles: { default: { document: { run: { font: FONT } } } },
  sections: [{ properties: { page: { margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } } }, children }],
});

const out = new URL('../public/resume/', import.meta.url);
await mkdir(out, { recursive: true });
await writeFile(new URL('Jeremy-Cook-Resume.docx', out), await Packer.toBuffer(doc));
console.log('wrote public/resume/Jeremy-Cook-Resume.docx');
