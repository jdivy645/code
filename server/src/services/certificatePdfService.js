const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');

// Brand palette — mirrors the web UI (CLAUDE.md §5).
const COLORS = {
  primaryDeep: '#06402B',
  darkForest: '#071C14',
  sage: '#C3CC9B',
  sand: '#E4DFB5',
  cream: '#FFFDF1',
  border: '#A7B77A',
  success: '#2F7D32',
  textDark: '#10251A',
  textMuted: '#5E6B60',
};

function round2(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

function formatDate(d) {
  const dt = d ? new Date(d) : new Date();
  return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
}

function displayNameOrFallback(cert) {
  if (cert.displayName) return cert.displayName;
  const tail = String(cert.participantCode || '').slice(-4) || '????';
  return `Green Citizen #${tail}`;
}

// Build the verification URL. CLIENT_URL is the deployed frontend in prod;
// in dev we fall back to the Vite dev server so QR codes still resolve.
function verificationUrl(certificateId) {
  const base = (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/$/, '');
  return `${base}/certificate/verify/${encodeURIComponent(certificateId)}`;
}

async function generateCertificatePdfBuffer(cert) {
  const doc = new PDFDocument({
    size: 'A4',
    layout: 'landscape',
    margin: 0,
    info: {
      Title: `Rajasthan Carbon Mitra — ${cert.certificateType} Certificate`,
      Author: 'Rajasthan Carbon Mitra',
      Subject: `Certificate ${cert.certificateId}`,
    },
  });

  const chunks = [];
  doc.on('data', (c) => chunks.push(c));
  const done = new Promise((resolve, reject) => {
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
  });

  const W = doc.page.width;   // 842
  const H = doc.page.height;  // 595

  // Cream background
  doc.rect(0, 0, W, H).fill(COLORS.cream);

  // Outer deep-green border + inner sage border for a layered frame look.
  doc.lineWidth(6).strokeColor(COLORS.primaryDeep).rect(24, 24, W - 48, H - 48).stroke();
  doc.lineWidth(1.5).strokeColor(COLORS.border).rect(38, 38, W - 76, H - 76).stroke();

  // Top banner band
  doc.rect(38, 38, W - 76, 70).fill(COLORS.sage);

  doc
    .fillColor(COLORS.primaryDeep)
    .font('Helvetica-Bold')
    .fontSize(22)
    .text('Rajasthan Carbon Mitra', 60, 60, { align: 'left' });

  doc
    .fillColor(COLORS.textDark)
    .font('Helvetica')
    .fontSize(11)
    .text('Carbon Emission & Saving Calculator', 60, 86, { align: 'left' });

  // Right-side label in banner
  doc
    .fillColor(COLORS.primaryDeep)
    .font('Helvetica-Bold')
    .fontSize(11)
    .text('PUBLIC AWARENESS INITIATIVE', 60, 70, {
      align: 'right',
      width: W - 120,
    });

  // Headline
  doc
    .fillColor(COLORS.primaryDeep)
    .font('Helvetica-Bold')
    .fontSize(34)
    .text('Certificate of ' + (cert.certificateType || 'Participation'), 60, 140, {
      align: 'center',
      width: W - 120,
    });

  // Sub-line
  doc
    .fillColor(COLORS.textMuted)
    .font('Helvetica')
    .fontSize(12)
    .text('This certificate is proudly presented to', 60, 188, {
      align: 'center',
      width: W - 120,
    });

  // Recipient name
  doc
    .fillColor(COLORS.textDark)
    .font('Helvetica-Bold')
    .fontSize(28)
    .text(displayNameOrFallback(cert), 60, 210, {
      align: 'center',
      width: W - 120,
    });

  // Decorative divider under name
  const dividerY = 254;
  doc.lineWidth(1).strokeColor(COLORS.border).moveTo(W / 2 - 110, dividerY).lineTo(W / 2 + 110, dividerY).stroke();

  // Citation
  const citation =
    cert.certificateType === 'Green Achievement'
      ? 'in recognition of outstanding contribution to a greener Rajasthan through ' +
        'sustained carbon-saving actions tracked anonymously on the public awareness platform.'
      : cert.certificateType === 'Green Contribution'
      ? 'in recognition of a meaningful contribution toward a greener Rajasthan through ' +
        'carbon-saving actions tracked anonymously on the public awareness platform.'
      : 'for participating in the Rajasthan Carbon Mitra public awareness initiative ' +
        'and contributing anonymous calculations to the green impact dashboard.';

  doc
    .fillColor(COLORS.textDark)
    .font('Helvetica')
    .fontSize(11.5)
    .text(citation, 110, 270, {
      align: 'center',
      width: W - 220,
      lineGap: 3,
    });

  // Impact stats row — three small chips.
  const chipY = 340;
  const chipW = 200;
  const gap = 20;
  const totalW = chipW * 3 + gap * 2;
  const startX = (W - totalW) / 2;
  const stats = [
    { label: 'Carbon Saved', value: `${round2(cert.totalCarbonSavedKg || 0).toFixed(2)} kg` },
    { label: 'Net Green Impact', value: `${round2(cert.netGreenImpactKg || 0).toFixed(2)} kg` },
    { label: 'Eco Score', value: String(cert.ecoScore || 0) },
  ];

  stats.forEach((s, i) => {
    const x = startX + i * (chipW + gap);
    doc.lineWidth(1).strokeColor(COLORS.border).fillColor(COLORS.sand);
    doc.roundedRect(x, chipY, chipW, 60, 12).fillAndStroke(COLORS.sand, COLORS.border);
    doc
      .fillColor(COLORS.textMuted)
      .font('Helvetica')
      .fontSize(9)
      .text(s.label.toUpperCase(), x, chipY + 10, { width: chipW, align: 'center' });
    doc
      .fillColor(COLORS.primaryDeep)
      .font('Helvetica-Bold')
      .fontSize(18)
      .text(s.value, x, chipY + 26, { width: chipW, align: 'center' });
  });

  // Badge tag below stats
  doc
    .fillColor(COLORS.textMuted)
    .font('Helvetica')
    .fontSize(11)
    .text(`Badge level: `, 60, 420, { align: 'center', width: W - 120, continued: true })
    .fillColor(COLORS.primaryDeep)
    .font('Helvetica-Bold')
    .text(cert.badgeLevel || 'Green Participant');

  // Footer row — left: signature placeholder, center: id + date, right: QR
  const footerY = 470;

  // Signature block (LEFT)
  doc.lineWidth(1).strokeColor(COLORS.border).moveTo(70, footerY + 30).lineTo(270, footerY + 30).stroke();
  doc
    .fillColor(COLORS.textMuted)
    .font('Helvetica')
    .fontSize(9)
    .text('Authorized Signature Placeholder', 70, footerY + 36, { width: 200, align: 'left' });
  doc
    .fillColor(COLORS.textMuted)
    .font('Helvetica-Oblique')
    .fontSize(8)
    .text('RSPCB / Project Coordinator Placeholder', 70, footerY + 50, { width: 200, align: 'left' });

  // ID + issue date (CENTER)
  doc
    .fillColor(COLORS.textMuted)
    .font('Helvetica')
    .fontSize(9)
    .text(`Certificate ID: `, W / 2 - 110, footerY + 20, { continued: true })
    .fillColor(COLORS.primaryDeep)
    .font('Helvetica-Bold')
    .text(cert.certificateId);
  doc
    .fillColor(COLORS.textMuted)
    .font('Helvetica')
    .fontSize(9)
    .text(`Issued on: `, W / 2 - 110, footerY + 36, { continued: true })
    .fillColor(COLORS.primaryDeep)
    .font('Helvetica-Bold')
    .text(formatDate(cert.issuedAt));
  doc
    .fillColor(COLORS.textMuted)
    .font('Helvetica')
    .fontSize(9)
    .text(`District: `, W / 2 - 110, footerY + 52, { continued: true })
    .fillColor(COLORS.primaryDeep)
    .font('Helvetica-Bold')
    .text(cert.district || 'Not specified');

  // QR code (RIGHT) — verification link
  try {
    const qrDataUrl = await QRCode.toDataURL(verificationUrl(cert.certificateId), {
      margin: 0,
      width: 220,
      color: { dark: COLORS.primaryDeep, light: '#FFFDF1' },
    });
    doc.image(qrDataUrl, W - 170, footerY, { width: 80, height: 80 });
    doc
      .fillColor(COLORS.textMuted)
      .font('Helvetica')
      .fontSize(8)
      .text('Scan to verify', W - 170, footerY + 82, { width: 80, align: 'center' });
  } catch (err) {
    // QR is decoration — fail-soft so the certificate still generates.
  }

  // Privacy footnote
  doc
    .fillColor(COLORS.textMuted)
    .font('Helvetica-Oblique')
    .fontSize(7.5)
    .text(
      'Anonymous public awareness certificate. No personal information is stored. ' +
        'Verify authenticity via the printed Certificate ID at the URL above.',
      60,
      H - 60,
      { align: 'center', width: W - 120 }
    );

  doc.end();
  return done;
}

module.exports = { generateCertificatePdfBuffer };
