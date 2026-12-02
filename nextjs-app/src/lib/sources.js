// Primary-source registry for guide citations.
// Every URL here points to an authoritative government source (CMS, HealthCare.gov,
// HHS, IRS, CFPB) and has been verified to resolve. Citing primary sources is a core
// E-E-A-T trust signal for this YMYL (health + money) content.

export const SOURCES = {
  hcgovAppeals: {
    label: "How to appeal an insurance company decision",
    publisher: "HealthCare.gov (CMS)",
    url: "https://www.healthcare.gov/appeal-insurance-company-decision/",
  },
  hcgovInternalAppeal: {
    label: "Internal appeals process",
    publisher: "HealthCare.gov (CMS)",
    url: "https://www.healthcare.gov/appeal-insurance-company-decision/internal-appeals/",
  },
  hcgovExternalReview: {
    label: "External review process",
    publisher: "HealthCare.gov (CMS)",
    url: "https://www.healthcare.gov/appeal-insurance-company-decision/external-review/",
  },
  cmsNoSurprises: {
    label: "Ending Surprise Medical Bills (No Surprises Act)",
    publisher: "Centers for Medicare & Medicaid Services",
    url: "https://www.cms.gov/nosurprises",
  },
  cmsMedicalBillRights: {
    label: "Your rights and protections against surprise medical bills",
    publisher: "Centers for Medicare & Medicaid Services",
    url: "https://www.cms.gov/medical-bill-rights",
  },
  cmsInsuranceRights: {
    label: "Know your medical bill rights when using insurance",
    publisher: "Centers for Medicare & Medicaid Services",
    url: "https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/know-your-rights/insurance",
  },
  cmsNoSurprisesComplaints: {
    label: "Submit a provider or insurer complaint",
    publisher: "Centers for Medicare & Medicaid Services",
    url: "https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/get-help/submit-complaint",
  },
  cmsNoSurprisesRules: {
    label: "No Surprises Act rules and fact sheets",
    publisher: "Centers for Medicare & Medicaid Services",
    url: "https://www.cms.gov/nosurprises/policies-and-resources/overview-of-rules-fact-sheets",
  },
  irsCharitableHospitals: {
    label: "Charitable hospitals: requirements under Section 501(c)(3)",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/charities-non-profits/charitable-hospitals-general-requirements-for-tax-exemption-under-section-501c3",
  },
  irs501r: {
    label: "Section 501(r) financial assistance requirements for tax-exempt hospitals",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/charities-non-profits/charitable-organizations/requirements-for-501c3-hospitals-under-the-affordable-care-act-section-501r",
  },
  irs501rFinancialAssistance: {
    label: "Financial assistance and emergency medical care policies under Section 501(r)(4)",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/charities-non-profits/financial-assistance-policy-and-emergency-medical-care-policy-section-501r4",
  },
  irs501rBillingCollections: {
    label: "Billing and collections requirements under Section 501(r)(6)",
    publisher: "Internal Revenue Service",
    url: "https://www.irs.gov/charities-non-profits/billing-and-collections-section-501r6",
  },
  cfpbDebtCollection: {
    label: "Debt collection: know your rights",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/debt-collection/",
  },
  cfpbDisputeDebt: {
    label: "What to do if you don't owe the debt or want verification",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/ask-cfpb/what-if-i-believe-i-do-not-owe-the-debt-or-i-want-more-information-about-the-debt-en-1403/",
  },
  cfpbDebtValidation: {
    label: "What information a debt collector must provide",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/ask-cfpb/what-information-does-a-debt-collector-have-to-give-me-about-the-debt-en-331/",
  },
  cfpbCreditReportDisputes: {
    label: "How to dispute an error on your credit report",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/",
  },
  cfpbReplyCollector: {
    label: "How to reply to a debt collector",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-when-a-debt-collector-contacts-me-en-1695/",
  },
  cfpbNegotiateSettlement: {
    label: "How to negotiate a settlement with a debt collector",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/ask-cfpb/what-is-the-best-way-to-negotiate-a-settlement-with-a-debt-collector-en-1447/",
  },
  hhsAca: {
    label: "About the Affordable Care Act",
    publisher: "U.S. Department of Health & Human Services",
    url: "https://www.hhs.gov/healthcare/index.html",
  },
  hcgovPregnancy: {
    label: "Health coverage if you're pregnant, plan to get pregnant, or recently gave birth",
    publisher: "HealthCare.gov (CMS)",
    url: "https://www.healthcare.gov/what-if-im-pregnant-or-plan-to-get-pregnant/",
  },
  hcgovPreventiveChildren: {
    label: "Preventive care benefits for children",
    publisher: "HealthCare.gov (CMS)",
    url: "https://www.healthcare.gov/preventive-care-children/",
  },
  hcgovPlanTypes: {
    label: "Health insurance plan and network types: HMOs, PPOs, and more",
    publisher: "HealthCare.gov (CMS)",
    url: "https://www.healthcare.gov/choose-a-plan/plan-types/",
  },
  hcgovEmergencyCare: {
    label: "Getting emergency care",
    publisher: "HealthCare.gov (CMS)",
    url: "https://www.healthcare.gov/using-marketplace-coverage/getting-emergency-care/",
  },
  dolLifeChanges: {
    label: "Life changes require health choices",
    publisher: "U.S. Department of Labor, Employee Benefits Security Administration",
    url: "https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/publications/life-changes-require-health-choices",
  },
};

