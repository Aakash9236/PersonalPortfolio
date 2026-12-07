// Generates a valid single-page PDF document with Aakash Kumar Gupta's production SDE resume
// Used as a zero-dependency default until a custom PDF is uploaded via the Admin CMS.
export function buildDefaultResumePdfBuffer(): Buffer {
  const lines = [
    'AAKASH KUMAR GUPTA',
    'Software Development Engineer | Full-Stack & Mobile Architect',
    'Greater Noida, U.P | +91-9236556807 | guptaakash9236@gmail.com',
    'GitHub: github.com/Aakash9236 | LinkedIn: linkedin.com/in/aakash-kumar-gupta-720090230',
    '--------------------------------------------------------------------------------',
    'EXPERIENCE SUMMARY (1+ YEARS PRODUCTION)',
    'Software Development Engineer building scalable mobile & web platforms in production.',
    'Core Stack: Flutter, React Native, React.js, Go, Node.js, Express.js, PostgreSQL, Firebase.',
    'Specialties: REST APIs, Google Maps, Payment Gateways, FCM Push, RBAC, Face Verification.',
    'Client Communication, Requirement Gathering, Feature Development, Bug Fixing & Support.',
    '--------------------------------------------------------------------------------',
    'PRODUCTION PLATFORMS SHIPPED',
    '1. Sports Booking Platform (Flagship) - Real-time court discovery, atomic slot locking,',
    '   Google Maps radius search, Payment Gateway webhooks, RBAC & FCM push alerts.',
    '2. KNPIS (School Management System) - Multi-role academic ERP, attendance, fees & alerts.',
    '3. HRMS - Biometric Face Detection & Verification, GPS geo-fenced attendance & leaves.',
    '4. Rotary Club - Member directory, charity event ticketing, online payments & notifications.',
    '5. HomeHive - Map-first property discovery, resident service tickets & digital billing.',
    '--------------------------------------------------------------------------------',
    'EDUCATION',
    'B.Tech in Computer Science & Engineering - Dronacharya Group of Institutions (2021-2025)',
    'SGPA: 7.64 / 10.0 | Intermediate: 76.8% (2019) | High School: 84.83% (2017)',
  ];

  const escaped = (s: string) => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  let contentStream = 'BT\n/F1 11 Tf\n48 755 Td\n16 TL\n';
  lines.forEach((line, idx) => {
    if (idx === 0) {
      contentStream += `/F2 16 Tf\n(${escaped(line)}) Tj\nT*\n/F1 10 Tf\n`;
    } else {
      contentStream += `(${escaped(line)}) Tj\nT*\n`;
    }
  });
  contentStream += 'ET';

  const objects: string[] = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  objects.push(
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n'
  );
  objects.push(
    `4 0 obj\n<< /Length ${Buffer.byteLength(contentStream, 'utf8')} >>\nstream\n${contentStream}\nendstream\nendobj\n`
  );
  objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }
  const xrefPos = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
  return Buffer.from(pdf, 'utf8');
}
