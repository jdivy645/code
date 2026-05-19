const mongoose = require('mongoose');
const crypto = require('crypto');
const Certificate = require('../models/Certificate');
const Participant = require('../models/Participant');
const {
  getBadgeLevel,
  getCertificateEligibility,
} = require('../utils/badge');
const { generateCertificatePdfBuffer } = require('../services/certificatePdfService');

function isDbReady() {
  return mongoose.connection.readyState === 1;
}

function dbGate(res) {
  if (isDbReady()) return true;
  res.status(503).json({
    success: false,
    code: 'DB_UNAVAILABLE',
    message: 'Database is not reachable right now.',
  });
  return false;
}

const PARTICIPANT_CODE_RE = /^RCM-[A-Z0-9]{3,4}-[A-Z0-9]{4,8}$/;

function normalizeCode(input) {
  return String(input || '').trim().toUpperCase();
}

function sanitizeDisplayName(input) {
  if (!input) return null;
  const cleaned = String(input).replace(/[<>]/g, '').trim().slice(0, 50);
  return cleaned || null;
}

function newCertificateId() {
  // 10 chars of base36 entropy — short, URL-safe, easy to print.
  const raw = crypto.randomBytes(8).toString('hex').toUpperCase();
  return `CERT-${raw.slice(0, 4)}-${raw.slice(4, 12)}`;
}

function serializeCertificate(cert) {
  return {
    certificateId: cert.certificateId,
    participantCode: cert.participantCode,
    displayName: cert.displayName,
    certificateType: cert.certificateType,
    badgeLevel: cert.badgeLevel,
    district: cert.district,
    userCategory: cert.userCategory,
    totalEntries: cert.totalEntries || 0,
    electricityEntries: cert.electricityEntries || 0,
    vehicleEntries: cert.vehicleEntries || 0,
    totalCarbonSavedKg: cert.totalCarbonSavedKg || 0,
    totalVehicleEmissionKg: cert.totalVehicleEmissionKg || 0,
    netGreenImpactKg: cert.netGreenImpactKg || 0,
    ecoScore: cert.ecoScore || 0,
    issuedAt: cert.issuedAt,
  };
}

async function generateCertificate(req, res, next) {
  try {
    if (!dbGate(res)) return;

    const participantCode = normalizeCode(req.body?.participantCode);
    if (!PARTICIPANT_CODE_RE.test(participantCode)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid participant code format.' });
    }

    const displayName = sanitizeDisplayName(req.body?.displayName);

    const participant = await Participant.findOne({ participantCode }).lean();
    if (!participant || (participant.totalEntries || 0) < 1) {
      return res.status(404).json({
        success: false,
        message: 'No contributions found for this participant yet. Submit a calculation first.',
      });
    }

    const eligibility = getCertificateEligibility({
      totalCarbonSavedKg: participant.totalCarbonSavedKg,
      totalEntries: participant.totalEntries,
    });
    if (!eligibility.eligible) {
      return res.status(400).json({
        success: false,
        message: 'You are not eligible for a certificate yet.',
      });
    }

    const badgeLevel =
      participant.badgeLevel || getBadgeLevel(participant.totalCarbonSavedKg || 0);

    // Re-use existing cert for this badge level if one already exists.
    let cert = await Certificate.findOne({ participantCode, badgeLevel });
    if (!cert) {
      cert = await Certificate.create({
        certificateId: newCertificateId(),
        participantCode,
        displayName: displayName || participant.displayName || null,
        certificateType: eligibility.type,
        badgeLevel,
        district: participant.district || 'Not specified',
        userCategory: participant.userCategory || 'Not specified',
        totalEntries: participant.totalEntries || 0,
        electricityEntries: participant.electricityEntries || 0,
        vehicleEntries: participant.vehicleEntries || 0,
        totalCarbonSavedKg: participant.totalCarbonSavedKg || 0,
        totalVehicleEmissionKg: participant.totalVehicleEmissionKg || 0,
        netGreenImpactKg: participant.netGreenImpactKg || 0,
        ecoScore: participant.ecoScore || 0,
        issuedAt: new Date(),
      });
    } else if (displayName && cert.displayName !== displayName) {
      // Allow user to update the displayed name on their existing cert.
      cert.displayName = displayName;
      await cert.save();
    }

    res.json({
      success: true,
      data: serializeCertificate(cert.toObject ? cert.toObject() : cert),
    });
  } catch (err) {
    // Compound-unique race — fetch the existing one.
    if (err?.code === 11000) {
      try {
        const existing = await Certificate.findOne({
          participantCode: normalizeCode(req.body?.participantCode),
          badgeLevel: req.body?.badgeLevel,
        }).lean();
        if (existing) {
          return res.json({ success: true, data: serializeCertificate(existing) });
        }
      } catch {
        // fall through to error handler
      }
    }
    next(err);
  }
}

async function downloadCertificate(req, res, next) {
  try {
    if (!dbGate(res)) return;

    const certificateId = String(req.params.certificateId || '').trim().toUpperCase();
    const cert = await Certificate.findOne({ certificateId }).lean();
    if (!cert) {
      return res.status(404).json({ success: false, message: 'Certificate not found.' });
    }

    const buffer = await generateCertificatePdfBuffer(cert);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="rajasthan-carbon-mitra-${certificateId}.pdf"`
    );
    res.setHeader('Content-Length', buffer.length);
    res.end(buffer);
  } catch (err) {
    next(err);
  }
}

async function verifyCertificate(req, res, next) {
  try {
    if (!dbGate(res)) return;

    const certificateId = String(req.params.certificateId || '').trim().toUpperCase();
    const cert = await Certificate.findOne({ certificateId }).lean();
    if (!cert) {
      return res.status(404).json({
        success: false,
        message: 'Certificate not found. Please check the ID and try again.',
      });
    }
    res.json({ success: true, data: serializeCertificate(cert) });
  } catch (err) {
    next(err);
  }
}

async function listMyCertificates(req, res, next) {
  try {
    if (!dbGate(res)) return;

    const participantCode = normalizeCode(req.params.participantCode);
    if (!PARTICIPANT_CODE_RE.test(participantCode)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid participant code format.' });
    }

    const certs = await Certificate.find({ participantCode })
      .sort({ issuedAt: -1 })
      .lean();

    res.json({
      success: true,
      data: certs.map(serializeCertificate),
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  generateCertificate,
  downloadCertificate,
  verifyCertificate,
  listMyCertificates,
};