// Maps each guide slug to the primary sources most relevant to its topic.
export const GUIDE_SOURCES = {
  "er-bill-too-high-how-emergency-claims-should-be-processed": ["cmsInsuranceRights", "cmsNoSurprisesComplaints", "cmsNoSurprisesRules"],
  "balance-billing-explained-when-it-may-be-illegal": ["cmsInsuranceRights", "cmsNoSurprisesComplaints", "cmsNoSurprisesRules"],
  "medical-bill-sent-to-collections-while-disputing": ["cfpbDebtCollection", "cfpbDebtValidation", "cfpbCreditReportDisputes", "cfpbReplyCollector"],
  "coordination-of-benefits-denial-how-to-fix-primary-secondary-insurance": ["hcgovAppeals", "cmsMedicalBillRights"],
  "how-to-read-cpt-and-hcpcs-codes-on-medical-bill": ["cmsMedicalBillRights", "cmsNoSurprises"],
  "negotiate-hospital-bill-payment-plan-vs-lump-sum": ["irs501rFinancialAssistance", "irs501rBillingCollections", "cfpbNegotiateSettlement", "cfpbCreditReportDisputes"],
  "deductible-copay-coinsurance-out-of-pocket-max-difference": ["cmsMedicalBillRights", "hcgovAppeals"],
  "out-of-network-er-bill-after-in-network-hospital": ["cmsNoSurprises", "cmsMedicalBillRights", "cmsNoSurprisesRules"],
  "surprise-anesthesia-bill-after-delivery": ["cmsNoSurprises", "cmsMedicalBillRights"],
  "claim-denied-medical-necessity-appeal-guide": ["hcgovAppeals", "hcgovInternalAppeal", "hcgovExternalReview"],
  "denied-claim-after-prior-authorization": ["hcgovAppeals", "hcgovInternalAppeal", "hcgovExternalReview"],
  "how-to-read-denial-codes-on-eob": ["hcgovAppeals", "cmsMedicalBillRights"],
  "request-itemized-medical-bill-template": ["cmsNoSurprises", "cmsMedicalBillRights"],
  "how-to-appeal-a-denied-insurance-claim": ["hcgovAppeals", "hcgovInternalAppeal", "hcgovExternalReview"],
  "what-is-an-eob-and-how-to-read-it": ["cmsMedicalBillRights", "hcgovAppeals"],
  "medical-bill-too-high-what-to-do": ["cmsMedicalBillRights", "irsCharitableHospitals", "cfpbDebtCollection"],
  "baby-medical-bills-guide": ["hcgovPregnancy", "dolLifeChanges", "hcgovPreventiveChildren", "cmsInsuranceRights", "irs501rFinancialAssistance"],
  "in-network-vs-out-of-network-costs": ["cmsInsuranceRights", "hcgovPlanTypes", "hcgovEmergencyCare", "cmsNoSurprisesComplaints"],
  "appeal-deadlines-internal-vs-external-review": ["hcgovInternalAppeal", "hcgovExternalReview", "hcgovAppeals"],
  "hospital-charity-care-financial-assistance-guide": ["irsCharitableHospitals", "irs501r", "cmsMedicalBillRights"],
  "single-case-agreement-network-gap-exception": ["hcgovAppeals", "cmsMedicalBillRights"],
  "medical-bill-negotiation-scripts-phone-email": ["irs501rFinancialAssistance", "irs501rBillingCollections", "cfpbNegotiateSettlement"],
  "claim-denied-missing-information-how-to-fix": ["hcgovAppeals", "hcgovInternalAppeal"],
};

// Returns the resolved source objects for a guide slug, filtering out any unknown ids.
// Falls back to the two broadly-applicable consumer-rights sources if a slug is unmapped.
export function getGuideSources(slug) {
  const ids = GUIDE_SOURCES[slug] || ["cmsMedicalBillRights", "hcgovAppeals"];
  return ids.map((id) => SOURCES[id]).filter(Boolean);
}

// Flat, de-duplicated list of every source for the /sources page.
export function getAllSources() {
  return Object.values(SOURCES);
}
