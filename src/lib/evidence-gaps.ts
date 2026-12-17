import type { Vendor } from '@/types/vendor';
import {
  ASSESSMENT_STALE_DAYS,
  ASSESSMENT_WARNING_DAYS,
  REQUIRED_CERTIFICATIONS,
  getDaysSinceDate,
} from '@/lib/risk-calculator';

/**
 * A vendor paired with its evidence gaps (missing required certifications
 * and assessment-recency problems). Vendors with complete evidence have
 * an empty `gaps` array.
 */
export interface VendorEvidenceGaps {
  vendor: Vendor;
  gaps: string[];
}

/**
 * Human-readable evidence gaps for one vendor. Pure apart from the shared
 * clock read inside getDaysSinceDate; thresholds come from the shared
 * risk-calculator constants so gap flags and risk scoring can never drift.
 */
export function getEvidenceGaps(vendor: Vendor): string[] {
  const gaps: string[] = [];

  const missingCerts = REQUIRED_CERTIFICATIONS.filter(
    (cert) => !vendor.complianceCertifications.includes(cert)
  );
  for (const cert of missingCerts) {
    gaps.push(`Missing required certification: ${cert}`);
  }

  const daysSinceAssessment = getDaysSinceDate(vendor.lastAssessmentDate);
  if (daysSinceAssessment === null) {
    gaps.push('No assessment on record');
  } else if (daysSinceAssessment > ASSESSMENT_STALE_DAYS) {
    gaps.push(
      `Last assessment was ${daysSinceAssessment} days ago (over ${ASSESSMENT_STALE_DAYS}-day limit)`
    );
  } else if (daysSinceAssessment > ASSESSMENT_WARNING_DAYS) {
    gaps.push(
      `Last assessment was ${daysSinceAssessment} days ago (over ${ASSESSMENT_WARNING_DAYS}-day warning threshold)`
    );
  }

  return gaps;
}

/**
 * All vendors with at least one evidence gap, in input order. Vendors with
 * complete evidence are excluded.
 */
export function getVendorsWithEvidenceGaps(vendors: Vendor[]): VendorEvidenceGaps[] {
  return vendors
    .map((vendor) => ({ vendor, gaps: getEvidenceGaps(vendor) }))
    .filter(({ gaps }) => gaps.length > 0);
}
