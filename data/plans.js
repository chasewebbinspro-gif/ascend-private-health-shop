/*
  REAL PLAN DATA from Ascend Benefits Consulting Group (Amerus Summit Health
  Plans / AmeriShield product lineup), loaded 2026-08-18. All 12 plans have
  real monthly pricing.

  Known gaps — see chat for full notes:
  - No separate SBC document was provided for: PHCS, Maintenance Plan High/Low,
    Dental, Vision, Accident, Critical Illness, Term Life (both). Only the
    brochure link shows for these until/if an SBC is provided.
  - TEMPORARY: states are set to ["ALL"] for every plan per owner decision on
    2026-08-18, even though several source brochures showed a Texas situs
    state (Dental, Vision, Accident) or a 44-state list missing KY/MA/ND/OK/VA
    (both Term Life docs). Revisit and set real per-state availability before
    this site goes live — selling a plan in a state where it isn't filed is a
    compliance problem.
  - Age-banded plans (Maintenance High/Low, Critical Illness, both Term Life)
    show a "starting at" price on cards using the youngest/cheapest band; the
    full pricing table only appears in the plan detail modal.
*/
const PLANS_DATA = {
  plans: [
    /* ---- Amerus Summit Health Plans — 2027 lineup, loaded 2026-12-08 (replaces the Ultimate plans).
       ---- */
    {
      id: "premier-epo-1500",
      program: "amerus-summit",
      category: "major-medical",
      subType: "EPO",
      carrier: "Amerus Summit Health Plans",
      planName: "Premier EPO 1500",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 699.00,
      monthlyPriceFamily: 1599.00,
      rateTiers: [
        { label: "Member Only", price: 699.00 },
        { label: "Member + Spouse", price: 1199.00 },
        { label: "Member + Children", price: 1199.00 },
        { label: "Family", price: 1599.00 }
      ],
      deductible: 1500,
      outOfPocketMax: 9000,
      states: ["ALL"],
      keyBenefits: [
        "Cigna EPO network — in-network care only (except emergencies), no specialist referral needed",
        "$1,500 individual / $3,000 family deductible; 30% coinsurance after",
        "$9,000 individual / $18,000 family out-of-pocket max (in-network)",
        "$50 primary care / $75 specialist / $100 urgent care copay — deductible doesn't apply",
        "Preventive care and unlimited ConnectedCare virtual visits at $0",
        "Rx (no deductible): $0 generic, $35 preferred brand, $75 non-preferred, $500 specialty per fill",
        "Plan pays up to $500 per fill for brand drugs that aren't Essential Health Benefits",
        "Pre-certification required for imaging, surgery and hospital stays"
      ],
      brochureUrl: "docs/brochures/premier-epo-1500-brochure.pdf",
      sbcUrl: "docs/sbc/premier-epo-1500-sbc.pdf",
      description: "A Cigna EPO plan with a low $1,500 deductible ($3,000 family). Office, specialist and urgent care visits are flat copays, and prescriptions, preventive care and virtual visits are covered before the deductible. Labs, imaging, surgery, hospital and ER care are 30% after the deductible, up to a $9,000 / $18,000 out-of-pocket max. In-network coverage only, except emergencies. Coverage period December 1, 2026 – November 30, 2027."
    },
    {
      id: "premier-epo-3500",
      hasGap: true,
      program: "amerus-summit",
      category: "major-medical",
      subType: "EPO",
      carrier: "Amerus Summit Health Plans",
      planName: "Premier EPO 3500",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 699.95,
      monthlyPriceFamily: 2149.95,
      rateTiers: [
        { label: "Member Only", price: 699.95 },
        { label: "Member + Spouse", price: 1549.95 },
        { label: "Member + Children", price: 1449.95 },
        { label: "Family", price: 2149.95 }
      ],
      deductible: 3500,
      outOfPocketMax: 3500,
      states: ["ALL"],
      keyBenefits: [
        "Cigna EPO network — in-network care only (except emergencies), no specialist referral needed",
        "Built-in AME GAP pays up to $5,500 of the plan's $9,000 deductible, so $3,500 individual / $7,000 family remains for eligible in-network costs",
        "$40 primary care / $60 specialist / $75 urgent care copay — deductible doesn't apply",
        "Preventive care, maternity office visits and a yearly child eye exam covered at no charge",
        "$500 ER copay; hospital, surgery, imaging and labs apply to the deductible",
        "Rx (no deductible): $0 generic, $35/$105 preferred brand, $75/$225 non-preferred, $200 specialty",
        "The plan's $9,000 / $18,000 deductible is also its out-of-pocket max",
        "Pre-certification required for imaging, surgery and hospital stays"
      ],
      brochureUrl: "docs/brochures/premier-epo-3500-brochure.pdf",
      sbcUrl: "docs/sbc/premier-epo-3500-sbc.pdf",
      gapExplanation: {
        individual: { planDeductible: 9000, gapCovers: 5500, youPay: 3500 },
        family: { planDeductible: 18000, gapCovers: 11000, youPay: 7000 },
        notes: [
          "Copays still apply (office visits, urgent care, ER, Rx) and aren't paid by the gap",
          "Gap pays eligible in-network costs such as hospital stays, outpatient surgery, ER treatment and certain tests",
          "Family example assumes two members each use the full $5,500; AME caps the family total at 3 times the annual limit"
        ]
      },
      extraDocs: [
        { label: "How the $5,500 gap benefit works (PDF)", url: "docs/brochures/premier-epo-3500-gap-explanation.pdf" }
      ],
      description: "A Cigna EPO plan with a built-in AME GAP benefit. The plan's deductible and out-of-pocket max are $9,000 per person, and the gap pays up to $5,500 of eligible in-network costs, leaving $3,500 ($7,000 family) for you. Doctor, specialist and urgent care visits are flat copays, and prescriptions skip the deductible. In-network coverage only, except emergencies. Coverage period January–December 2027."
    },
    {
      id: "premier-epo-5000",
      program: "amerus-summit",
      category: "major-medical",
      subType: "EPO",
      carrier: "Amerus Summit Health Plans",
      planName: "Premier EPO 5000",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 719.00,
      monthlyPriceFamily: 1499.00,
      rateTiers: [
        { label: "Member Only", price: 719.00 },
        { label: "Member + Spouse", price: 1099.00 },
        { label: "Member + Children", price: 1099.00 },
        { label: "Family", price: 1499.00 }
      ],
      deductible: 5000,
      outOfPocketMax: 9000,
      states: ["ALL"],
      keyBenefits: [
        "Cigna EPO network — in-network care only (except emergencies), no specialist referral needed",
        "$5,000 individual / $10,000 family deductible; 30% coinsurance after",
        "$9,000 individual / $18,000 family out-of-pocket max (in-network)",
        "$50 primary care / $75 specialist / $100 urgent care copay — deductible doesn't apply",
        "Preventive care and unlimited ConnectedCare virtual visits at $0",
        "Rx (no deductible): $0 generic, $35 preferred brand, $75 non-preferred, $500 specialty per fill",
        "Plan pays up to $500 per fill for brand drugs that aren't Essential Health Benefits",
        "Pre-certification required for imaging, surgery and hospital stays"
      ],
      brochureUrl: "docs/brochures/premier-epo-5000-brochure.pdf",
      sbcUrl: "docs/sbc/premier-epo-5000-sbc.pdf",
      description: "A Cigna EPO plan with a $5,000 deductible ($10,000 family) and set copays for office, specialist and urgent care visits. Prescriptions, preventive care and virtual visits are covered before the deductible. Labs, imaging, surgery, hospital and ER care are 30% after the deductible, up to a $9,000 / $18,000 out-of-pocket max. In-network coverage only, except emergencies. Coverage period December 1, 2026 – November 30, 2027."
    },
    {
      id: "premier-epo-10000",
      program: "amerus-summit",
      category: "major-medical",
      subType: "EPO",
      carrier: "Amerus Summit Health Plans",
      planName: "Premier EPO 10000",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 467.78,
      monthlyPriceFamily: 842.79,
      rateTiers: [
        { label: "Member Only", price: 467.78 },
        { label: "Member + Spouse", price: 558.29 },
        { label: "Member + Children", price: 557.29 },
        { label: "Family", price: 842.79 }
      ],
      deductible: 10000,
      outOfPocketMax: 10000,
      states: ["ALL"],
      keyBenefits: [
        "Cigna EPO network — in-network care only (except emergencies), no specialist referral needed",
        "$10,000 individual / $20,000 family deductible and out-of-pocket max — your deductible is your max",
        "$50 primary care / $100 specialist / $125 urgent care copay — deductible doesn't apply",
        "Preventive care and maternity office visits covered at no charge",
        "Generic-only drug list: $10 per covered generic prescription, no deductible (brand-name drugs are not covered)",
        "ER, imaging, surgery and hospital stays count toward the $10,000 — once it's met, covered in-network care is $0",
        "Pre-certification required for advanced imaging, surgery and hospital admission"
      ],
      brochureUrl: "docs/brochures/premier-epo-10000-brochure.pdf",
      sbcUrl: "docs/sbc/premier-epo-10000-sbc.pdf",
      description: "A lower-cost Cigna EPO plan where your deductible and out-of-pocket max are the same: $10,000 per person. Doctor, specialist and urgent care visits are flat copays that skip the deductible, and covered generic prescriptions are $10. Bigger care (ER, imaging, surgery, hospital) counts toward the $10,000, and once you hit it, covered in-network care is $0 for the rest of the year. Brand-name drugs are not covered. Coverage period January–December 2027."
    },
    {
      id: "premier-epo-10000-globe-life",
      program: "amerus-summit",
      category: "major-medical",
      subType: "EPO",
      carrier: "Amerus Summit Health Plans",
      planName: "Premier EPO 10000 + Globe Life",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 651.39,
      monthlyPriceFamily: 1319.57,
      rateTiers: [
        { label: "Member Only", price: 651.39 },
        { label: "Member + Spouse", price: 922.25 },
        { label: "Member + Children", price: 897.88 },
        { label: "Family", price: 1319.57 }
      ],
      deductible: 10000,
      outOfPocketMax: 10000,
      states: ["AL", "AZ", "CA", "FL", "GA", "IL", "LA", "MI", "NM", "ND", "TN", "TX", "WI"],
      keyBenefits: [
        "Premier EPO 10000 medical plan (Cigna EPO, $10,000 deductible = out-of-pocket max) plus Globe Life cash benefits",
        "$0 for up to 6 doctor, specialist or urgent care visits a year per person — Globe Life pays $150 a visit, covering the $50 / $100 / $125 copay",
        "Globe Life pays $2,000 a day in the hospital (up to 5 days) and $4,000 a day in ICU (up to 10 days), plus $2,000 at admission",
        "Globe Life also pays $2,000 for inpatient or major outpatient surgery, $500 for an ER visit and $750 for a major test like an MRI",
        "$10 covered generic prescriptions, plus a $100 Globe Life prescription benefit (up to 10 a year); brand-name drugs are not covered",
        "Preventive care and maternity office visits covered at no charge",
        "Only offered in AL, AZ, CA, FL, GA, IL, LA, MI, NM, ND, TN, TX and WI"
      ],
      brochureUrl: "docs/brochures/premier-epo-10000-globe-life-brochure.pdf",
      sbcUrl: "docs/sbc/premier-epo-10000-sbc.pdf",
      description: "The Premier EPO 10000 medical plan paired with Globe Life limited indemnity coverage. Globe Life pays set cash amounts for covered events, like $150 per office visit (up to 6 a year), $2,000 a day in the hospital and $750 for an MRI, which helps with costs while you work toward the $10,000 deductible. Globe Life payments are separate and don't reduce the EPO deductible. Underwritten by Globe Life And Accident Insurance Company; available in 13 states. Coverage period January–December 2027."
    },
    {
      id: "premier-epo-6000-hsa",
      program: "amerus-summit",
      category: "major-medical",
      subType: "HSA EPO",
      carrier: "Amerus Summit Health Plans",
      planName: "Premier EPO 6000 HSA",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 699.00,
      monthlyPriceFamily: 1299.00,
      rateTiers: [
        { label: "Member Only", price: 699.00 },
        { label: "Member + Spouse", price: 999.00 },
        { label: "Member + Children", price: 999.00 },
        { label: "Family", price: 1299.00 }
      ],
      deductible: 6000,
      outOfPocketMax: 6000,
      states: ["ALL"],
      keyBenefits: [
        "Cigna network EPO — in-network care only (except true emergencies), no specialist referral needed",
        "$6,000 individual / $12,000 family deductible and out-of-pocket max — your deductible is your max",
        "HSA-qualified: after the deductible, doctor visits, prescriptions, labs, imaging, surgery and hospital care are $0",
        "Preventive care covered at no charge before the deductible",
        "Unlimited ConnectedCare virtual visits (no charge after deductible)",
        "Plan pays up to $500 per fill for prescriptions that aren't Essential Health Benefits",
        "Coverage period December 1, 2026 – November 30, 2027"
      ],
      brochureUrl: "docs/brochures/premier-epo-6000-hsa-brochure.pdf",
      sbcUrl: "docs/sbc/premier-epo-6000-hsa-sbc.pdf",
      description: "An HSA-qualified Cigna network EPO with a simple design: meet the $6,000 deductible ($12,000 family) and covered in-network care is $0 for the rest of the plan year, including prescriptions, imaging, surgery and hospital stays. Preventive care is free from day one. The family deductible is combined; each person also has their own out-of-pocket limit. In-network only except true emergencies."
    },
    {
      id: "premier-ppo",
      hasGap: true,
      program: "amerus-summit",
      category: "major-medical",
      subType: "PPO",
      carrier: "Amerus Summit Health Plans",
      planName: "Premier PPO",
      tier: "N/A",
      network: "Cigna PPO",
      monthlyPriceIndividual: 949.00,
      monthlyPriceFamily: 2299.00,
      rateTiers: [
        { label: "Member Only", price: 949.00 },
        { label: "Member + Spouse", price: 1799.00 },
        { label: "Member + Children", price: 1699.00 },
        { label: "Family", price: 2299.00 }
      ],
      deductible: 0,
      outOfPocketMax: 0,
      states: ["ALL"],
      keyBenefits: [
        "Cigna PPO network with out-of-network coverage — one card for the PPO and AME GAP, no specialist referral needed",
        "$0 in-network deductible after GAP — AME GAP pays up to $8,700 per person toward eligible deductible and coinsurance",
        "$40 primary care / $80 specialist / $60 urgent care copay — deductible doesn't apply",
        "Labs, imaging, surgery, ER and hospital stays $0 after GAP in-network (up to the $8,700 GAP limit)",
        "Preventive care, maternity office visits and a yearly child eye exam covered at no charge",
        "Rx (VerusRx, no deductible): $0 generic, $35/$105 preferred brand, $75/$225 non-preferred; specialty through the VerusRx advocacy team",
        "Out-of-network: $10,000 / $20,000 deductible, 50% coinsurance, $17,400 / $34,800 out-of-pocket max",
        "Pre-certification required for imaging, surgery and hospital stays ($500 penalty if not obtained)"
      ],
      brochureUrl: "docs/brochures/premier-ppo-brochure.pdf",
      sbcUrl: "docs/sbc/premier-ppo-sbc.pdf",
      gapExplanation: {
        individual: { planDeductible: 5000, gapCovers: 5000, youPay: 0 },
        family: { planDeductible: 10000, gapCovers: 10000, youPay: 0 },
        notes: [
          "AME GAP pays up to $8,700 per person a year toward eligible in-network deductible and coinsurance — the same as the PPO's $8,700 out-of-pocket max",
          "Copays still apply ($40 primary care, $80 specialist, $60 urgent care, Rx) and aren't paid by the gap",
          "Penalties, balance bills and excluded services may still be your responsibility"
        ]
      },
      extraDocs: [
        { label: "How the $8,700 AME GAP works (PDF)", url: "docs/brochures/premier-ppo-gap-explanation.pdf" }
      ],
      description: "A Cigna PPO plan paired with AME GAP on one card. The base plan has a $5,000 deductible and 30% coinsurance, but the gap pays up to $8,700 per person toward eligible in-network deductible and coinsurance, so labs, imaging, surgery, ER and hospital care are $0 after GAP. Office, specialist and urgent care visits are flat copays, and out-of-network care is covered at a higher cost share. Coverage period January–December 2027."
    },
    {
      id: "premier-ppo-5000-no-gap",
      program: "amerus-summit",
      category: "major-medical",
      subType: "PPO",
      carrier: "Amerus Summit Health Plans",
      planName: "Premier PPO 5000, No Gap",
      tier: "N/A",
      network: "Cigna PPO",
      monthlyPriceIndividual: 769.00,
      monthlyPriceFamily: 2079.00,
      rateTiers: [
        { label: "Member Only", price: 769.00 },
        { label: "Member + Spouse", price: 1464.00 },
        { label: "Member + Children", price: 1429.00 },
        { label: "Family", price: 2079.00 }
      ],
      deductible: 5000,
      outOfPocketMax: 8700,
      states: ["ALL"],
      keyBenefits: [
        "Cigna PPO network with out-of-network coverage — no specialist referral needed",
        "$40 primary care / $80 specialist / $60 urgent care copay — deductible doesn't apply",
        "$5,000 individual / $10,000 family deductible; 30% coinsurance after (in-network)",
        "$8,700 individual / $17,400 family out-of-pocket max (in-network)",
        "Preventive care, prenatal visits and a yearly child eye exam covered at no charge",
        "Rx (VerusRx, no deductible): $0 generic, $35/$105 preferred brand, $75/$225 non-preferred; specialty through the VerusRx advocacy team",
        "ER, emergency transport and urgent care cost the same in or out of network",
        "Out-of-network: $10,000 / $20,000 deductible, 50% coinsurance, $17,400 / $34,800 out-of-pocket max",
        "Pre-certification required for imaging, surgery and hospital stays ($500 penalty if not obtained)"
      ],
      brochureUrl: "docs/brochures/premier-ppo-5000-no-gap-brochure.pdf",
      sbcUrl: "docs/sbc/premier-ppo-5000-no-gap-sbc.pdf",
      description: "A standalone Cigna PPO plan (no gap plan included) with flat copays for doctor, specialist and urgent care visits that don't wait on the deductible, a $5,000 deductible and 30% coinsurance for bigger-ticket care, and an $8,700 in-network out-of-pocket max. Out-of-network care is covered at a higher cost share. Coverage period January–December 2027."
    },
    {
      id: "premier-ppo-6000-hsa",
      program: "amerus-summit",
      category: "major-medical",
      subType: "HSA PPO",
      carrier: "Amerus Summit Health Plans",
      planName: "Premier PPO 6000 HSA",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 499.00,
      monthlyPriceFamily: 1599.00,
      rateTiers: [
        { label: "Member Only", price: 499.00 },
        { label: "Member + Spouse", price: 999.00 },
        { label: "Member + Children", price: 949.00 },
        { label: "Family", price: 1599.00 }
      ],
      deductible: 6000,
      outOfPocketMax: 7000,
      states: ["ALL"],
      keyBenefits: [
        "Cigna PPO network — HSA-qualified, with in- and out-of-network coverage; no specialist referral needed",
        "$6,000 individual / $12,000 family deductible (embedded)",
        "$7,000 individual / $14,000 family out-of-pocket max (in-network)",
        "30% coinsurance after deductible on most in-network services (50% out-of-network)",
        "Preventive care and a yearly child eye exam covered at no charge in-network",
        "Rx after deductible: generic $0, preferred brand 25%, non-preferred 45%, specialty 30% through the PBM advocacy program",
        "Out-of-network: $9,000 / $18,000 deductible, $14,000 / $28,000 out-of-pocket max",
        "Pre-certification required for imaging, surgery and hospital stays ($500 penalty if not obtained)"
      ],
      brochureUrl: "docs/brochures/premier-ppo-6000-hsa-brochure.pdf",
      sbcUrl: "docs/sbc/premier-ppo-6000-hsa-sbc.pdf",
      description: "An HSA-qualified Cigna PPO plan with both in-network and out-of-network coverage. Preventive care is free in-network; most other services are 30% coinsurance after the $6,000 individual / $12,000 family deductible, up to a $7,000 / $14,000 in-network out-of-pocket max. Pairs with a Health Savings Account so you can set aside pre-tax money for medical costs."
    },
    {
      id: "vl-500-first-health",
      program: "amerus-summit",
      category: "major-medical",
      subType: "First Health Network",
      carrier: "Amerus Summit Health Plans",
      planName: "VL 500 EPO – First Health",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 588.67,
      monthlyPriceFamily: 1393.25,
      rateTiers: [
        { label: "Member Only", price: 588.67 },
        { label: "Member + Spouse", price: 1063.45 },
        { label: "Member + Children", price: 1063.45 },
        { label: "Family", price: 1393.25 }
      ],
      deductible: 500,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "First Health EPO network — in-network coverage only, no specialist referral needed",
        "$500 individual / $1,000 family deductible",
        "$10,600 individual / $21,200 family out-of-pocket max",
        "$50 primary care, specialist or urgent care visit after deductible; preventive care $0",
        "$0 generic prescriptions (retail or mail); brand drugs through patient assistance programs",
        "After deductible: $1,000 per hospital admission, $250 outpatient surgery facility + $250 surgeon, $250 ER, $500 delivery",
        "Limits: 3 diagnostic tests and 3 advanced imaging scans a year; 2 ICU and 2 non-ICU hospital stays (5 days each); 16 therapy visits",
        "Air ambulance is not covered"
      ],
      brochureUrl: "docs/brochures/vl-500-first-health-brochure.pdf",
      sbcUrl: "docs/sbc/vl-500-first-health-sbc.pdf",
      description: "A visit-limited First Health EPO plan with a low $500 deductible and set copays after the deductible, like $50 for a doctor visit, $250 for the ER and $1,000 per hospital admission. Tests, scans, hospital stays and therapy have yearly limits. In-network coverage only. Coverage period September 1, 2026 – August 31, 2027."
    },
    {
      id: "vl-1500-first-health",
      program: "amerus-summit",
      category: "major-medical",
      subType: "First Health Network",
      carrier: "Amerus Summit Health Plans",
      planName: "VL1500 EPO – First Health",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 377.20,
      monthlyPriceFamily: 1142.25,
      rateTiers: [
        { label: "Member Only", price: 377.20 },
        { label: "Member + Spouse", price: 772.25 },
        { label: "Member + Children", price: 772.25 },
        { label: "Family", price: 1142.25 }
      ],
      deductible: 1500,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "First Health EPO network — in-network coverage only, no specialist referral needed",
        "$1,500 individual / $3,000 family deductible",
        "$10,600 individual / $21,200 family out-of-pocket max",
        "$50 primary care, specialist or urgent care visit after deductible; preventive care $0",
        "$0 generic prescriptions (retail or mail); brand drugs through patient assistance programs",
        "After deductible: $1,000 per hospital admission, $250 outpatient surgery facility + $250 surgeon, $250 ER, $500 delivery",
        "Limits: 3 diagnostic tests and 3 advanced imaging scans a year; 2 ICU and 2 non-ICU hospital stays (5 days each); 16 therapy visits",
        "Air ambulance is not covered"
      ],
      brochureUrl: "docs/brochures/vl-1500-first-health-brochure.pdf",
      sbcUrl: null,
      description: "A lower-cost visit-limited First Health EPO plan with a $1,500 deductible and set copays after the deductible, like $50 for a doctor visit, $250 for the ER and $1,000 per hospital admission. Tests, scans, hospital stays and therapy have yearly limits. In-network coverage only. Coverage period September 1, 2026 – August 31, 2027."
    },
    {
      id: "vl-1500-phcs",
      program: "amerus-summit",
      category: "major-medical",
      subType: "PHCS Network",
      carrier: "Amerus Summit Health Plans",
      planName: "VL1500 EPO – PHCS",
      tier: "N/A",
      network: "PHCS",
      monthlyPriceIndividual: 399.00,
      monthlyPriceFamily: 1199.00,
      rateTiers: [
        { label: "Member Only", price: 399.00 },
        { label: "Member + Spouse", price: 799.00 },
        { label: "Member + Children", price: 799.00 },
        { label: "Family", price: 1199.00 }
      ],
      deductible: 1500,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "PHCS EPO network — in-network coverage only, no specialist referral needed",
        "$1,500 individual / $3,000 family deductible",
        "$10,600 individual / $21,200 family out-of-pocket max",
        "$50 primary care, specialist or urgent care visit after deductible; preventive care $0",
        "$0 generic prescriptions (retail or mail); brand drugs through patient assistance programs",
        "After deductible: $1,000 per hospital admission, $250 outpatient surgery facility + $250 surgeon, $250 ER, $500 delivery",
        "Limits: 3 diagnostic tests and 3 advanced imaging scans a year; 2 ICU and 2 non-ICU hospital stays (5 days each); 16 therapy visits",
        "Air ambulance is not covered"
      ],
      brochureUrl: "docs/brochures/vl-1500-phcs-brochure.pdf",
      sbcUrl: "docs/sbc/vl-1500-phcs-sbc.pdf",
      description: "A visit-limited PHCS EPO plan with a $1,500 deductible and set copays after the deductible, like $50 for a doctor visit, $250 for the ER and $1,000 per hospital admission. Tests, scans, hospital stays and therapy have yearly limits. In-network coverage only. Coverage period September 1, 2026 – August 31, 2027."
    },
    {
      id: "phcs",
      program: "amerus-summit",
      category: "major-medical",
      subType: "Limited Benefit",
      carrier: "Amerus Summit Health Plans",
      planName: "PHCS Coinsurance Limited Benefit Plan",
      tier: "N/A",
      network: "PHCS",
      monthlyPriceIndividual: 482.95,
      monthlyPriceFamily: 960.42,
      rateTiers: [
        { label: "Individual", price: 482.95 },
        { label: "Individual + Spouse", price: 737.08 },
        { label: "Individual + Child(ren)", price: 756.01 },
        { label: "Family", price: 960.42 }
      ],
      deductible: 0,
      outOfPocketMax: 4000,
      states: ["ALL"],
      keyBenefits: [
        "PHCS provider network",
        "$0 deductible; 40% member / 60% carrier coinsurance",
        "$4,000 individual / $8,000 family out-of-pocket max",
        "$50 primary care / $75 specialist / $75 urgent care copay",
        "Limited benefits: inpatient 5 days; outpatient facility 2/yr; lab & X-ray 3/yr; MRI/CT 2/yr",
        "ER: $500 copay + 40%, 2 visits/yr",
        "Prescription discount card (not an insured drug benefit)"
      ],
      brochureUrl: "docs/brochures/phcs-brochure.pdf",
      sbcUrl: null,
      description: "A lower-cost limited benefit plan on the PHCS network: $0 deductible, fixed copays for office and urgent care visits, and 40% coinsurance for facility care, with set day and visit limits on hospital, imaging and ER benefits."
    },
    {
      id: "maintenance-plan-high",
      program: "amerus-summit",
      category: "supplemental",
      subType: "Fixed Indemnity",
      carrier: "Amerus Summit Health Plans",
      planName: "Maintenance Plan High",
      tier: "N/A",
      network: null,
      monthlyPriceIndividual: 226.44,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Member Only", "Member + Spouse", "Member + Child", "Family"],
        rows: [
          { label: "18-29", prices: [226.44, 486.19, 492.01, 763.77] },
          { label: "30-39", prices: [326.38, 617.43, 567.38, 911.06] },
          { label: "40-49", prices: [373.14, 768.10, 641.14, 1059.12] },
          { label: "50-70", prices: [504.12, 1021.74, 769.47, 1299.46] }
        ]
      },
      deductible: null,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "Pays scheduled cash benefits directly for covered services (not deductible/coinsurance based)",
        "$2,000 inpatient hospital confinement benefit; $4,000 ICU confinement benefit",
        "$225 office visit benefit; $100 prescription benefit ($1,000/yr max)",
        "$500 emergency room benefit; $500 urgent care benefit",
        "$1,000,000 calendar-year hospital confinement max; $5,000,000 lifetime max"
      ],
      brochureUrl: "docs/brochures/maintenance-plan-high-brochure.pdf",
      sbcUrl: null,
      description: "A fixed-benefit (indemnity) plan that pays scheduled cash amounts per covered service. Rate shown is the starting price (age 18-29, Member Only) — see the full age/tier pricing table. Rates include a $24.95/mo association fee and a one-time $99 first-month fee."
    },
    {
      id: "maintenance-plan-low",
      program: "amerus-summit",
      category: "supplemental",
      subType: "Fixed Indemnity",
      carrier: "Amerus Summit Health Plans",
      planName: "Maintenance Plan Low",
      tier: "N/A",
      network: null,
      monthlyPriceIndividual: 141.64,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Member Only", "Member + Spouse", "Member + Child", "Family"],
        rows: [
          { label: "18-29", prices: [141.64, 299.38, 301.52, 452.87] },
          { label: "30-39", prices: [178.93, 359.11, 334.12, 526.43] },
          { label: "40-49", prices: [216.48, 453.33, 389.17, 628.11] },
          { label: "50-70", prices: [326.44, 608.14, 463.29, 771.68] }
        ]
      },
      deductible: null,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "Pays scheduled cash benefits directly for covered services (not deductible/coinsurance based)",
        "$1,000 inpatient hospital confinement benefit; $2,250 ICU confinement benefit",
        "$125 office visit benefit; $50 prescription benefit ($500/yr max)",
        "$300 emergency room benefit; $300 urgent care benefit",
        "$1,000,000 calendar-year hospital confinement max; $5,000,000 lifetime max"
      ],
      brochureUrl: "docs/brochures/maintenance-plan-low-brochure.pdf",
      sbcUrl: null,
      description: "A lower-cost fixed-benefit (indemnity) plan paying scheduled cash amounts per covered service. Rate shown is the starting price (age 18-29, Member Only) — see the full age/tier pricing table. Rates include a $24.95/mo association fee and a one-time $99 first-month fee."
    },
    {
      id: "dental",
      program: "amerus-summit",
      category: "supplemental",
      subType: "Dental",
      carrier: "Humana (Amerus Summit Dental)",
      planName: "Dental Traditional Plus",
      tier: "N/A",
      monthlyPriceIndividual: 79.95,
      monthlyPriceFamily: 279.95,
      rateTiers: [
        { label: "Member", price: 79.95 },
        { label: "Member + Spouse", price: 159.95 },
        { label: "Member + Child", price: 199.95 },
        { label: "Family", price: 279.95 }
      ],
      deductible: 50,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "100% preventive care, no deductible (cleanings, exams, X-rays)",
        "80% basic services after deductible (fillings, extractions)",
        "50% major services after deductible (crowns, bridges, root canals)",
        "$50 individual / $150 family deductible; unlimited annual maximum",
        "Child orthodontia: 50% coverage up to $1,500 lifetime max"
      ],
      brochureUrl: "docs/brochures/dental-brochure.pdf",
      sbcUrl: null,
      description: "Humana Dental Traditional Plus, offered through Amerus Summit Dental (plan TX Trad+ O1.5K INFS+ 100/80/50). Situs state shown as Texas — confirm availability in other states before publishing."
    },
    {
      id: "vision",
      program: "amerus-summit",
      category: "supplemental",
      subType: "Vision",
      carrier: "Humana (Amerus Summit Vision)",
      planName: "Vision 200",
      tier: "N/A",
      monthlyPriceIndividual: 79.95,
      monthlyPriceFamily: 279.95,
      rateTiers: [
        { label: "Member", price: 79.95 },
        { label: "Member + Spouse", price: 159.95 },
        { label: "Member + Child", price: 199.95 },
        { label: "Family", price: 279.95 }
      ],
      deductible: 0,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "$0 eye exam with dilation as necessary",
        "$0 standard single/bifocal/trifocal/lenticular lenses",
        "$200 frame allowance (20% off balance) every 24 months",
        "$200 allowance for contact lenses (conventional or disposable)",
        "Exam and lenses/contacts covered once every 12 months"
      ],
      brochureUrl: "docs/brochures/vision-brochure.pdf",
      sbcUrl: null,
      description: "Humana Vision 200, offered through Amerus Summit Vision (plan TXHLJ4UEN). Situs state shown as Texas — confirm availability in other states before publishing."
    },
    {
      id: "accident",
      program: "amerus-summit",
      category: "supplemental",
      subType: "Accident",
      carrier: "AmeriShield",
      planName: "Accident Indemnity Plus - Preferred",
      tier: "N/A",
      monthlyPriceIndividual: 32.33,
      monthlyPriceFamily: 89.88,
      rateTiers: [
        { label: "Member", price: 32.33 },
        { label: "Member + Spouse", price: 56.83 },
        { label: "Member + Child", price: 70.48 },
        { label: "Family", price: 89.88 }
      ],
      deductible: null,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "24-hour accident coverage with no annual maximum — benefits reset each accident",
        "$75,000 accidental death benefit; $75,000 double dismemberment benefit",
        "$1,500 first hospitalization benefit; $300/day hospital confinement",
        "Guaranteed issue for employee, spouse, and children",
        "Scheduled cash benefits for fractures, dislocations, burns, and more"
      ],
      brochureUrl: "docs/brochures/accident-brochure.pdf",
      sbcUrl: null,
      description: "AmeriShield Accident Indemnity Plus pays scheduled cash benefits after a covered injury, in addition to any other coverage you have. Situs state: Texas."
    },
    {
      id: "critical-illness",
      program: "amerus-summit",
      category: "supplemental",
      subType: "Critical Illness",
      carrier: "AmeriShield",
      planName: "Critical Illness & Cancer Protection",
      tier: "N/A",
      monthlyPriceIndividual: 16.58,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTiers: [
        { label: "Age 18-29", price: 16.58 },
        { label: "Age 30-39", price: 29.87 },
        { label: "Age 40-49", price: 68.12 },
        { label: "Age 50-59", price: 131.14 },
        { label: "Age 60-64", price: 211.14 }
      ],
      deductible: null,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded — priced by the enrollee's age at signup, not a flat rate",
        "Lump-sum cash benefit on diagnosis of a covered condition (cancer, heart attack, stroke, and more)",
        "$20,000 employee guaranteed-issue benefit; up to $50,000 simplified issue",
        "Coverage options for spouse (up to $25,000) and children ($5,000)",
        "Recurrence benefit after 12 treatment-free months on the same condition",
        "Wellness screening benefit and portability included"
      ],
      brochureUrl: "docs/brochures/critical-illness-brochure.pdf",
      sbcUrl: null,
      description: "AmeriShield Critical Illness & Cancer Protection pays a lump sum after diagnosis of a covered condition. Rate shown is the starting price for ages 18-29 — see the age-band pricing table for your rate. State availability not confirmed in the source brochure — verify before publishing."
    },
    {
      id: "term-life-enrollee",
      program: "amerus-summit",
      category: "supplemental",
      subType: "Term Life",
      carrier: "AmeriShield",
      planName: "20-Year Group Term Life (Employee)",
      tier: "N/A",
      monthlyPriceIndividual: 8.51,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTiers: [
        { label: "Age 18-25", price: 8.51 },
        { label: "Age 26-35", price: 10.68 },
        { label: "Age 36-45", price: 17.54 },
        { label: "Age 46-55", price: 35.10 },
        { label: "Age 56-60", price: 58.35 }
      ],
      deductible: null,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded — priced by the enrollee's age at signup, not a flat rate",
        "20-year level term life insurance, renewable to age 80",
        "$25,000 guaranteed-issue benefit; simplified issue up to $100,000",
        "Terminal illness benefit included (not available in New York)",
        "Portable after 6 months of coverage (not available in CA, OH, VT)",
        "Convertible without evidence of insurability (under age 65, 5+ years on policy)"
      ],
      brochureUrl: "docs/brochures/term-life-enrollee-brochure.pdf",
      sbcUrl: null,
      description: "AmeriShield 20-Year Group Term Life for the enrollee/employee. Rate shown is the starting price for ages 18-25 — see the age-band pricing table for your rate."
    },
    {
      id: "term-life-spouse",
      program: "amerus-summit",
      category: "supplemental",
      subType: "Term Life",
      carrier: "AmeriShield",
      planName: "20-Year Group Term Life (Spouse)",
      tier: "N/A",
      monthlyPriceIndividual: 7.28,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTiers: [
        { label: "Age 18-25", price: 7.28 },
        { label: "Age 26-35", price: 9.13 },
        { label: "Age 36-45", price: 15.47 },
        { label: "Age 46-55", price: 32.60 },
        { label: "Age 56-60", price: 51.35 }
      ],
      deductible: null,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded — priced by the spouse's age at signup, not a flat rate",
        "20-year level term life insurance for spouse, issue ages 18-60",
        "$10,000 guaranteed-issue benefit; simplified issue up to $50,000",
        "Coverage follows the employee's term; spouse covered to age 60",
        "Terminal illness benefit included (not available in New York)",
        "Convertible before age 65, subject to conversion limits"
      ],
      brochureUrl: "docs/brochures/term-life-spouse-brochure.pdf",
      sbcUrl: null,
      description: "Spouse rider under the AmeriShield 20-Year Group Term Life plan. Requires the employee's coverage to be in force. Rate shown is the starting price for ages 18-25 — see the age-band pricing table for your rate."
    },

    /* ---- LifeX Research Corp plans, loaded 2026-08-18 ---- */

    {
      id: "lifex-mm-1000",
      program: "lifex",
      category: "major-medical",
      subType: "LifeX MM",
      carrier: "LifeX Research Corp",
      planName: "MM $1,000",
      tier: "N/A",
      network: "PHCS PPO",
      monthlyPriceIndividual: 811.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [811.00, 1436.00, 1322.00, 2069.00] },
          { label: "30-44", prices: [837.00, 1487.00, 1368.00, 2145.00] },
          { label: "45-54", prices: [875.00, 1556.00, 1431.00, 2245.00] },
          { label: "55-64", prices: [969.00, 1744.00, 1601.00, 2526.00] }
        ]
      },
      deductible: 1000,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "PHCS PPO network — no specialist referral needed",
        "Unlimited annual maximum benefit",
        "$25 PCP / $40 specialist / $60 urgent care copay",
        "$0 copay unlimited telemedicine via OurLiveDoc (primary, urgent care, behavioral health)",
        "Preventive care covered at $0 copay / $0 deductible"
      ],
      brochureUrl: "docs/brochures/lifex-mm-brochure.pdf",
      sbcUrl: null,
      description: "LifeX Research Corp's entry-level Major Medical plan on the PHCS PPO network — $1,000 in-network deductible, 20% coinsurance after deductible, unlimited annual benefit. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "lifex-mm-2500",
      program: "lifex",
      category: "major-medical",
      subType: "LifeX MM",
      carrier: "LifeX Research Corp",
      planName: "MM $2,500",
      tier: "N/A",
      network: "PHCS PPO",
      monthlyPriceIndividual: 703.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [703.00, 1227.00, 1132.00, 1759.00] },
          { label: "30-44", prices: [725.00, 1270.00, 1194.00, 1823.00] },
          { label: "45-54", prices: [758.00, 1328.00, 1249.00, 1907.00] },
          { label: "55-64", prices: [836.00, 1485.00, 1366.00, 2141.00] }
        ]
      },
      deductible: 2500,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "PHCS PPO network — no specialist referral needed",
        "Unlimited annual maximum benefit",
        "$25 PCP / $40 specialist / $60 urgent care copay",
        "$0 copay unlimited telemedicine via OurLiveDoc (primary, urgent care, behavioral health)",
        "Preventive care covered at $0 copay / $0 deductible"
      ],
      brochureUrl: "docs/brochures/lifex-mm-brochure.pdf",
      sbcUrl: null,
      description: "LifeX Research Corp's mid-tier Major Medical plan on the PHCS PPO network — $2,500 in-network deductible, 20% coinsurance after deductible, unlimited annual benefit. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "lifex-mm-3500",
      program: "lifex",
      category: "major-medical",
      subType: "LifeX MM",
      carrier: "LifeX Research Corp",
      planName: "MM $3,500",
      tier: "N/A",
      network: "PHCS PPO",
      monthlyPriceIndividual: 635.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [635.00, 1094.00, 1011.00, 1562.00] },
          { label: "30-44", prices: [679.00, 1213.00, 1111.00, 1660.00] },
          { label: "45-54", prices: [708.00, 1235.00, 1141.00, 1723.00] },
          { label: "55-64", prices: [754.00, 1315.00, 1215.00, 1860.00] }
        ]
      },
      deductible: 3500,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "PHCS PPO network — no specialist referral needed",
        "Unlimited annual maximum benefit",
        "$25 PCP / $40 specialist / $60 urgent care copay",
        "$0 copay unlimited telemedicine via OurLiveDoc (primary, urgent care, behavioral health)",
        "Preventive care covered at $0 copay / $0 deductible"
      ],
      brochureUrl: "docs/brochures/lifex-mm-brochure.pdf",
      sbcUrl: null,
      description: "LifeX Research Corp's lowest-premium Major Medical plan on the PHCS PPO network — $3,500 in-network deductible, 20% coinsurance after deductible, unlimited annual benefit. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "lifex-mmplus-4900",
      program: "lifex",
      category: "major-medical",
      subType: "LifeX MM+",
      carrier: "LifeX Research Corp",
      planName: "MM+ $4,900",
      tier: "N/A",
      network: "PHCS PPO",
      monthlyPriceIndividual: 612.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [612.00, 1079.00, 988.00, 1551.00] },
          { label: "30-44", prices: [630.00, 1116.00, 1021.00, 1606.00] },
          { label: "45-54", prices: [658.00, 1166.00, 1067.00, 1680.00] },
          { label: "55-64", prices: [700.00, 1255.00, 1146.00, 1815.00] }
        ]
      },
      deductible: 4900,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "High-deductible PHCS PPO plan, HSA-compatible formulary",
        "Unlimited annual maximum benefit",
        "$25 PCP / $40 specialist / $60 urgent care copay",
        "$0 copay unlimited telemedicine via OurLiveDoc (primary, urgent care, behavioral health)",
        "Preventive care covered at $0 copay / $0 deductible"
      ],
      brochureUrl: "docs/brochures/lifex-mm-plus-brochure.pdf",
      sbcUrl: null,
      description: "LifeX Research Corp's high-deductible Major Medical Plus plan — $4,900 in-network deductible, HSA-compatible, 20% coinsurance after deductible, unlimited annual benefit. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "lifex-mmplus-7250",
      program: "lifex",
      category: "major-medical",
      subType: "LifeX MM+",
      carrier: "LifeX Research Corp",
      planName: "MM+ $7,250",
      tier: "N/A",
      network: "PHCS PPO",
      monthlyPriceIndividual: 521.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [521.00, 896.00, 823.00, 1277.00] },
          { label: "30-44", prices: [535.00, 925.00, 849.00, 1321.00] },
          { label: "45-54", prices: [559.00, 967.00, 888.00, 1381.00] },
          { label: "55-64", prices: [591.00, 1037.00, 950.00, 1488.00] }
        ]
      },
      deductible: 7250,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "Lowest-premium high-deductible PHCS PPO plan, HSA-compatible formulary",
        "Unlimited annual maximum benefit",
        "$25 PCP / $40 specialist / $60 urgent care copay",
        "$0 copay unlimited telemedicine via OurLiveDoc (primary, urgent care, behavioral health)",
        "Preventive care covered at $0 copay / $0 deductible"
      ],
      brochureUrl: "docs/brochures/lifex-mm-plus-brochure.pdf",
      sbcUrl: null,
      description: "LifeX Research Corp's lowest-premium high-deductible Major Medical Plus plan — $7,250 in-network deductible, HSA-compatible, 20% coinsurance after deductible, unlimited annual benefit. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "lifex-vl-500",
      program: "lifex",
      category: "major-medical",
      subType: "LifeX VL",
      carrier: "LifeX Research Corp",
      planName: "VL $500",
      tier: "N/A",
      network: "PHCS PPO",
      monthlyPriceIndividual: 329.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [329.00, 658.00, 648.00, 905.00] },
          { label: "30-44", prices: [390.00, 699.00, 689.00, 967.00] },
          { label: "45-54", prices: [421.00, 741.00, 730.00, 1019.00] },
          { label: "55-64", prices: [473.00, 761.00, 741.00, 1060.00] }
        ]
      },
      deductible: 500,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "Lower-premium plan with visit limits: 10 combined PCP/specialist/urgent care visits per year, 12 chiropractic visits",
        "$50 copay office visits after deductible",
        "$0 copay unlimited telemedicine via OurLiveDoc",
        "Preventive care covered at $0 copay / $0 deductible",
        "Once plan visit limits are used up, cost sharing beyond them is not capped — read the plan document's visit limits closely"
      ],
      brochureUrl: "docs/brochures/lifex-vl-brochure.pdf",
      sbcUrl: null,
      description: "LifeX Research Corp's Value Limited plan — a lower-premium PHCS PPO plan with per-service visit limits rather than unlimited coverage. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "lifex-vl-750",
      program: "lifex",
      category: "major-medical",
      subType: "LifeX VL",
      carrier: "LifeX Research Corp",
      planName: "VL $750",
      tier: "N/A",
      network: "PHCS PPO",
      monthlyPriceIndividual: 308.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [308.00, 638.00, 627.00, 885.00] },
          { label: "30-44", prices: [370.00, 668.00, 658.00, 936.00] },
          { label: "45-54", prices: [401.00, 710.00, 699.00, 998.00] },
          { label: "55-64", prices: [452.00, 741.00, 720.00, 1019.00] }
        ]
      },
      deductible: 750,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "Lower-premium plan with visit limits: 10 combined PCP/specialist/urgent care visits per year, 12 chiropractic visits",
        "$50 copay office visits after deductible",
        "$0 copay unlimited telemedicine via OurLiveDoc",
        "Preventive care covered at $0 copay / $0 deductible",
        "Once plan visit limits are used up, cost sharing beyond them is not capped — read the plan document's visit limits closely"
      ],
      brochureUrl: "docs/brochures/lifex-vl-brochure.pdf",
      sbcUrl: null,
      description: "LifeX Research Corp's Value Limited plan — a lower-premium PHCS PPO plan with per-service visit limits rather than unlimited coverage. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "lifex-vl-1000",
      program: "lifex",
      category: "major-medical",
      subType: "LifeX VL",
      carrier: "LifeX Research Corp",
      planName: "VL $1,000",
      tier: "N/A",
      network: "PHCS PPO",
      monthlyPriceIndividual: 287.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [287.00, 617.00, 607.00, 864.00] },
          { label: "30-44", prices: [349.00, 648.00, 638.00, 905.00] },
          { label: "45-54", prices: [380.00, 689.00, 679.00, 977.00] },
          { label: "55-64", prices: [432.00, 720.00, 710.00, 998.00] }
        ]
      },
      deductible: 1000,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "Lower-premium plan with visit limits: 10 combined PCP/specialist/urgent care visits per year, 12 chiropractic visits",
        "$50 copay office visits after deductible",
        "$0 copay unlimited telemedicine via OurLiveDoc",
        "Preventive care covered at $0 copay / $0 deductible",
        "Once plan visit limits are used up, cost sharing beyond them is not capped — read the plan document's visit limits closely"
      ],
      brochureUrl: "docs/brochures/lifex-vl-brochure.pdf",
      sbcUrl: null,
      description: "LifeX Research Corp's Value Limited plan — a lower-premium PHCS PPO plan with per-service visit limits rather than unlimited coverage. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "lifex-vl-1500",
      program: "lifex",
      category: "major-medical",
      subType: "LifeX VL",
      carrier: "LifeX Research Corp",
      planName: "VL $1,500",
      tier: "N/A",
      network: "PHCS PPO",
      monthlyPriceIndividual: 267.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [267.00, 596.00, 586.00, 844.00] },
          { label: "30-44", prices: [318.00, 627.00, 611.00, 885.00] },
          { label: "45-54", prices: [359.00, 679.00, 658.00, 957.00] },
          { label: "55-64", prices: [411.00, 710.00, 668.00, 977.00] }
        ]
      },
      deductible: 1500,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "Lowest-premium visit-limited plan: 10 combined PCP/specialist/urgent care visits per year, 12 chiropractic visits",
        "$50 copay office visits after deductible",
        "$0 copay unlimited telemedicine via OurLiveDoc",
        "Preventive care covered at $0 copay / $0 deductible",
        "Once plan visit limits are used up, cost sharing beyond them is not capped — read the plan document's visit limits closely"
      ],
      brochureUrl: "docs/brochures/lifex-vl-brochure.pdf",
      sbcUrl: null,
      description: "LifeX Research Corp's Value Limited plan — a lower-premium PHCS PPO plan with per-service visit limits rather than unlimited coverage. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "lifex-copay-ppo-500",
      program: "lifex",
      category: "major-medical",
      subType: "LifeX Copay PPO",
      carrier: "LifeX Research Corp",
      planName: "Copay PPO $500",
      tier: "N/A",
      network: "PHCS PPO",
      monthlyPriceIndividual: 429.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [429.00, 789.00, 779.00, 1059.00] },
          { label: "30-44", prices: [489.00, 829.00, 819.00, 1119.00] },
          { label: "45-54", prices: [519.00, 869.00, 859.00, 1169.00] },
          { label: "55-64", prices: [569.00, 889.00, 869.00, 1209.00] }
        ]
      },
      deductible: 500,
      outOfPocketMax: 9200,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "PHCS PPO network — no referral needed for specialists",
        "$50 copay PCP/specialist/urgent care after deductible",
        "Out-of-network coverage available (copay + 10% coinsurance after deductible)",
        "$0 copay unlimited telemedicine via OurLiveDoc",
        "Preventive care covered at $0 copay / $0 deductible"
      ],
      brochureUrl: "docs/brochures/lifex-copay-ppo-brochure.pdf",
      sbcUrl: null,
      description: "LifeX Research Corp's Copay PPO plan — flat copays for everyday care with out-of-network coverage included. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "lifex-copay-ppo-750",
      program: "lifex",
      category: "major-medical",
      subType: "LifeX Copay PPO",
      carrier: "LifeX Research Corp",
      planName: "Copay PPO $750",
      tier: "N/A",
      network: "PHCS PPO",
      monthlyPriceIndividual: 409.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [409.00, 769.00, 759.00, 1039.00] },
          { label: "30-44", prices: [469.00, 799.00, 789.00, 1089.00] },
          { label: "45-54", prices: [499.00, 839.00, 829.00, 1149.00] },
          { label: "55-64", prices: [549.00, 869.00, 849.00, 1169.00] }
        ]
      },
      deductible: 750,
      outOfPocketMax: 9200,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "PHCS PPO network — no referral needed for specialists",
        "$50 copay PCP/specialist/urgent care after deductible",
        "Out-of-network coverage available (copay + 10% coinsurance after deductible)",
        "$0 copay unlimited telemedicine via OurLiveDoc",
        "Preventive care covered at $0 copay / $0 deductible"
      ],
      brochureUrl: "docs/brochures/lifex-copay-ppo-brochure.pdf",
      sbcUrl: null,
      description: "LifeX Research Corp's Copay PPO plan — flat copays for everyday care with out-of-network coverage included. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "lifex-copay-ppo-1000",
      program: "lifex",
      category: "major-medical",
      subType: "LifeX Copay PPO",
      carrier: "LifeX Research Corp",
      planName: "Copay PPO $1,000",
      tier: "N/A",
      network: "PHCS PPO",
      monthlyPriceIndividual: 389.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [389.00, 749.00, 739.00, 1019.00] },
          { label: "30-44", prices: [449.00, 779.00, 769.00, 1059.00] },
          { label: "45-54", prices: [479.00, 819.00, 809.00, 1129.00] },
          { label: "55-64", prices: [529.00, 849.00, 839.00, 1149.00] }
        ]
      },
      deductible: 1000,
      outOfPocketMax: 9200,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "PHCS PPO network — no referral needed for specialists",
        "$50 copay PCP/specialist/urgent care after deductible",
        "Out-of-network coverage available (copay + 10% coinsurance after deductible)",
        "$0 copay unlimited telemedicine via OurLiveDoc",
        "Preventive care covered at $0 copay / $0 deductible"
      ],
      brochureUrl: "docs/brochures/lifex-copay-ppo-brochure.pdf",
      sbcUrl: null,
      description: "LifeX Research Corp's Copay PPO plan — flat copays for everyday care with out-of-network coverage included. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "lifex-copay-ppo-1500",
      program: "lifex",
      category: "major-medical",
      subType: "LifeX Copay PPO",
      carrier: "LifeX Research Corp",
      planName: "Copay PPO $1,500",
      tier: "N/A",
      network: "PHCS PPO",
      monthlyPriceIndividual: 369.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [369.00, 729.00, 719.00, 999.00] },
          { label: "30-44", prices: [419.00, 759.00, 743.00, 1039.00] },
          { label: "45-54", prices: [459.00, 809.00, 789.00, 1109.00] },
          { label: "55-64", prices: [509.00, 839.00, 799.00, 1129.00] }
        ]
      },
      deductible: 1500,
      outOfPocketMax: 9200,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "PHCS PPO network — no referral needed for specialists",
        "$50 copay PCP/specialist/urgent care after deductible",
        "Out-of-network coverage available (copay + 10% coinsurance after deductible)",
        "$0 copay unlimited telemedicine via OurLiveDoc",
        "Preventive care covered at $0 copay / $0 deductible"
      ],
      brochureUrl: "docs/brochures/lifex-copay-ppo-brochure.pdf",
      sbcUrl: null,
      description: "LifeX Research Corp's lowest-premium Copay PPO plan — flat copays for everyday care with out-of-network coverage included. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "lifex-dental-ppo-1500",
      program: "lifex",
      standalone: false,
      category: "supplemental",
      subType: "Dental",
      carrier: "Humana (LifeX Research Corp)",
      planName: "Dental PPO $1,500 Annual Max",
      tier: "N/A",
      monthlyPriceIndividual: 52.07,
      monthlyPriceFamily: 184.86,
      rateTiers: [
        { label: "Employee", price: 52.07 },
        { label: "Employee + Spouse", price: 104.15 },
        { label: "Employee + Child(ren)", price: 132.78 },
        { label: "Family", price: 184.86 }
      ],
      deductible: 50,
      outOfPocketMax: null,
      states: ["AL", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "TN", "UT", "VT", "VA", "WA", "WI", "WY"],
      keyBenefits: [
        "Humana PPO/Traditional Preferred network",
        "$1,500 annual maximum + 30% extended coverage after it's met",
        "100% preventive care, no deductible (exams, cleanings, x-rays)",
        "80% basic services after deductible (fillings, extractions)",
        "50% major services after deductible (crowns, bridges, dentures)",
        "$50 individual / $150 family deductible"
      ],
      brochureUrl: "docs/brochures/lifex-dental-ppo-1500-brochure.pdf",
      sbcUrl: "docs/brochures/lifex-dental-ppo-1500-brochure.pdf",
      description: "Humana Dental PPO (Life Extension PPO), $1,500 annual max. Not sold in AK, GA, LA, SD, TX, or WV — the Dental TRP plan is offered in those states instead."
    },
    {
      id: "lifex-dental-ppo-unlimited-ortho",
      program: "lifex",
      standalone: false,
      category: "supplemental",
      subType: "Dental",
      carrier: "Humana (LifeX Research Corp)",
      planName: "Dental PPO Unlimited + $1,000 Ortho",
      tier: "N/A",
      monthlyPriceIndividual: 59.48,
      monthlyPriceFamily: 220.49,
      rateTiers: [
        { label: "Employee", price: 59.48 },
        { label: "Employee + Spouse", price: 118.95 },
        { label: "Employee + Child(ren)", price: 159.01 },
        { label: "Family", price: 220.49 }
      ],
      deductible: 50,
      outOfPocketMax: null,
      states: ["AL", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "TN", "UT", "VT", "VA", "WA", "WI", "WY"],
      keyBenefits: [
        "Humana PPO/Traditional Preferred network",
        "Unlimited annual maximum for preventive, basic, and major services",
        "Adult & child orthodontia: 50% coverage up to $1,000 lifetime max",
        "100% preventive care, no deductible (exams, cleanings, x-rays)",
        "80% basic services after deductible (fillings, extractions)",
        "50% major services after deductible (crowns, bridges, dentures)"
      ],
      brochureUrl: "docs/brochures/lifex-dental-ppo-unlimited-ortho-brochure.pdf",
      sbcUrl: "docs/brochures/lifex-dental-ppo-unlimited-ortho-brochure.pdf",
      description: "Humana Dental PPO (Life Extension PPO), unlimited annual max with $1,000 adult/child orthodontia. Not sold in AK, GA, LA, SD, TX, or WV — the Dental TRP plan is offered in those states instead."
    },
    {
      id: "lifex-dental-trp-1500",
      program: "lifex",
      standalone: false,
      category: "supplemental",
      subType: "Dental",
      carrier: "Humana (LifeX Research Corp)",
      planName: "Dental TRP $1,500 Annual Max",
      tier: "N/A",
      monthlyPriceIndividual: 45.50,
      monthlyPriceFamily: 161.52,
      rateTiers: [
        { label: "Employee", price: 45.50 },
        { label: "Employee + Spouse", price: 91.00 },
        { label: "Employee + Child(ren)", price: 116.03 },
        { label: "Family", price: 161.52 }
      ],
      deductible: 50,
      outOfPocketMax: null,
      states: ["AK", "GA", "LA", "SD", "TX", "WV"],
      keyBenefits: [
        "Humana Traditional Preferred (TRP) network",
        "$1,500 annual maximum + 30% extended coverage after it's met",
        "100% preventive care, no deductible, both in- and out-of-network (exams, cleanings, x-rays)",
        "80% basic services after deductible (fillings, extractions)",
        "50% major services after deductible (crowns, bridges, dentures)",
        "$50 individual / $150 family deductible"
      ],
      brochureUrl: "docs/brochures/lifex-dental-trp-1500-brochure.pdf",
      sbcUrl: "docs/brochures/lifex-dental-trp-1500-brochure.pdf",
      description: "Humana Dental Traditional Preferred (Life Extension TRP), $1,500 annual max. Only sold in AK, GA, LA, SD, TX, and WV — the Dental PPO plan is offered everywhere else."
    },
    {
      id: "lifex-dental-trp-unlimited-ortho",
      program: "lifex",
      standalone: false,
      category: "supplemental",
      subType: "Dental",
      carrier: "Humana (LifeX Research Corp)",
      planName: "Dental TRP Unlimited + $1,000 Ortho",
      tier: "N/A",
      monthlyPriceIndividual: 53.98,
      monthlyPriceFamily: 200.97,
      rateTiers: [
        { label: "Employee", price: 53.98 },
        { label: "Employee + Spouse", price: 107.96 },
        { label: "Employee + Child(ren)", price: 144.99 },
        { label: "Family", price: 200.97 }
      ],
      deductible: 50,
      outOfPocketMax: null,
      states: ["AK", "GA", "LA", "SD", "TX", "WV"],
      keyBenefits: [
        "Humana Traditional Preferred (TRP) network",
        "Unlimited annual maximum for preventive, basic, and major services",
        "Adult & child orthodontia: 50% coverage up to $1,000 lifetime max",
        "100% preventive care, no deductible, both in- and out-of-network (exams, cleanings, x-rays)",
        "80% basic services after deductible (fillings, extractions)",
        "50% major services after deductible (crowns, bridges, dentures)"
      ],
      brochureUrl: "docs/brochures/lifex-dental-trp-unlimited-ortho-brochure.pdf",
      sbcUrl: "docs/brochures/lifex-dental-trp-unlimited-ortho-brochure.pdf",
      description: "Humana Dental Traditional Preferred (Life Extension TRP), unlimited annual max with $1,000 adult/child orthodontia. Only sold in AK, GA, LA, SD, TX, and WV — the Dental PPO plan is offered everywhere else."
    },
    {
      id: "lifex-vision-150",
      program: "lifex",
      standalone: false,
      category: "supplemental",
      subType: "Vision",
      carrier: "Humana (LifeX Research Corp)",
      planName: "Vision 150",
      tier: "N/A",
      monthlyPriceIndividual: 10.74,
      monthlyPriceFamily: 29.04,
      rateTiers: [
        { label: "Employee", price: 10.74 },
        { label: "Employee + Spouse", price: 19.46 },
        { label: "Employee + Child(ren)", price: 18.48 },
        { label: "Family", price: 29.04 }
      ],
      deductible: 0,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "$10 eye exam with dilation as necessary",
        "$150 frame allowance (20% off balance) every 12 months",
        "$10 copay standard single/bifocal/trifocal/lenticular lenses",
        "$150 allowance for conventional contact lenses, $0 for disposable (in lieu of glasses)",
        "Diabetic eye care covered at $0 copay",
        "Exam, lenses/contacts, and frame each covered once every 12 months"
      ],
      brochureUrl: "docs/brochures/lifex-vision-150-brochure.pdf",
      sbcUrl: "docs/brochures/lifex-vision-150-brochure.pdf",
      description: "Humana Vision 150 (Life Extension Vision)."
    },

    /* ---- Ameritas PrimeStar Dental & Vision, loaded 2026-08-18 ----
       NOTE: owner states these are available in all states, with no
       out-of-network coverage in TX. The source brochure's fine print lists
       availability in only ~29 states + DC (AL, AR, AZ, CA, CO, DC, DE, HI,
       IA, IN, KS, KY, ME, MI, MN, NC, ND, NE, NH, NV, OK, OR, SC, SD, TN, UT,
       VT, WV, WY) and does not mention TX at all — flagging this discrepancy
       for review; states are set to ALL per the owner's direction. */

    {
      id: "ameritas-dental-care-lite",
      program: "ameritas",
      category: "supplemental",
      subType: "Dental",
      carrier: "Ameritas",
      planName: "PrimeStar Care Lite",
      tier: "N/A",
      monthlyPriceIndividual: null,
      monthlyPriceFamily: null,
      priceNote: "Rated by state & county — quote by request",
      deductible: 50,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "No waiting periods; Preventive Plus (preventive care doesn't count against your annual max)",
        "$750 basic & major annual max (day one), $1,500 after year one",
        "100% in-network / 70% out-of-network preventive care (exams, cleanings, bitewing x-rays)",
        "50%→80% in-network basic services after deductible (fillings, sealants, space maintainers)",
        "10%→20% in-network major services after deductible (crowns, bridges, dentures, root canals)",
        "No child orthodontia or hearing benefit on this tier",
        "No out-of-network coverage for Texas residents"
      ],
      brochureUrl: "docs/brochures/ameritas-dental-brochure.pdf",
      sbcUrl: null,
      description: "Ameritas PrimeStar Care Lite — the entry-level PrimeStar dental plan, best for people who mainly want preventive care covered. Rated by state and county — request a personalized quote."
    },
    {
      id: "ameritas-dental-care-boost",
      program: "ameritas",
      category: "supplemental",
      subType: "Dental",
      carrier: "Ameritas",
      planName: "PrimeStar Care Boost",
      tier: "N/A",
      monthlyPriceIndividual: null,
      monthlyPriceFamily: null,
      priceNote: "Rated by state & county — quote by request",
      deductible: 50,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "No waiting periods; Preventive Plus (preventive care doesn't count against your annual max)",
        "$1,000 basic & major annual max (day one), $2,500 after year one",
        "100% in-network / 70% out-of-network preventive care",
        "65%→80% in-network basic services after deductible (fillings, simple extractions)",
        "20%→50% in-network major services after deductible, includes implants and teeth whitening",
        "Child orthodontia (under 19): 15%→50% coverage, $1,000 lifetime max",
        "No out-of-network coverage for Texas residents"
      ],
      brochureUrl: "docs/brochures/ameritas-dental-brochure.pdf",
      sbcUrl: null,
      description: "Ameritas PrimeStar Care Boost — a balanced family plan that adds child orthodontia and implant coverage. Rated by state and county — request a personalized quote."
    },
    {
      id: "ameritas-dental-care-complete",
      program: "ameritas",
      category: "supplemental",
      subType: "Dental",
      carrier: "Ameritas",
      planName: "PrimeStar Care Complete",
      tier: "N/A",
      monthlyPriceIndividual: null,
      monthlyPriceFamily: null,
      priceNote: "Rated by state & county — quote by request",
      deductible: 50,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "No waiting periods; Preventive Plus (preventive care doesn't count against your annual max)",
        "$2,000 basic & major annual max (day one), $3,500 after year one",
        "100% in-network / 80% out-of-network preventive care",
        "80%→90% in-network basic services after deductible (fillings, simple extractions)",
        "20%→50% in-network major services after deductible, includes implants",
        "Hearing benefit: 50% of hearing aid cost, $200→$400/ear, plus a $75 annual hearing exam",
        "No out-of-network coverage for Texas residents"
      ],
      brochureUrl: "docs/brochures/ameritas-dental-brochure.pdf",
      sbcUrl: null,
      description: "Ameritas PrimeStar Care Complete — the most robust PrimeStar tier, adding a hearing benefit for mature individuals (no child orthodontia on this tier). Rated by state and county — request a personalized quote."
    },
    {
      id: "ameritas-vision-choice-vsp",
      program: "ameritas",
      category: "supplemental",
      subType: "Vision",
      carrier: "Ameritas",
      planName: "Choice Vision (VSP)",
      tier: "N/A",
      network: "VSP",
      monthlyPriceIndividual: 10.10,
      monthlyPriceFamily: null,
      priceUnitLabel: "varies by state, /mo",
      rateTable: {
        rowHeader: "State",
        columns: ["Policyholder", "Policyholder + 1 Dependent", "Policyholder + 2+ Dependents"],
        rows: [
          { label: "All other states", prices: [16.34, 30.07, 44.94] },
          { label: "FL, MS", prices: [13.07, 24.06, 35.95] },
          { label: "MN", prices: [10.10, 18.26, 26.96] },
          { label: "MI, NC", prices: [11.88, 21.48, 31.72] }
        ]
      },
      deductible: 10,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "VSP network — one of the largest vision networks in the country (Costco Optical, Sam's Club, Visionworks, Walmart, eyeconic.com)",
        "No waiting periods, no enrollment fees",
        "Exam and eyeglass lenses/frames covered in full in-network, once every 12 months",
        "$150 frame allowance in-network",
        "Benefits apply to contacts OR frames each year, not both",
        "Rate varies by state — see the full pricing table"
      ],
      brochureUrl: "docs/brochures/ameritas-vision-brochure.pdf",
      sbcUrl: null,
      description: "Ameritas PrimeStar Vision, Choice Vision plan on the VSP network. Rate shown is the lowest state-tier price (MN) — see the full state pricing table for your rate."
    },
    {
      id: "ameritas-vision-select-eyemed",
      program: "ameritas",
      category: "supplemental",
      subType: "Vision",
      carrier: "Ameritas",
      planName: "Select Vision (EyeMed)",
      tier: "N/A",
      network: "EyeMed",
      monthlyPriceIndividual: 6.15,
      monthlyPriceFamily: null,
      priceUnitLabel: "varies by state, /mo",
      rateTable: {
        rowHeader: "State",
        columns: ["Policyholder", "Policyholder + 1 Dependent", "Policyholder + 2+ Dependents"],
        rows: [
          { label: "All other states", prices: [10.67, 19.63, 29.34] },
          { label: "FL, MS", prices: [8.54, 15.70, 23.47] },
          { label: "MN", prices: [6.15, 11.46, 16.83] },
          { label: "MI, NC", prices: [7.24, 13.48, 19.80] }
        ]
      },
      deductible: 25,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "EyeMed network — large national network including LensCrafters, Pearle Vision, Target Optical, Glasses.com",
        "No waiting periods, no enrollment fees",
        "Exam covered in full in-network every 12 months; lenses/frames every 24 months",
        "$130 frame allowance in-network",
        "Benefits apply to contacts AND frames each year (subject to frequency)",
        "Rate varies by state — see the full pricing table"
      ],
      brochureUrl: "docs/brochures/ameritas-vision-brochure.pdf",
      sbcUrl: null,
      description: "Ameritas PrimeStar Vision, Select Vision plan on the EyeMed network — generally the lower-cost of the two Ameritas vision options. Rate shown is the lowest state-tier price (MN) — see the full state pricing table for your rate."
    },

    /* ---- Solstice Dental & Vision (via Health & Wellness Education
       Association / HWEA), loaded 2026-08-19. Owner-provided retail
       pricing (not derived from the source brochures, which contain
       benefit schedules only, no premiums). Owner confirmed the
       standalone Solstice Vision PPO plan is NOT sold on its own, so it
       is not listed here. ---- */

    {
      id: "solstice-dhmo",
      program: "solstice",
      category: "supplemental",
      subType: "Dental",
      carrier: "Solstice",
      planName: "Solstice DHMO Dental (Plan S700B)",
      tier: "N/A",
      monthlyPriceIndividual: 59.99,
      monthlyPriceFamily: 114.99,
      rateTiers: [
        { label: "Employee", price: 59.99 },
        { label: "Employee + Spouse", price: 84.99 },
        { label: "Employee + Children", price: 94.99 },
        { label: "Employee + Family", price: 114.99 }
      ],
      deductible: 0,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "$0 copay for exams, cleanings, X-rays, and most amalgam fillings — no deductibles, no annual maximum, no claim forms",
        "Porcelain/ceramic crowns at a $245 copay; anterior root canal at a $110 copay; simple extractions at a $20 copay",
        "No waiting periods — coverage starts on the effective date",
        "Adult orthodontia available at a $2,200–$2,350 flat copay",
        "Offered through Health & Wellness Education Association (HWEA)"
      ],
      brochureUrl: "docs/brochures/solstice-dhmo-brochure.pdf",
      sbcUrl: null,
      description: "Solstice DHMO Dental (Plan S700B), offered through Health & Wellness Education Association (HWEA). Flat-copay DHMO plan — no deductibles, no annual maximum, and no claim forms to submit."
    },
    {
      id: "solstice-dhmo-vision",
      program: "solstice",
      category: "supplemental",
      subType: "Dental & Vision",
      carrier: "Solstice",
      planName: "Solstice DHMO Dental + Vision (Plan S700B)",
      tier: "N/A",
      monthlyPriceIndividual: 79.98,
      monthlyPriceFamily: 164.98,
      rateTiers: [
        { label: "Employee", price: 79.98 },
        { label: "Employee + Spouse", price: 119.98 },
        { label: "Employee + Children", price: 134.98 },
        { label: "Employee + Family", price: 164.98 }
      ],
      deductible: 0,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "Bundles the Solstice DHMO Dental plan (S700B) with the Solstice Vision SV6 plan for one combined premium",
        "$0 copay for dental exams, cleanings, X-rays, and most amalgam fillings — no deductibles or annual maximum",
        "$10 vision exam copay, $25 copay for eyeglasses (lenses & frame) or contacts, $100 frame allowance",
        "Vision exam, lenses/frame, or contacts each covered once every 12 months",
        "Offered through Health & Wellness Education Association (HWEA)"
      ],
      brochureUrl: "docs/brochures/solstice-dhmo-vision-brochure.pdf",
      sbcUrl: null,
      description: "Solstice DHMO Dental (Plan S700B) bundled with the Solstice Vision SV6 plan — one premium covers both dental and vision. Offered through Health & Wellness Education Association (HWEA)."
    },
    {
      id: "solstice-ppo",
      program: "solstice",
      category: "supplemental",
      subType: "Dental",
      carrier: "Solstice",
      planName: "Solstice PPO Dental (Plan 11029)",
      tier: "N/A",
      monthlyPriceIndividual: 89.99,
      monthlyPriceFamily: 245.99,
      rateTiers: [
        { label: "Employee", price: 89.99 },
        { label: "Employee + Spouse", price: 145.99 },
        { label: "Employee + Children", price: 174.99 },
        { label: "Employee + Family", price: 245.99 }
      ],
      deductible: 50,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "See any licensed dentist — network or out-of-network — at the same benefit percentages",
        "100% coverage for preventive & diagnostic services (exams, cleanings, X-rays, fluoride, sealants)",
        "80% coverage for basic services (fillings, simple extractions, oral surgery)",
        "50% coverage for major services (crowns, dentures, bridges)",
        "$50 individual / $150 family annual deductible; $1,500 per person annual maximum (network + out-of-network combined)",
        "Solstice BenefitsBooster included — annual maximum increases the longer you stay enrolled"
      ],
      brochureUrl: "docs/brochures/solstice-ppo-brochure.pdf",
      sbcUrl: null,
      description: "Solstice PPO Dental (Plan 11029), offered through Health & Wellness Education Association (HWEA). Freedom-of-choice PPO dental — no network required."
    },
    {
      id: "solstice-ppo-vision",
      program: "solstice",
      category: "supplemental",
      subType: "Dental & Vision",
      carrier: "Solstice",
      planName: "Solstice PPO Dental + Vision (Plan 11029)",
      tier: "N/A",
      monthlyPriceIndividual: 109.98,
      monthlyPriceFamily: 295.98,
      rateTiers: [
        { label: "Employee", price: 109.98 },
        { label: "Employee + Spouse", price: 180.98 },
        { label: "Employee + Children", price: 214.98 },
        { label: "Employee + Family", price: 295.98 }
      ],
      deductible: 50,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "Bundles the Solstice PPO Dental plan (Plan 11029) with vision coverage for one combined premium",
        "100% coverage for preventive & diagnostic dental services; 80% basic, 50% major services",
        "See any licensed dentist — network or out-of-network — at the same benefit percentages",
        "$50 individual / $150 family annual deductible; $1,500 per person annual dental maximum",
        "Offered through Health & Wellness Education Association (HWEA)"
      ],
      brochureUrl: "docs/brochures/solstice-ppo-vision-brochure.pdf",
      sbcUrl: null,
      description: "Solstice PPO Dental (Plan 11029) bundled with vision coverage — one premium for both dental and vision. Offered through Health & Wellness Education Association (HWEA)."
    },

    /* ---- Enroll Prime major medical (AFI, MedAccess, MedValue, MedMax,
       Med Performance, AHW MEC) and Cigna Dental, loaded 2026-08-19.
       AFI/MedAccess/MedValue/MedMax/Med Performance pricing pulled directly
       from each brochure's own rate table. AHW MEC plan pricing and Cigna
       Dental pricing are owner-provided (those brochures are benefit
       schedules only, no premiums listed). Breakpoint Supps intentionally
       excluded per owner decision. ---- */

    {
      id: "enroll-prime-afi-hsa-8050",
      program: "enroll-prime",
      category: "major-medical",
      subType: "HSA PPO",
      carrier: "AFI",
      planName: "AFI HSA 8050",
      tier: "N/A",
      network: "PHCS",
      monthlyPriceIndividual: 585.58,
      monthlyPriceFamily: 1300.15,
      rateTiers: [
        {
          label: "Employee",
          price: 585.58
        },
        {
          label: "Employee & Spouse",
          price: 943.01
        },
        {
          label: "Employee & Child(ren)",
          price: 1045.14
        },
        {
          label: "Family",
          price: 1300.15
        }
      ],
      deductible: 8050,
      outOfPocketMax: 8050,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "PHCS PPO network, accepted in all 50 states",
        "$8,050 individual / $16,100 family deductible (in-network), 0% coinsurance after deductible",
        "$0 copay preventive care and unlimited $0 copay telemedicine",
        "HSA-eligible plan — premium includes a $25/mo contribution toward your HSA",
        "$20,000 Humana term life insurance included for the primary member"
      ],
      brochureUrl: "docs/brochures/enroll-prime-afi-brochure.pdf",
      sbcUrl: null,
      description: "AFI HSA 8050 on the PHCS PPO network — the lowest-premium AFI option, HSA-eligible with a built-in monthly HSA contribution."
    },
    {
      id: "enroll-prime-afi-hsa-3500",
      program: "enroll-prime",
      category: "major-medical",
      subType: "HSA PPO",
      carrier: "AFI",
      planName: "AFI HSA 3500",
      tier: "N/A",
      network: "PHCS",
      monthlyPriceIndividual: 685.81,
      monthlyPriceFamily: 1805.5,
      rateTiers: [
        {
          label: "Employee",
          price: 685.81
        },
        {
          label: "Employee & Spouse",
          price: 1307.57
        },
        {
          label: "Employee & Child(ren)",
          price: 1189.78
        },
        {
          label: "Family",
          price: 1805.5
        }
      ],
      deductible: 3500,
      outOfPocketMax: 7000,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "PHCS PPO network, accepted in all 50 states",
        "$3,500 individual / $7,000 family deductible (in-network), 30% coinsurance after deductible",
        "$0 copay preventive care and unlimited $0 copay telemedicine",
        "HSA-eligible — you're free to fund an HSA of your choice (no built-in contribution on this tier)",
        "$20,000 Humana term life insurance included for the primary member"
      ],
      brochureUrl: "docs/brochures/enroll-prime-afi-brochure.pdf",
      sbcUrl: null,
      description: "AFI HSA 3500 on the PHCS PPO network — a lower-deductible HSA option than the 8050 tier."
    },
    {
      id: "enroll-prime-afi-copay-4500",
      program: "enroll-prime",
      category: "major-medical",
      subType: "Copay PPO",
      carrier: "AFI",
      planName: "AFI Copay 4500",
      tier: "N/A",
      network: "PHCS",
      monthlyPriceIndividual: 722.62,
      monthlyPriceFamily: 1841.97,
      rateTiers: [
        {
          label: "Employee",
          price: 722.62
        },
        {
          label: "Employee & Spouse",
          price: 1389.73
        },
        {
          label: "Employee & Child(ren)",
          price: 1273.36
        },
        {
          label: "Family",
          price: 1841.97
        }
      ],
      deductible: 4500,
      outOfPocketMax: 8150,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "PHCS PPO network, accepted in all 50 states",
        "$40 copay primary care, $75 copay specialist, $90 copay urgent care — no deductible on office visits",
        "$4,500 individual / $9,000 family deductible, 30% coinsurance after deductible on hospital/surgical care",
        "$0 copay preventive care and unlimited $0 copay telemedicine",
        "$20,000 Humana term life insurance included for the primary member"
      ],
      brochureUrl: "docs/brochures/enroll-prime-afi-brochure.pdf",
      sbcUrl: null,
      description: "AFI Copay 4500 on the PHCS PPO network — flat copays for everyday visits with coinsurance on facility care."
    },
    {
      id: "enroll-prime-afi-copay-3500",
      program: "enroll-prime",
      category: "major-medical",
      subType: "Copay PPO",
      carrier: "AFI",
      planName: "AFI Copay 3500",
      tier: "N/A",
      network: "PHCS",
      monthlyPriceIndividual: 815.44,
      monthlyPriceFamily: 2096.72,
      rateTiers: [
        {
          label: "Employee",
          price: 815.44
        },
        {
          label: "Employee & Spouse",
          price: 1460.45
        },
        {
          label: "Employee & Child(ren)",
          price: 1427.43
        },
        {
          label: "Family",
          price: 2096.72
        }
      ],
      deductible: 3500,
      outOfPocketMax: 7350,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "PHCS PPO network, accepted in all 50 states",
        "$40 copay primary care, $75 copay specialist, $90 copay urgent care — no deductible on office visits",
        "$3,500 individual / $7,000 family deductible, 20% coinsurance after deductible on hospital/surgical care",
        "$0 copay preventive care and unlimited $0 copay telemedicine",
        "$20,000 Humana term life insurance included for the primary member"
      ],
      brochureUrl: "docs/brochures/enroll-prime-afi-brochure.pdf",
      sbcUrl: null,
      description: "AFI Copay 3500 on the PHCS PPO network — the richest AFI copay plan, with the lowest coinsurance after deductible."
    },
    {
      id: "enroll-prime-medaccess-mvp-basic",
      program: "enroll-prime",
      category: "major-medical",
      subType: "Fixed Indemnity PPO",
      carrier: "MedAccess",
      planName: "MedAccess MVP Basic",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 432.84,
      monthlyPriceFamily: null,
      priceUnitLabel: "varies by age, /mo",
      rateTable: {
        rowHeader: "Age Band",
        columns: [
          "Employee",
          "Employee & Spouse",
          "Employee & Child(ren)",
          "Family"
        ],
        rows: [
          {
            label: "18-45",
            prices: [
              432.84,
              776.12,
              670.15,
              997.01
            ]
          },
          {
            label: "46-64",
            prices: [
              550.0,
              878.57,
              777.14,
              1090.0
            ]
          }
        ]
      },
      deductible: 0,
      outOfPocketMax: 7350,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network, $0 deductible",
        "$25 copay primary care (6 visits/yr), $50 copay specialist (6 visits/yr)",
        "$350 copay per inpatient hospital admission (3 days/yr)",
        "$0 copay unlimited telemedicine",
        "$7,350 individual / $14,700 family out-of-pocket maximum"
      ],
      brochureUrl: "docs/brochures/enroll-prime-medaccess-brochure.pdf",
      sbcUrl: null,
      description: "MedAccess MVP Basic on the First Health network — a $0-deductible copay plan. Rate shown is the youngest age band (18-45) — see the full age-band pricing table."
    },
    {
      id: "enroll-prime-medaccess-mvp-pro",
      program: "enroll-prime",
      category: "major-medical",
      subType: "Fixed Indemnity PPO",
      carrier: "MedAccess",
      planName: "MedAccess MVP Pro",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 567.16,
      monthlyPriceFamily: null,
      priceUnitLabel: "varies by age, /mo",
      rateTable: {
        rowHeader: "Age Band",
        columns: [
          "Employee",
          "Employee & Spouse",
          "Employee & Child(ren)",
          "Family"
        ],
        rows: [
          {
            label: "18-45",
            prices: [
              567.16,
              1097.01,
              886.57,
              1455.22
            ]
          },
          {
            label: "46-64",
            prices: [
              714.29,
              1221.43,
              1020.0,
              1564.29
            ]
          }
        ]
      },
      deductible: 0,
      outOfPocketMax: 5000,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network, $0 deductible",
        "$15 copay primary care (12 visits/yr), $25 copay specialist (12 visits/yr)",
        "$350 copay per inpatient hospital admission (10 days/yr)",
        "Maternity coverage included after a 12-month waiting period",
        "$5,000 individual / $10,000 family out-of-pocket maximum"
      ],
      brochureUrl: "docs/brochures/enroll-prime-medaccess-brochure.pdf",
      sbcUrl: null,
      description: "MedAccess MVP Pro on the First Health network — richer copays and higher visit limits than MVP Basic. Rate shown is the youngest age band (18-45) — see the full age-band pricing table."
    },
    {
      id: "enroll-prime-medvalue-2000",
      program: "enroll-prime",
      category: "major-medical",
      subType: "High-Deductible PPO",
      carrier: "MedValue",
      planName: "MedValue 2000",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 319.99,
      monthlyPriceFamily: null,
      priceUnitLabel: "varies by age, /mo",
      rateTable: {
        rowHeader: "Age Band",
        columns: [
          "Employee",
          "Employee & Spouse",
          "Employee & Child(ren)",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              319.99,
              639.99,
              629.99,
              879.99
            ]
          },
          {
            label: "30-44",
            prices: [
              379.99,
              679.99,
              669.99,
              939.99
            ]
          },
          {
            label: "45-54",
            prices: [
              409.99,
              719.99,
              709.99,
              989.99
            ]
          },
          {
            label: "55-64",
            prices: [
              459.99,
              739.99,
              719.99,
              1029.99
            ]
          }
        ]
      },
      deductible: 2000,
      outOfPocketMax: 9200,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — 5,700+ hospitals, 993,000+ providers nationwide",
        "$0 copay telemedicine (primary care, urgent care, mental health) — deductible does not apply",
        "100% covered preventive care, no deductible",
        "$50 copay office/specialist/urgent care visits after deductible (4 visits/yr combined)",
        "$2,000 individual / $4,000 family deductible; $9,200 individual / $18,400 family out-of-pocket max"
      ],
      brochureUrl: "docs/brochures/enroll-prime-medvalue-2000-brochure.pdf",
      sbcUrl: null,
      description: "MedValue 2000 on the First Health PPO network — a high-deductible plan for unexpected, major medical events. Rate shown is the youngest age band (18-29) — see the full age-band pricing table."
    },
    {
      id: "enroll-prime-medvalue-4000",
      program: "enroll-prime",
      category: "major-medical",
      subType: "High-Deductible PPO",
      carrier: "MedValue",
      planName: "MedValue 4000",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 279.99,
      monthlyPriceFamily: null,
      priceUnitLabel: "varies by age, /mo",
      rateTable: {
        rowHeader: "Age Band",
        columns: [
          "Employee",
          "Employee & Spouse",
          "Employee & Child(ren)",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              279.99,
              599.99,
              589.99,
              839.99
            ]
          },
          {
            label: "30-44",
            prices: [
              339.99,
              629.99,
              619.99,
              879.99
            ]
          },
          {
            label: "45-54",
            prices: [
              369.99,
              669.99,
              659.99,
              949.99
            ]
          },
          {
            label: "55-64",
            prices: [
              419.99,
              699.99,
              689.99,
              969.99
            ]
          }
        ]
      },
      deductible: 4000,
      outOfPocketMax: 9200,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — 5,700+ hospitals, 993,000+ providers nationwide",
        "$0 copay telemedicine (primary care, urgent care, mental health) — deductible does not apply",
        "100% covered preventive care, no deductible",
        "$50 copay office/specialist/urgent care visits after deductible (4 visits/yr combined)",
        "$4,000 individual / $8,000 family deductible; $9,200 individual / $18,400 family out-of-pocket max"
      ],
      brochureUrl: "docs/brochures/enroll-prime-medvalue-4000-brochure.pdf",
      sbcUrl: null,
      description: "MedValue 4000 on the First Health PPO network — a high-deductible plan for unexpected, major medical events. Rate shown is the youngest age band (18-29) — see the full age-band pricing table."
    },
    {
      id: "enroll-prime-medvalue-6000",
      program: "enroll-prime",
      category: "major-medical",
      subType: "High-Deductible PPO",
      carrier: "MedValue",
      planName: "MedValue 6000",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 259.99,
      monthlyPriceFamily: null,
      priceUnitLabel: "varies by age, /mo",
      rateTable: {
        rowHeader: "Age Band",
        columns: [
          "Employee",
          "Employee & Spouse",
          "Employee & Child(ren)",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              259.99,
              579.99,
              569.99,
              819.99
            ]
          },
          {
            label: "30-44",
            prices: [
              294.99,
              609.99,
              593.99,
              859.99
            ]
          },
          {
            label: "45-54",
            prices: [
              349.99,
              659.99,
              639.99,
              929.99
            ]
          },
          {
            label: "55-64",
            prices: [
              399.99,
              689.99,
              649.99,
              949.99
            ]
          }
        ]
      },
      deductible: 6000,
      outOfPocketMax: 9200,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — 5,700+ hospitals, 993,000+ providers nationwide",
        "$0 copay telemedicine (primary care, urgent care, mental health) — deductible does not apply",
        "100% covered preventive care, no deductible",
        "$50 copay office/specialist/urgent care visits after deductible (4 visits/yr combined)",
        "$6,000 individual / $12,000 family deductible; $9,200 individual / $18,400 family out-of-pocket max"
      ],
      brochureUrl: "docs/brochures/enroll-prime-medvalue-6000-brochure.pdf",
      sbcUrl: null,
      description: "MedValue 6000 on the First Health PPO network — a high-deductible plan for unexpected, major medical events. Rate shown is the youngest age band (18-29) — see the full age-band pricing table."
    },
    {
      id: "enroll-prime-medmax-250",
      program: "enroll-prime",
      category: "major-medical",
      subType: "Deductible-Value PPO",
      carrier: "MedMax",
      planName: "MedMax 250",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 369,
      monthlyPriceFamily: null,
      priceUnitLabel: "varies by age, /mo",
      rateTable: {
        rowHeader: "Age Band",
        columns: [
          "Employee",
          "Employee & Spouse",
          "Employee & Child(ren)",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              369,
              689,
              709,
              959
            ]
          },
          {
            label: "30-44",
            prices: [
              439,
              759,
              739,
              999
            ]
          },
          {
            label: "45-54",
            prices: [
              469,
              769,
              759,
              1049
            ]
          },
          {
            label: "55-64",
            prices: [
              519,
              789,
              769,
              1079
            ]
          }
        ]
      },
      deductible: 250,
      outOfPocketMax: 9200,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — 5,700+ hospitals, 993,000+ providers nationwide",
        "$0 copay telemedicine (primary care, urgent care, mental health) — deductible does not apply",
        "$50 copay combined PCP / specialist / urgent care / chiropractic visits (10 visits/yr)",
        "$1,000 copay per inpatient hospital admission (2 admissions/yr, 10-day limit)",
        "$250 individual / $500 family deductible; $9,200 individual / $18,400 family out-of-pocket max"
      ],
      brochureUrl: "docs/brochures/enroll-prime-medmax-brochure.pdf",
      sbcUrl: null,
      description: "MedMax 250 on the First Health PPO network. Rate shown is the youngest age band (18-29) — see the full age-band pricing table."
    },
    {
      id: "enroll-prime-medmax-500",
      program: "enroll-prime",
      category: "major-medical",
      subType: "Deductible-Value PPO",
      carrier: "MedMax",
      planName: "MedMax 500",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 349,
      monthlyPriceFamily: null,
      priceUnitLabel: "varies by age, /mo",
      rateTable: {
        rowHeader: "Age Band",
        columns: [
          "Employee",
          "Employee & Spouse",
          "Employee & Child(ren)",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              349,
              669,
              659,
              909
            ]
          },
          {
            label: "30-44",
            prices: [
              409,
              709,
              699,
              969
            ]
          },
          {
            label: "45-54",
            prices: [
              439,
              749,
              739,
              1019
            ]
          },
          {
            label: "55-64",
            prices: [
              489,
              769,
              749,
              1059
            ]
          }
        ]
      },
      deductible: 500,
      outOfPocketMax: 9200,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — 5,700+ hospitals, 993,000+ providers nationwide",
        "$0 copay telemedicine (primary care, urgent care, mental health) — deductible does not apply",
        "$50 copay combined PCP / specialist / urgent care / chiropractic visits (10 visits/yr)",
        "$1,000 copay per inpatient hospital admission (2 admissions/yr, 10-day limit)",
        "$500 individual / $1,000 family deductible; $9,200 individual / $18,400 family out-of-pocket max"
      ],
      brochureUrl: "docs/brochures/enroll-prime-medmax-brochure.pdf",
      sbcUrl: null,
      description: "MedMax 500 on the First Health PPO network. Rate shown is the youngest age band (18-29) — see the full age-band pricing table."
    },
    {
      id: "enroll-prime-medmax-750",
      program: "enroll-prime",
      category: "major-medical",
      subType: "Deductible-Value PPO",
      carrier: "MedMax",
      planName: "MedMax 750",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 329,
      monthlyPriceFamily: null,
      priceUnitLabel: "varies by age, /mo",
      rateTable: {
        rowHeader: "Age Band",
        columns: [
          "Employee",
          "Employee & Spouse",
          "Employee & Child(ren)",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              329,
              649,
              639,
              889
            ]
          },
          {
            label: "30-44",
            prices: [
              389,
              679,
              669,
              939
            ]
          },
          {
            label: "45-54",
            prices: [
              419,
              719,
              709,
              999
            ]
          },
          {
            label: "55-64",
            prices: [
              469,
              749,
              729,
              1019
            ]
          }
        ]
      },
      deductible: 750,
      outOfPocketMax: 9200,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — 5,700+ hospitals, 993,000+ providers nationwide",
        "$0 copay telemedicine (primary care, urgent care, mental health) — deductible does not apply",
        "$50 copay combined PCP / specialist / urgent care / chiropractic visits (10 visits/yr)",
        "$1,000 copay per inpatient hospital admission (2 admissions/yr, 10-day limit)",
        "$750 individual / $1,500 family deductible; $9,200 individual / $18,400 family out-of-pocket max"
      ],
      brochureUrl: "docs/brochures/enroll-prime-medmax-brochure.pdf",
      sbcUrl: null,
      description: "MedMax 750 on the First Health PPO network. Rate shown is the youngest age band (18-29) — see the full age-band pricing table."
    },
    {
      id: "enroll-prime-medmax-1000",
      program: "enroll-prime",
      category: "major-medical",
      subType: "Deductible-Value PPO",
      carrier: "MedMax",
      planName: "MedMax 1000",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 309,
      monthlyPriceFamily: null,
      priceUnitLabel: "varies by age, /mo",
      rateTable: {
        rowHeader: "Age Band",
        columns: [
          "Employee",
          "Employee & Spouse",
          "Employee & Child(ren)",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              309,
              629,
              619,
              869
            ]
          },
          {
            label: "30-44",
            prices: [
              369,
              659,
              649,
              909
            ]
          },
          {
            label: "45-54",
            prices: [
              399,
              699,
              689,
              979
            ]
          },
          {
            label: "55-64",
            prices: [
              449,
              729,
              719,
              999
            ]
          }
        ]
      },
      deductible: 1000,
      outOfPocketMax: 9200,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — 5,700+ hospitals, 993,000+ providers nationwide",
        "$0 copay telemedicine (primary care, urgent care, mental health) — deductible does not apply",
        "$50 copay combined PCP / specialist / urgent care / chiropractic visits (10 visits/yr)",
        "$1,000 copay per inpatient hospital admission (2 admissions/yr, 10-day limit)",
        "$1,000 individual / $2,000 family deductible; $9,200 individual / $18,400 family out-of-pocket max"
      ],
      brochureUrl: "docs/brochures/enroll-prime-medmax-brochure.pdf",
      sbcUrl: null,
      description: "MedMax 1000 on the First Health PPO network. Rate shown is the youngest age band (18-29) — see the full age-band pricing table."
    },
    {
      id: "enroll-prime-medmax-1500",
      program: "enroll-prime",
      category: "major-medical",
      subType: "Deductible-Value PPO",
      carrier: "MedMax",
      planName: "MedMax 1500",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 289,
      monthlyPriceFamily: null,
      priceUnitLabel: "varies by age, /mo",
      rateTable: {
        rowHeader: "Age Band",
        columns: [
          "Employee",
          "Employee & Spouse",
          "Employee & Child(ren)",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              289,
              609,
              599,
              849
            ]
          },
          {
            label: "30-44",
            prices: [
              339,
              639,
              623,
              889
            ]
          },
          {
            label: "45-54",
            prices: [
              379,
              689,
              669,
              959
            ]
          },
          {
            label: "55-64",
            prices: [
              429,
              719,
              679,
              979
            ]
          }
        ]
      },
      deductible: 1500,
      outOfPocketMax: 9200,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — 5,700+ hospitals, 993,000+ providers nationwide",
        "$0 copay telemedicine (primary care, urgent care, mental health) — deductible does not apply",
        "$50 copay combined PCP / specialist / urgent care / chiropractic visits (10 visits/yr)",
        "$1,000 copay per inpatient hospital admission (2 admissions/yr, 10-day limit)",
        "$1,500 individual / $3,000 family deductible; $9,200 individual / $18,400 family out-of-pocket max"
      ],
      brochureUrl: "docs/brochures/enroll-prime-medmax-brochure.pdf",
      sbcUrl: null,
      description: "MedMax 1500 on the First Health PPO network. Rate shown is the youngest age band (18-29) — see the full age-band pricing table."
    },

    /* ---- Enroll Prime Premier plans (Cigna EPO, Cigna PPO, First Health)
       and Sapphire plans (Anthem BCBS), loaded 2026-12-09 from the plan SBCs
       and Sapphire comparison sheets. No premiums in these documents, so
       pricing shows "Call for pricing". ---- */
    {
      id: "enroll-prime-premier-1000-epo",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: null,
      monthlyPriceFamily: null,
      priceNote: "Quote by request",
      states: [
        "ALL"
      ],
      subType: "Copay EPO",
      carrier: "Premier",
      planName: "Premier 1000 EPO",
      network: "Cigna",
      deductible: 1000,
      outOfPocketMax: 12000,
      keyBenefits: [
        "Cigna EPO network — in-network care only (except emergencies), no specialist referral needed",
        "$1,000 individual / $2,000 family deductible; $12,000 / $24,000 out-of-pocket max",
        "$50 primary care, $75 specialist and $100 urgent care copays — no deductible",
        "$0 preventive care; $25 labs and $50 X-rays after the deductible",
        "Generic and maintenance prescriptions $0; brand-name drugs not covered (patient assistance may be available)",
        "Set copays after the deductible: $2,500 per hospital admission or outpatient surgery, $1,000 ER, $200 advanced imaging"
      ],
      brochureUrl: null,
      sbcUrl: "docs/sbc/enroll-prime-premier-1000-epo-sbc.pdf",
      description: "A Cigna EPO with flat copays for doctor, specialist and urgent care visits that don't wait on the deductible. After the $1,000 deductible, bigger care is a set copay (for example $2,500 per hospital stay or surgery and $1,000 for the ER), up to a $12,000 / $24,000 out-of-pocket max. Generic prescriptions are $0; brand-name drugs aren't covered. In-network only, except emergencies."
    },
    {
      id: "enroll-prime-premier-2000-epo",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: null,
      monthlyPriceFamily: null,
      priceNote: "Quote by request",
      states: [
        "ALL"
      ],
      subType: "Copay EPO",
      carrier: "Premier",
      planName: "Premier 2000 EPO",
      network: "Cigna",
      deductible: 2000,
      outOfPocketMax: 12000,
      keyBenefits: [
        "Cigna EPO network — in-network care only (except emergencies), no specialist referral needed",
        "$2,000 individual / $4,000 family deductible; $12,000 / $24,000 out-of-pocket max",
        "$50 primary care, $75 specialist and $100 urgent care copays — no deductible",
        "$0 preventive care; $25 labs and $50 X-rays after the deductible",
        "Generic and maintenance prescriptions $0; brand-name drugs not covered (patient assistance may be available)",
        "Set copays after the deductible: $2,500 per hospital admission or outpatient surgery, $1,000 ER, $200 advanced imaging"
      ],
      brochureUrl: null,
      sbcUrl: "docs/sbc/enroll-prime-premier-2000-epo-sbc.pdf",
      description: "A Cigna EPO with flat copays for doctor, specialist and urgent care visits that don't wait on the deductible. After the $2,000 deductible, bigger care is a set copay (for example $2,500 per hospital stay or surgery and $1,000 for the ER), up to a $12,000 / $24,000 out-of-pocket max. Generic prescriptions are $0; brand-name drugs aren't covered. In-network only, except emergencies."
    },
    {
      id: "enroll-prime-premier-3000-epo",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: null,
      monthlyPriceFamily: null,
      priceNote: "Quote by request",
      states: [
        "ALL"
      ],
      subType: "Copay EPO",
      carrier: "Premier",
      planName: "Premier 3000 EPO",
      network: "Cigna",
      deductible: 3000,
      outOfPocketMax: 12000,
      keyBenefits: [
        "Cigna EPO network — in-network care only (except emergencies), no specialist referral needed",
        "$3,000 individual / $6,000 family deductible; $12,000 / $24,000 out-of-pocket max",
        "$50 primary care, $75 specialist and $100 urgent care copays — no deductible",
        "$0 preventive care; $25 labs and $50 X-rays after the deductible",
        "Generic and maintenance prescriptions $0; brand-name drugs not covered (patient assistance may be available)",
        "Set copays after the deductible: $2,500 per hospital admission or outpatient surgery, $1,000 ER, $200 advanced imaging"
      ],
      brochureUrl: null,
      sbcUrl: "docs/sbc/enroll-prime-premier-3000-epo-sbc.pdf",
      description: "A Cigna EPO with flat copays for doctor, specialist and urgent care visits that don't wait on the deductible. After the $3,000 deductible, bigger care is a set copay (for example $2,500 per hospital stay or surgery and $1,000 for the ER), up to a $12,000 / $24,000 out-of-pocket max. Generic prescriptions are $0; brand-name drugs aren't covered. In-network only, except emergencies."
    },
    {
      id: "enroll-prime-premier-mm-2500-ppo",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: null,
      monthlyPriceFamily: null,
      priceNote: "Quote by request",
      states: [
        "ALL"
      ],
      subType: "Major Medical",
      carrier: "Premier",
      planName: "Premier Major Medical 2500 PPO",
      network: "Cigna PPO",
      deductible: 2500,
      outOfPocketMax: 12000,
      keyBenefits: [
        "Cigna PPO network with out-of-network coverage — no specialist referral needed",
        "$2,500 individual / $5,000 family deductible in-network ($5,000 / $10,000 out-of-network)",
        "$12,000 / $24,000 in-network out-of-pocket max",
        "$40 primary care, $75 specialist and $90 urgent care copays; $0 preventive care",
        "Prescriptions: $0 preventive generics, $20 maintenance generics, $65 preferred brand, $95 non-preferred, $200 specialty",
        "$25 labs, $50 X-ray, $200 advanced imaging, $1,000 ER; hospital stays are 20% after the deductible"
      ],
      brochureUrl: null,
      sbcUrl: "docs/sbc/enroll-prime-premier-mm-2500-ppo-sbc.pdf",
      description: "A Cigna PPO major medical plan with in- and out-of-network coverage. Office, specialist and urgent care visits are flat copays, and brand-name prescriptions are covered. Hospital stays are 20% after the $2,500 deductible, up to a $12,000 / $24,000 in-network out-of-pocket max."
    },
    {
      id: "enroll-prime-premier-mm-5000-ppo",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: null,
      monthlyPriceFamily: null,
      priceNote: "Quote by request",
      states: [
        "ALL"
      ],
      subType: "Major Medical",
      carrier: "Premier",
      planName: "Premier Major Medical 5000 PPO",
      network: "Cigna PPO",
      deductible: 5000,
      outOfPocketMax: 12000,
      keyBenefits: [
        "Cigna PPO network with out-of-network coverage — no specialist referral needed",
        "$5,000 individual / $10,000 family deductible in-network ($10,000 / $20,000 out-of-network)",
        "$12,000 / $24,000 in-network out-of-pocket max",
        "$40 primary care, $75 specialist and $90 urgent care copays; $0 preventive care",
        "Prescriptions: $0 preventive generics, $20 maintenance generics, $65 preferred brand, $95 non-preferred, $200 specialty",
        "$25 labs, $50 X-ray, $200 advanced imaging, $1,000 ER; hospital stays are 20% after the deductible"
      ],
      brochureUrl: null,
      sbcUrl: "docs/sbc/enroll-prime-premier-mm-5000-ppo-sbc.pdf",
      description: "A Cigna PPO major medical plan with in- and out-of-network coverage. Office, specialist and urgent care visits are flat copays, and brand-name prescriptions are covered. Hospital stays are 20% after the $5,000 deductible, up to a $12,000 / $24,000 in-network out-of-pocket max."
    },
    {
      id: "enroll-prime-premier-mm-7500-ppo",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: null,
      monthlyPriceFamily: null,
      priceNote: "Quote by request",
      states: [
        "ALL"
      ],
      subType: "Major Medical",
      carrier: "Premier",
      planName: "Premier Major Medical 7500 PPO",
      network: "Cigna PPO",
      deductible: 7500,
      outOfPocketMax: 12000,
      keyBenefits: [
        "Cigna PPO network with out-of-network coverage — no specialist referral needed",
        "$7,500 individual / $15,000 family deductible in-network ($15,000 / $30,000 out-of-network)",
        "$12,000 / $24,000 in-network out-of-pocket max",
        "$40 primary care, $75 specialist and $90 urgent care copays; $0 preventive care",
        "Prescriptions: $0 preventive generics, $20 maintenance generics, $65 preferred brand, $95 non-preferred, $200 specialty",
        "$25 labs, $50 X-ray, $200 advanced imaging, $1,000 ER; hospital stays are 20% after the deductible"
      ],
      brochureUrl: null,
      sbcUrl: "docs/sbc/enroll-prime-premier-mm-7500-ppo-sbc.pdf",
      description: "A Cigna PPO major medical plan with in- and out-of-network coverage. Office, specialist and urgent care visits are flat copays, and brand-name prescriptions are covered. Hospital stays are 20% after the $7,500 deductible, up to a $12,000 / $24,000 in-network out-of-pocket max."
    },
    {
      id: "enroll-prime-premier-max-1000",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: null,
      monthlyPriceFamily: null,
      priceNote: "Quote by request",
      states: [
        "ALL"
      ],
      subType: "Copay EPO",
      carrier: "Premier",
      planName: "Premier Max 1000",
      network: "First Health",
      deductible: 1000,
      outOfPocketMax: 12000,
      keyBenefits: [
        "First Health EPO network — in-network care only (except emergencies), no specialist referral needed",
        "$1,000 individual / $2,000 family deductible; $12,000 / $24,000 out-of-pocket max",
        "$50 copay for primary care, specialist and urgent care visits — no deductible",
        "$0 preventive care; $25 independent lab copay",
        "Generic prescriptions $0; brand-name drugs not covered (patient assistance may be available)",
        "Set copays after the deductible: $2,500 per hospital admission or outpatient surgery, $1,000 ER, $200 advanced imaging"
      ],
      brochureUrl: null,
      sbcUrl: "docs/sbc/enroll-prime-premier-max-1000-sbc.pdf",
      description: "A First Health EPO with $50 copays for primary care, specialist and urgent care visits. After the $1,000 deductible, bigger care is a set copay (for example $2,500 per hospital stay or surgery and $1,000 for the ER), up to a $12,000 / $24,000 out-of-pocket max. Generic prescriptions are $0; brand-name drugs aren't covered. In-network only, except emergencies."
    },
    {
      id: "enroll-prime-premier-max-2000",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: null,
      monthlyPriceFamily: null,
      priceNote: "Quote by request",
      states: [
        "ALL"
      ],
      subType: "Copay EPO",
      carrier: "Premier",
      planName: "Premier Max 2000",
      network: "First Health",
      deductible: 2000,
      outOfPocketMax: 12000,
      keyBenefits: [
        "First Health EPO network — in-network care only (except emergencies), no specialist referral needed",
        "$2,000 individual / $4,000 family deductible; $12,000 / $24,000 out-of-pocket max",
        "$50 copay for primary care, specialist and urgent care visits — no deductible",
        "$0 preventive care; $25 independent lab copay",
        "Generic prescriptions $0; brand-name drugs not covered (patient assistance may be available)",
        "Set copays after the deductible: $2,500 per hospital admission or outpatient surgery, $1,000 ER, $200 advanced imaging"
      ],
      brochureUrl: null,
      sbcUrl: "docs/sbc/enroll-prime-premier-max-2000-sbc.pdf",
      description: "A First Health EPO with $50 copays for primary care, specialist and urgent care visits. After the $2,000 deductible, bigger care is a set copay (for example $2,500 per hospital stay or surgery and $1,000 for the ER), up to a $12,000 / $24,000 out-of-pocket max. Generic prescriptions are $0; brand-name drugs aren't covered. In-network only, except emergencies."
    },
    {
      id: "enroll-prime-premier-max-3000",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: null,
      monthlyPriceFamily: null,
      priceNote: "Quote by request",
      states: [
        "ALL"
      ],
      subType: "Copay EPO",
      carrier: "Premier",
      planName: "Premier Max 3000",
      network: "First Health",
      deductible: 3000,
      outOfPocketMax: 12000,
      keyBenefits: [
        "First Health EPO network — in-network care only (except emergencies), no specialist referral needed",
        "$3,000 individual / $6,000 family deductible; $12,000 / $24,000 out-of-pocket max",
        "$50 copay for primary care, specialist and urgent care visits — no deductible",
        "$0 preventive care; $25 independent lab copay",
        "Generic prescriptions $0; brand-name drugs not covered (patient assistance may be available)",
        "Set copays after the deductible: $2,500 per hospital admission or outpatient surgery, $1,000 ER, $200 advanced imaging"
      ],
      brochureUrl: null,
      sbcUrl: "docs/sbc/enroll-prime-premier-max-3000-sbc.pdf",
      description: "A First Health EPO with $50 copays for primary care, specialist and urgent care visits. After the $3,000 deductible, bigger care is a set copay (for example $2,500 per hospital stay or surgery and $1,000 for the ER), up to a $12,000 / $24,000 out-of-pocket max. Generic prescriptions are $0; brand-name drugs aren't covered. In-network only, except emergencies."
    },
    {
      id: "enroll-prime-sapphire-bronze-ppo",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: 899.99,
      monthlyPriceFamily: 1999.99,
      rateTiers: [
        {
          label: "Member only",
          price: 899.99
        },
        {
          label: "Member + spouse",
          price: 1529.99
        },
        {
          label: "Member + child(ren)",
          price: 1389.99
        },
        {
          label: "Member + family",
          price: 1999.99
        }
      ],
      states: [
        "ALL"
      ],
      subType: "Major Medical",
      carrier: "Sapphire",
      planName: "Sapphire Bronze PPO",
      network: "Anthem BCBS BlueCard PPO",
      deductible: 5000,
      outOfPocketMax: 8700,
      keyBenefits: [
        "Anthem Blue Cross Blue Shield BlueCard PPO network, with out-of-network coverage",
        "$5,000 individual / $10,000 family deductible; $8,700 / $17,400 in-network out-of-pocket max",
        "$40 primary care, $80 specialist and $60 urgent care copays; $0 preventive care and $0 telehealth",
        "30% coinsurance after the deductible for ER, hospital, surgery, maternity, labs and imaging",
        "Prescriptions: $0 Tier 1, $35 Tier 2, $75 Tier 3, $500 specialty"
      ],
      brochureUrl: "docs/brochures/enroll-prime-sapphire-ppo-epo-comparison.pdf",
      sbcUrl: null,
      description: "A Sapphire PPO on the Anthem Blue Cross Blue Shield BlueCard network. Office and urgent care visits are flat copays, telehealth is $0, and larger care is 30% after the $5,000 deductible, up to an $8,700 / $17,400 in-network out-of-pocket max. Out-of-network care is covered with a $10,000 deductible."
    },
    {
      id: "enroll-prime-sapphire-silver-ppo",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: 999.99,
      monthlyPriceFamily: 2199.99,
      rateTiers: [
        {
          label: "Member only",
          price: 999.99
        },
        {
          label: "Member + spouse",
          price: 1659.99
        },
        {
          label: "Member + child(ren)",
          price: 1499.99
        },
        {
          label: "Member + family",
          price: 2199.99
        }
      ],
      states: [
        "ALL"
      ],
      subType: "Major Medical",
      carrier: "Sapphire",
      planName: "Sapphire Silver PPO",
      network: "Anthem BCBS BlueCard PPO",
      deductible: 3500,
      outOfPocketMax: 8700,
      keyBenefits: [
        "Anthem Blue Cross Blue Shield BlueCard PPO network, with out-of-network coverage",
        "$3,500 individual / $7,000 family deductible; $8,700 / $17,400 in-network out-of-pocket max",
        "$40 primary care, $80 specialist and $60 urgent care copays; $0 preventive care and $0 telehealth",
        "30% coinsurance after the deductible for ER, hospital, surgery, maternity, labs and imaging",
        "Prescriptions: $0 Tier 1, $35 Tier 2, $75 Tier 3, $500 specialty"
      ],
      brochureUrl: "docs/brochures/enroll-prime-sapphire-ppo-epo-comparison.pdf",
      sbcUrl: null,
      description: "A Sapphire PPO on the Anthem Blue Cross Blue Shield BlueCard network. Office and urgent care visits are flat copays, telehealth is $0, and larger care is 30% after the $3,500 deductible, up to an $8,700 / $17,400 in-network out-of-pocket max. Out-of-network care is covered with a $10,000 deductible."
    },
    {
      id: "enroll-prime-sapphire-platinum-epo",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: 1149.99,
      monthlyPriceFamily: 3149.99,
      rateTiers: [
        {
          label: "Member only",
          price: 1149.99
        },
        {
          label: "Member + spouse",
          price: 1999.99
        },
        {
          label: "Member + child(ren)",
          price: 1999.99
        },
        {
          label: "Member + family",
          price: 3149.99
        }
      ],
      states: [
        "ALL"
      ],
      subType: "EPO",
      carrier: "Sapphire",
      planName: "Sapphire Platinum EPO",
      network: "Anthem BCBS EPO",
      deductible: 700,
      outOfPocketMax: 6600,
      keyBenefits: [
        "Blue Cross Blue Shield EPO network — in-network care only, except emergencies",
        "$700 individual / $1,400 family deductible; $6,600 / $13,200 out-of-pocket max",
        "$45 copay for primary care, specialist and urgent care visits; $0 preventive care",
        "$150 ER copay (waived if admitted); 20% coinsurance after the deductible for hospital, surgery, maternity and imaging",
        "Specialty drugs through BioPlus: $15 generic / $30 preferred / $60 non-preferred brand"
      ],
      brochureUrl: "docs/brochures/enroll-prime-sapphire-ppo-epo-comparison.pdf",
      sbcUrl: null,
      description: "The richest Sapphire plan: a low $700 deductible, $45 visit copays and a $150 ER copay on a Blue Cross Blue Shield EPO network. Hospital, surgery and imaging are 20% after the deductible, up to a $6,600 / $13,200 out-of-pocket max. In-network only, except emergencies."
    },
    {
      id: "enroll-prime-sapphire-value",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: 799.99,
      monthlyPriceFamily: 1759.99,
      rateTiers: [
        {
          label: "Member only",
          price: 799.99
        },
        {
          label: "Member + spouse",
          price: 1344.99
        },
        {
          label: "Member + child(ren)",
          price: 1229.99
        },
        {
          label: "Member + family",
          price: 1759.99
        }
      ],
      states: [
        "ALL"
      ],
      subType: "RBP",
      cardDisclaimer: "Reference-based pricing (RBP) plan: hospitals and facilities are not a contracted network and may bill you for charges above 150% of Medicare. Those charges are on top of your cost share and don't count toward your deductible or out-of-pocket max. Use Care Navigation to find a facility with balance-billing protection.",
      carrier: "Sapphire",
      planName: "Sapphire Value",
      network: "Anthem BCBS (physicians)",
      deductible: 6500,
      outOfPocketMax: 10600,
      keyBenefits: [
        "Anthem BCBS physician network for doctor visits; open choice of hospitals and facilities (reference-based pricing)",
        "$6,500 individual / $13,000 family deductible; $10,600 individual out-of-pocket max",
        "$40 primary care, $80 specialist, $100 urgent care; $0 telehealth and $0 non-hospital preventive care",
        "$50 non-hospital lab/X-ray, $350 non-hospital CT/MRI; hospital labs and imaging not covered",
        "Prescriptions: $0 Tier 1, $35 Tier 2, $75 Tier 3, $500 specialty",
        "Inpatient coverage limited to 1 admission or 5 days per year. Excludes chemo/radiation, dialysis, DME, hospice, skilled nursing and transplants"
      ],
      brochureUrl: "docs/brochures/enroll-prime-sapphire-rbp-comparison.pdf",
      sbcUrl: null,
      description: "A lower-cost Sapphire reference-based pricing (RBP) plan: Anthem BCBS doctors for office visits, with open choice of hospitals and facilities. Visits are flat copays and larger care is 30% after the $6,500 deductible. Facilities can bill above 150% of Medicare, so using Care Navigation matters. Hospital stays are limited to 1 admission or 5 days per year. Does not cover chemo/radiation, dialysis, DME, hospice, skilled nursing or transplants."
    },
    {
      id: "enroll-prime-sapphire-bronze-rbp",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: 869.99,
      monthlyPriceFamily: 1899.99,
      rateTiers: [
        {
          label: "Member only",
          price: 869.99
        },
        {
          label: "Member + spouse",
          price: 1459.99
        },
        {
          label: "Member + child(ren)",
          price: 1329.99
        },
        {
          label: "Member + family",
          price: 1899.99
        }
      ],
      states: [
        "ALL"
      ],
      subType: "RBP",
      cardDisclaimer: "Reference-based pricing (RBP) plan: hospitals and facilities are not a contracted network and may bill you for charges above 150% of Medicare. Those charges are on top of your cost share and don't count toward your deductible or out-of-pocket max. Use Care Navigation to find a facility with balance-billing protection.",
      carrier: "Sapphire",
      planName: "Sapphire Bronze RBP",
      network: "Anthem BCBS (physicians)",
      deductible: 5000,
      outOfPocketMax: 8700,
      keyBenefits: [
        "Anthem BCBS physician network for doctor visits; open choice of hospitals and facilities (reference-based pricing)",
        "$5,000 individual / $10,000 family deductible; $8,700 individual out-of-pocket max",
        "$40 primary care, $80 specialist, $60 urgent care; $0 telehealth and $0 non-hospital preventive care",
        "$50 non-hospital lab/X-ray, $350 non-hospital CT/MRI; hospital labs and imaging not covered",
        "Prescriptions: $0 Tier 1, $35 Tier 2, $75 Tier 3, $500 specialty",
        "Excludes chemo/radiation, dialysis, DME, hospice, skilled nursing and transplants"
      ],
      brochureUrl: "docs/brochures/enroll-prime-sapphire-rbp-comparison.pdf",
      sbcUrl: null,
      description: "A lower-cost Sapphire reference-based pricing (RBP) plan: Anthem BCBS doctors for office visits, with open choice of hospitals and facilities. Visits are flat copays and larger care is 30% after the $5,000 deductible. Facilities can bill above 150% of Medicare, so using Care Navigation matters. Does not cover chemo/radiation, dialysis, DME, hospice, skilled nursing or transplants."
    },
    {
      id: "enroll-prime-sapphire-silver-rbp",
      program: "enroll-prime",
      category: "major-medical",
      tier: "N/A",
      monthlyPriceIndividual: 929.99,
      monthlyPriceFamily: 2079.99,
      rateTiers: [
        {
          label: "Member only",
          price: 929.99
        },
        {
          label: "Member + spouse",
          price: 1589.99
        },
        {
          label: "Member + child(ren)",
          price: 1439.99
        },
        {
          label: "Member + family",
          price: 2079.99
        }
      ],
      states: [
        "ALL"
      ],
      subType: "RBP",
      cardDisclaimer: "Reference-based pricing (RBP) plan: hospitals and facilities are not a contracted network and may bill you for charges above 150% of Medicare. Those charges are on top of your cost share and don't count toward your deductible or out-of-pocket max. Use Care Navigation to find a facility with balance-billing protection.",
      carrier: "Sapphire",
      planName: "Sapphire Silver RBP",
      network: "Anthem BCBS (physicians)",
      deductible: 3500,
      outOfPocketMax: 8700,
      keyBenefits: [
        "Anthem BCBS physician network for doctor visits; open choice of hospitals and facilities (reference-based pricing)",
        "$3,500 individual / $7,000 family deductible; $8,700 individual out-of-pocket max",
        "$40 primary care, $80 specialist, $60 urgent care; $0 telehealth and $0 non-hospital preventive care",
        "$50 non-hospital lab/X-ray, $350 non-hospital CT/MRI; hospital labs and imaging not covered",
        "Prescriptions: $0 Tier 1, $35 Tier 2, $75 Tier 3, $500 specialty",
        "Excludes chemo/radiation, dialysis, DME, hospice, skilled nursing and transplants"
      ],
      brochureUrl: "docs/brochures/enroll-prime-sapphire-rbp-comparison.pdf",
      sbcUrl: null,
      description: "A lower-cost Sapphire reference-based pricing (RBP) plan: Anthem BCBS doctors for office visits, with open choice of hospitals and facilities. Visits are flat copays and larger care is 30% after the $3,500 deductible. Facilities can bill above 150% of Medicare, so using Care Navigation matters. Does not cover chemo/radiation, dialysis, DME, hospice, skilled nursing or transplants."
    },
    {
      id: "enroll-prime-ahw-plan1",
      program: "enroll-prime",
      category: "major-medical",
      subType: "MEC",
      carrier: "AHW",
      planName: "AHW Plan 1",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 139.99,
      monthlyPriceFamily: 209.99,
      rateTiers: [
        {
          label: "Employee",
          price: 139.99
        },
        {
          label: "Employee & Spouse",
          price: 169.99
        },
        {
          label: "Employee & Child(ren)",
          price: 164.99
        },
        {
          label: "Family",
          price: 209.99
        }
      ],
      deductible: null,
      outOfPocketMax: null,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — minimum essential coverage (MEC) plan",
        "Covers ACA-required preventive care services at $0 copay",
        "3 primary care visits/yr, $25 copay ($150 max/visit)",
        "1 specialist/urgent care visit/yr, $50 copay ($300 max/visit)",
        "$1,000/day inpatient hospitalization, $5,000/yr maximum",
        "$0 copay preventive generic prescriptions"
      ],
      brochureUrl: "docs/brochures/enroll-prime-ahw-plan1-brochure.pdf",
      sbcUrl: null,
      description: "AHW Plan 1 — a Minimum Essential Coverage (MEC) plan on the First Health network with fixed copays for everyday care and scheduled inpatient hospital benefits."
    },
    {
      id: "enroll-prime-ahw-plan2",
      program: "enroll-prime",
      category: "major-medical",
      subType: "MEC",
      carrier: "AHW",
      planName: "AHW Plan 2",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 159.99,
      monthlyPriceFamily: 239.99,
      rateTiers: [
        {
          label: "Employee",
          price: 159.99
        },
        {
          label: "Employee & Spouse",
          price: 199.99
        },
        {
          label: "Employee & Child(ren)",
          price: 195.99
        },
        {
          label: "Family",
          price: 239.99
        }
      ],
      deductible: null,
      outOfPocketMax: null,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — minimum essential coverage (MEC) plan",
        "Covers ACA-required preventive care services at $0 copay",
        "4 primary care visits/yr, $25 copay ($150 max/visit)",
        "2 specialist/urgent care visits/yr, $50 copay ($300 max/visit)",
        "$1,000/day inpatient hospitalization, $10,000/yr maximum",
        "$0 copay preventive generic, $5 copay preferred generic prescriptions"
      ],
      brochureUrl: "docs/brochures/enroll-prime-ahw-plan2-brochure.pdf",
      sbcUrl: null,
      description: "AHW Plan 2 — a Minimum Essential Coverage (MEC) plan on the First Health network with fixed copays for everyday care and scheduled inpatient hospital benefits."
    },
    {
      id: "enroll-prime-ahw-plan3",
      program: "enroll-prime",
      category: "major-medical",
      subType: "MEC",
      carrier: "AHW",
      planName: "AHW Plan 3",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 179.99,
      monthlyPriceFamily: 289.99,
      rateTiers: [
        {
          label: "Employee",
          price: 179.99
        },
        {
          label: "Employee & Spouse",
          price: 249.99
        },
        {
          label: "Employee & Child(ren)",
          price: 235.99
        },
        {
          label: "Family",
          price: 289.99
        }
      ],
      deductible: null,
      outOfPocketMax: null,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — minimum essential coverage (MEC) plan",
        "Covers ACA-required preventive care services at $0 copay",
        "4 primary care visits/yr, $25 copay ($150 max/visit)",
        "4 specialist/urgent care visits/yr, $50 copay ($300 max/visit)",
        "$1,000/day inpatient hospitalization, $15,000/yr maximum",
        "$0 copay preventive generic, $5 copay preferred generic prescriptions"
      ],
      brochureUrl: "docs/brochures/enroll-prime-ahw-plan3-brochure.pdf",
      sbcUrl: null,
      description: "AHW Plan 3 — a Minimum Essential Coverage (MEC) plan on the First Health network with fixed copays for everyday care and scheduled inpatient hospital benefits."
    },
    {
      id: "enroll-prime-ahw-plan4",
      program: "enroll-prime",
      category: "major-medical",
      subType: "MEC",
      carrier: "AHW",
      planName: "AHW Plan 4",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 199.99,
      monthlyPriceFamily: 324.99,
      rateTiers: [
        {
          label: "Employee",
          price: 199.99
        },
        {
          label: "Employee & Spouse",
          price: 279.99
        },
        {
          label: "Employee & Child(ren)",
          price: 269.99
        },
        {
          label: "Family",
          price: 324.99
        }
      ],
      deductible: null,
      outOfPocketMax: null,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — minimum essential coverage (MEC) plan",
        "Covers ACA-required preventive care services at $0 copay",
        "4 primary care visits/yr, $50 copay ($150 max/visit)",
        "4 specialist/urgent care visits/yr, $75 copay ($300 max/visit)",
        "$1,000/day inpatient hospitalization, $10,000/yr maximum",
        "In/outpatient surgery covered to $2,000/yr; ER $1,000 and ambulance $500 per incident (if admitted)"
      ],
      brochureUrl: "docs/brochures/enroll-prime-ahw-plan4-brochure.pdf",
      sbcUrl: null,
      description: "AHW Plan 4 — a Minimum Essential Coverage (MEC) plan on the First Health network with fixed copays for everyday care and scheduled inpatient hospital benefits."
    },
    {
      id: "enroll-prime-ahw-plan5",
      program: "enroll-prime",
      category: "major-medical",
      subType: "MEC",
      carrier: "AHW",
      planName: "AHW Plan 5",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 219.99,
      monthlyPriceFamily: 374.99,
      rateTiers: [
        {
          label: "Employee",
          price: 219.99
        },
        {
          label: "Employee & Spouse",
          price: 319.99
        },
        {
          label: "Employee & Child(ren)",
          price: 309.99
        },
        {
          label: "Family",
          price: 374.99
        }
      ],
      deductible: null,
      outOfPocketMax: null,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — minimum essential coverage (MEC) plan",
        "Covers ACA-required preventive care services at $0 copay",
        "5 primary care visits/yr, $50 copay ($150 max/visit)",
        "5 specialist/urgent care visits/yr, $75 copay ($300 max/visit)",
        "$1,500/day inpatient hospitalization, $15,000/yr maximum",
        "In/outpatient surgery covered to $4,500/yr; ER $1,000 and ambulance $500 per incident (if admitted)"
      ],
      brochureUrl: "docs/brochures/enroll-prime-ahw-plan5-brochure.pdf",
      sbcUrl: null,
      description: "AHW Plan 5 — a Minimum Essential Coverage (MEC) plan on the First Health network with fixed copays for everyday care and scheduled inpatient hospital benefits."
    },
    {
      id: "enroll-prime-ahw-plan6",
      program: "enroll-prime",
      category: "major-medical",
      subType: "MEC",
      carrier: "AHW",
      planName: "AHW Plan 6",
      tier: "N/A",
      network: "First Health",
      monthlyPriceIndividual: 199.99,
      monthlyPriceFamily: 399.99,
      rateTiers: [
        {
          label: "Employee",
          price: 199.99
        },
        {
          label: "Employee & Spouse",
          price: 279.99
        },
        {
          label: "Employee & Child(ren)",
          price: 279.99
        },
        {
          label: "Family",
          price: 399.99
        }
      ],
      deductible: null,
      outOfPocketMax: null,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "First Health PPO network — minimum essential coverage (MEC) plan",
        "Covers ACA-required preventive care services at $0 copay",
        "$35 copay primary care, $75 copay specialist, $85 copay urgent care",
        "$50 copay non-hospital lab and minor diagnostics (X-ray, ultrasound, bone density)",
        "$500 copay major diagnostics (MRI/CT/PET), up to 3/yr, non-hospital based only",
        "$0 copay preventive generic prescriptions"
      ],
      brochureUrl: "docs/brochures/enroll-prime-ahw-plan6-brochure.pdf",
      sbcUrl: null,
      description: "AHW Plan 6 — a Minimum Essential Coverage (MEC) plan on the First Health network with fixed copays for everyday care and scheduled inpatient hospital benefits."
    },
    {
      id: "cigna-dental-dhmo",
      program: "cigna-dental",
      category: "supplemental",
      subType: "Dental (DHMO)",
      carrier: "Cigna",
      planName: "Cigna Dental DHMO",
      tier: "N/A",
      monthlyPriceIndividual: 59.99,
      monthlyPriceFamily: 119.99,
      rateTiers: [
        {
          label: "Employee",
          price: 59.99
        },
        {
          label: "Employee & Spouse",
          price: 119.99
        },
        {
          label: "Employee & Child(ren)",
          price: 119.99
        },
        {
          label: "Family",
          price: 119.99
        }
      ],
      deductible: 0,
      outOfPocketMax: null,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "Cigna DHMO dental network — flat copay schedule, no deductible or annual maximum",
        "$0 copay for exams, cleanings, and most X-rays",
        "No claim forms to submit when using a network general dentist",
        "No waiting periods — coverage starts on the effective date"
      ],
      brochureUrl: "docs/brochures/cigna-dental-dhmo-brochure.pdf",
      sbcUrl: "docs/sbc/cigna-dental-dhmo-sbc.pdf",
      description: "Cigna Dental DHMO — a flat-copay dental plan with no deductible or annual maximum, no claim forms to submit."
    },
    {
      id: "cigna-dental-vision",
      program: "cigna-dental",
      category: "supplemental",
      subType: "Dental & Vision (PPO)",
      carrier: "Cigna",
      planName: "Cigna Dental + Vision (PPO)",
      tier: "N/A",
      monthlyPriceIndividual: 79.98,
      monthlyPriceFamily: 174.98,
      rateTiers: [
        {
          label: "Employee",
          price: 79.98
        },
        {
          label: "Employee & Spouse",
          price: 154.98
        },
        {
          label: "Employee & Child(ren)",
          price: 174.98
        },
        {
          label: "Family",
          price: 174.98
        }
      ],
      deductible: null,
      outOfPocketMax: null,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "Cigna PPO dental bundled with vision coverage for one combined premium",
        "See any licensed dentist — network or out-of-network",
        "Includes routine vision exam, lens, and frame benefits alongside dental coverage"
      ],
      brochureUrl: "docs/brochures/cigna-dental-vision-brochure.pdf",
      sbcUrl: null,
      description: "Cigna Dental + Vision (PPO) — bundles PPO dental coverage with vision benefits for one combined premium."
    },

    /* ---- Ameristead Health (administered by Marpai), loaded 2026-08-19.
       Pricing and benefit data extracted from an owner-provided rate sheet
       image (Marpai / Ameristead Health), not a downloadable brochure PDF.
       A brochure PDF was generated from the extracted table data for the
       site's Brochure link, since no source PDF exists. ---- */

    {
      id: "ameristead-hsa-8500",
      program: "ameristead",
      category: "major-medical",
      subType: "Cigna PPO",
      carrier: "Ameristead Health",
      planName: "Ameristead HSA 8500",
      tier: "N/A",
      network: "Cigna PPO",
      monthlyPriceIndividual: 426,
      monthlyPriceFamily: 789,
      rateTiers: [
        { label: "Employee", price: 426 },
        { label: "Employee & Spouse", price: 589 },
        { label: "Employee & Child(ren)", price: 549 },
        { label: "Family", price: 789 }
      ],
      deductible: 8500,
      outOfPocketMax: 8500,
      states: ["ALL"],
      keyBenefits: [
        "Cigna PPO network — no referral needed",
        "$8,500 individual / $17,000 family deductible, 100/0 coinsurance",
        "$8,500 individual / $17,000 family out-of-pocket max — your deductible is your max",
        "$0 preventive care and $0 teledoctor visits",
        "HSA-qualified: office visits, labs, imaging, ER, surgery, hospital, maternity and Rx are 0% after deductible (covered in full)",
        "Specialty Rx: PBM management required",
        "GLP-1s (Ozempic, Mounjaro, etc.) available through Curate Health mail order at $230/mo for up to a 7.5mg dose — no diabetes diagnosis required; not available in AL or MS"
      ],
      brochureUrl: "docs/brochures/ameristead-health-flyer.pdf",
      sbcUrl: "docs/sbc/ameristead-hsa-8500-sbc.pdf",
      description: "Ameristead Health's lowest-premium plan: an HSA-qualified Cigna PPO plan with an $8,500 deductible that's also the out-of-pocket max — after that, covered care is 100% paid.",
    },
    {
      id: "ameristead-bronze",
      program: "ameristead",
      category: "major-medical",
      subType: "Cigna PPO",
      carrier: "Ameristead Health",
      planName: "Ameristead Bronze",
      tier: "N/A",
      network: "Cigna PPO",
      monthlyPriceIndividual: 544,
      monthlyPriceFamily: 1134,
      rateTiers: [
        {
          label: "Employee",
          price: 544
        },
        {
          label: "Employee & Spouse",
          price: 856
        },
        {
          label: "Employee & Child(ren)",
          price: 753
        },
        {
          label: "Family",
          price: 1134
        }
      ],
      deductible: 8000,
      outOfPocketMax: 8700,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "Cigna PPO network",
        "$8,000 individual / $16,000 family deductible, 70/30 coinsurance",
        "$8,700 individual / $17,400 family out-of-pocket max",
        "$0 preventive care and $0 teledoctor visits",
        "$50 primary care / $120 specialist / $100 urgent care copay",
        "30% after deductible for labs/X-ray, imaging, ER, outpatient surgery, hospital admission and maternity",
        "Rx: $0 generic / $35 brand / $75 non-preferred brand",
        "Specialty Rx: PBM management required",
        "GLP-1s (Ozempic, Mounjaro, etc.) available through Curate Health mail order at $230/mo for up to a 7.5mg dose — no diabetes diagnosis required; not available in AL or MS"
      ],
      brochureUrl: "docs/brochures/ameristead-health-flyer.pdf",
      sbcUrl: "docs/sbc/ameristead-bronze-sbc.pdf",
      description: "Ameristead Health Bronze plan, administered by Marpai on the Cigna PPO network."
    },
    {
      id: "ameristead-hsa",
      program: "ameristead",
      category: "major-medical",
      subType: "Cigna PPO",
      carrier: "Ameristead Health",
      planName: "Ameristead HSA 6000",
      tier: "N/A",
      network: "Cigna PPO",
      monthlyPriceIndividual: 640,
      monthlyPriceFamily: 1340,
      rateTiers: [
        {
          label: "Employee",
          price: 640
        },
        {
          label: "Employee & Spouse",
          price: 1012
        },
        {
          label: "Employee & Child(ren)",
          price: 889
        },
        {
          label: "Family",
          price: 1340
        }
      ],
      deductible: 6000,
      outOfPocketMax: 7000,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "Cigna PPO network",
        "$6,000 individual / $12,000 family deductible, 70/30 coinsurance",
        "$7,000 individual / $14,000 family out-of-pocket max",
        "$0 preventive care and $0 teledoctor visits",
        "HSA-qualified: office visits, labs, imaging, ER, surgery, hospital, maternity and Rx are 30% after deductible",
        "Specialty Rx: PBM management required",
        "GLP-1s (Ozempic, Mounjaro, etc.) available through Curate Health mail order at $230/mo for up to a 7.5mg dose — no diabetes diagnosis required; not available in AL or MS"
      ],
      brochureUrl: "docs/brochures/ameristead-health-flyer.pdf",
      sbcUrl: "docs/sbc/ameristead-hsa-sbc.pdf",
      description: "Ameristead Health HSA 6000 plan, administered by Marpai on the Cigna PPO network."
    },
    {
      id: "ameristead-silver",
      program: "ameristead",
      category: "major-medical",
      subType: "Cigna PPO",
      carrier: "Ameristead Health",
      planName: "Ameristead Silver",
      tier: "N/A",
      network: "Cigna PPO",
      monthlyPriceIndividual: 674,
      monthlyPriceFamily: 1413,
      rateTiers: [
        {
          label: "Employee",
          price: 674
        },
        {
          label: "Employee & Spouse",
          price: 1067
        },
        {
          label: "Employee & Child(ren)",
          price: 945
        },
        {
          label: "Family",
          price: 1413
        }
      ],
      deductible: 5000,
      outOfPocketMax: 8700,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "Cigna PPO network",
        "$5,000 individual / $10,000 family deductible, 70/30 coinsurance",
        "$8,700 individual / $17,400 family out-of-pocket max",
        "$0 preventive care and $0 teledoctor visits",
        "$40 primary care / $80 specialist / $60 urgent care copay",
        "30% after deductible for labs/X-ray, imaging, ER, outpatient surgery, hospital admission and maternity",
        "Rx: $0 generic / $35 brand / $75 non-preferred brand",
        "Specialty Rx: PBM management required",
        "GLP-1s (Ozempic, Mounjaro, etc.) available through Curate Health mail order at $230/mo for up to a 7.5mg dose — no diabetes diagnosis required; not available in AL or MS"
      ],
      brochureUrl: "docs/brochures/ameristead-health-flyer.pdf",
      sbcUrl: "docs/sbc/ameristead-silver-sbc.pdf",
      description: "Ameristead Health Silver plan, administered by Marpai on the Cigna PPO network."
    },
    {
      id: "ameristead-gold",
      program: "ameristead",
      category: "major-medical",
      subType: "Cigna PPO",
      carrier: "Ameristead Health",
      planName: "Ameristead Gold",
      tier: "N/A",
      network: "Cigna PPO",
      monthlyPriceIndividual: 941,
      monthlyPriceFamily: 1981,
      rateTiers: [
        {
          label: "Employee",
          price: 941
        },
        {
          label: "Employee & Spouse",
          price: 1493
        },
        {
          label: "Employee & Child(ren)",
          price: 1309
        },
        {
          label: "Family",
          price: 1981
        }
      ],
      deductible: 3000,
      outOfPocketMax: 8700,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "Cigna PPO network",
        "$3,000 individual / $6,000 family deductible, 80/20 coinsurance",
        "$8,700 individual / $17,400 family out-of-pocket max",
        "$0 preventive care and $0 teledoctor visits",
        "$35 primary care / $55 specialist / $55 urgent care copay",
        "20% after deductible for labs/X-ray, imaging, ER, outpatient surgery, hospital admission and maternity",
        "Rx: $0 generic / $35 brand / $75 non-preferred brand",
        "Specialty Rx: PBM management required",
        "GLP-1s (Ozempic, Mounjaro, etc.) available through Curate Health mail order at $230/mo for up to a 7.5mg dose — no diabetes diagnosis required; not available in AL or MS"
      ],
      brochureUrl: "docs/brochures/ameristead-health-flyer.pdf",
      sbcUrl: "docs/sbc/ameristead-gold-sbc.pdf",
      description: "Ameristead Health Gold plan, administered by Marpai on the Cigna PPO network."
    },
    {
      id: "ameristead-platinum",
      program: "ameristead",
      category: "major-medical",
      subType: "Cigna PPO",
      carrier: "Ameristead Health",
      planName: "Ameristead Platinum",
      tier: "N/A",
      network: "Cigna PPO",
      monthlyPriceIndividual: 1003,
      monthlyPriceFamily: 2993,
      rateTiers: [
        {
          label: "Employee",
          price: 1003
        },
        {
          label: "Employee & Spouse",
          price: 1632
        },
        {
          label: "Employee & Child(ren)",
          price: 1563
        },
        {
          label: "Family",
          price: 2993
        }
      ],
      deductible: 250,
      outOfPocketMax: 1250,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "Cigna PPO network",
        "$250 individual / $500 family deductible, 80/20 coinsurance",
        "$1,250 individual / $2,500 family out-of-pocket max",
        "$0 preventive care and $0 teledoctor visits",
        "$25 primary care / $45 specialist / $45 urgent care copay",
        "20% after deductible for labs/X-ray, imaging, ER, outpatient surgery, hospital admission and maternity",
        "Rx: $0 generic / $35 brand / $75 non-preferred brand",
        "Specialty Rx: PBM management required",
        "GLP-1s (Ozempic, Mounjaro, etc.) available through Curate Health mail order at $230/mo for up to a 7.5mg dose — no diabetes diagnosis required; not available in AL or MS"
      ],
      brochureUrl: "docs/brochures/ameristead-health-flyer.pdf",
      sbcUrl: "docs/sbc/ameristead-platinum-sbc.pdf",
      description: "Ameristead Health Platinum plan, administered by Marpai on the Cigna PPO network."
    },
    {
      id: "ameristead-diamond",
      program: "ameristead",
      category: "major-medical",
      subType: "Cigna PPO",
      carrier: "Ameristead Health",
      planName: "Ameristead Diamond",
      tier: "N/A",
      network: "Cigna PPO",
      monthlyPriceIndividual: 873,
      monthlyPriceFamily: 1687,
      rateTiers: [
        {
          label: "Employee",
          price: 873
        },
        {
          label: "Employee & Spouse",
          price: 1372
        },
        {
          label: "Employee & Child(ren)",
          price: 1243
        },
        {
          label: "Family",
          price: 1687
        }
      ],
      deductible: 0,
      outOfPocketMax: 6000,
      states: [
        "ALL"
      ],
      keyBenefits: [
        "Cigna PPO network",
        "$0 individual / $0 family deductible, 70/30 coinsurance",
        "$6,000 individual / $12,000 family out-of-pocket max",
        "$0 preventive care and $0 teledoctor visits",
        "$25 primary care / $50 specialist / $50 urgent care copay",
        "30% for labs/X-ray, imaging, ER, outpatient surgery, hospital admission and maternity — no deductible",
        "Rx: $0 generic / $35 brand / $75 non-preferred brand",
        "Specialty Rx: PBM management required",
        "GLP-1s (Ozempic, Mounjaro, etc.) available through Curate Health mail order at $230/mo for up to a 7.5mg dose — no diabetes diagnosis required; not available in AL or MS"
      ],
      brochureUrl: "docs/brochures/ameristead-health-flyer.pdf",
      sbcUrl: "docs/sbc/ameristead-diamond-sbc.pdf",
      description: "Ameristead Health Diamond plan, administered by Marpai on the Cigna PPO network."
    },
    {
      id: "psm-livelihood-4300-epo",
      program: "psm-livelihood-epo",
      category: "major-medical",
      subType: "EPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 4300 EPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 627.1,
      monthlyPriceFamily: 1539.77,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              627.1,
              995.96,
              1080.99,
              1539.77
            ]
          },
          {
            label: "30-44",
            prices: [
              654.27,
              1042.78,
              1132.6,
              1615.9
            ]
          },
          {
            label: "45-54",
            prices: [
              716.05,
              1177.1,
              1241.82,
              1772.83
            ]
          },
          {
            label: "55-64",
            prices: [
              794.69,
              1319.99,
              1395.19,
              2041.22
            ]
          }
        ]
      },
      deductible: 4300,
      outOfPocketMax: 10000,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "Aetna EPO network — no referral needed to see a specialist",
        "$4,300 individual / $8,600 family deductible, 20/80 coinsurance",
        "$10,000 individual / $20,000 family out-of-pocket max (no out-of-network coverage)",
        "$25 primary care / $40 specialist copay; $0 telemedicine through MyLiveDoc",
        "$0 preventive care; $60 urgent care copay",
        "Kroger PBM — $5 copay generic (30-day retail, deductible waived); $20 copay 90-day Costco mail order"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-4300-epo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-4300-epo-sbc.pdf",
      description: "PSM Livelihood 4300 EPO — an Aetna EPO plan with a $4,300 individual deductible and 20/80 coinsurance after deductible. Fixed copays for primary care, specialist, and urgent care visits. Deductible $4,300 / $8,600, out-of-pocket max $10,000 / $20,000, coinsurance 20/80. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },
    {
      id: "psm-livelihood-4500-epo",
      program: "psm-livelihood-epo",
      category: "major-medical",
      subType: "EPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 4500 EPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 627.1,
      monthlyPriceFamily: 1539.77,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              627.1,
              995.96,
              1080.99,
              1539.77
            ]
          },
          {
            label: "30-44",
            prices: [
              654.27,
              1042.78,
              1132.6,
              1615.9
            ]
          },
          {
            label: "45-54",
            prices: [
              716.05,
              1177.1,
              1241.82,
              1772.83
            ]
          },
          {
            label: "55-64",
            prices: [
              794.69,
              1319.99,
              1395.19,
              2041.22
            ]
          }
        ]
      },
      deductible: 4500,
      outOfPocketMax: 9200,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "Aetna EPO network — no referral needed to see a specialist",
        "$4,500 individual / $9,000 family deductible, 25/75 coinsurance",
        "$9,200 individual / $18,400 family out-of-pocket max",
        "$40 primary care / $70 specialist copay; $0 telemedicine (PCP, mental health, urgent care) via MyLiveDoc-Bowtie",
        "$0 preventive care; $85 urgent care copay",
        "Kroger PBM — generic drugs 25% after deductible"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-4500-epo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-4500-epo-sbc.pdf",
      description: "PSM Livelihood 4500 EPO — an Aetna EPO plan with a $4,500 individual deductible and 25/75 coinsurance after deductible. Fixed copays for primary care, specialist, and urgent care visits. Deductible $4,500 / $9,000, out-of-pocket max $9,200 / $18,400, coinsurance 25/75. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },
    {
      id: "psm-livelihood-5000-hsa-epo",
      program: "psm-livelihood-epo",
      category: "major-medical",
      subType: "EPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 5000 HSA EPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 592.93,
      monthlyPriceFamily: 1445.31,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              592.93,
              940.0,
              1011.82,
              1445.31
            ]
          },
          {
            label: "30-44",
            prices: [
              626.02,
              1007.92,
              1094.14,
              1556.03
            ]
          },
          {
            label: "45-54",
            prices: [
              712.88,
              1167.62,
              1220.59,
              1691.43
            ]
          },
          {
            label: "55-64",
            prices: [
              784.38,
              1285.17,
              1365.17,
              2027.96
            ]
          }
        ]
      },
      deductible: 5000,
      outOfPocketMax: 8300,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "HSA-qualified Aetna EPO plan — no referral needed to see a specialist",
        "$5,000 individual / $10,000 family deductible, 20/80 coinsurance",
        "$8,300 individual / $16,600 family out-of-pocket max",
        "Primary care, specialist, labs, and imaging are all deductible then 20% coinsurance (HSA plan design)",
        "$0 preventive care; $0 telemedicine via MyLiveDoc",
        "Kroger PBM — generic drugs deductible then 20% coinsurance"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-5000-hsa-epo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-5000-hsa-epo-sbc.pdf",
      description: "PSM Livelihood 5000 HSA EPO — an HSA-qualified Aetna EPO plan with a $5,000 individual deductible and 20/80 coinsurance. All services, including office visits, apply to the deductible before coinsurance kicks in. Deductible $5,000 / $10,000, out-of-pocket max $8,300 / $16,600, coinsurance 20/80. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },
    {
      id: "psm-livelihood-6000-epo",
      program: "psm-livelihood-epo",
      category: "major-medical",
      subType: "EPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 6000 EPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 588.11,
      monthlyPriceFamily: 1421.35,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              588.11,
              925.21,
              1002.27,
              1421.35
            ]
          },
          {
            label: "30-44",
            prices: [
              613.05,
              968.0,
              1049.4,
              1490.75
            ]
          },
          {
            label: "45-54",
            prices: [
              676.94,
              1102.41,
              1160.83,
              1650.04
            ]
          },
          {
            label: "55-64",
            prices: [
              756.42,
              1245.22,
              1313.82,
              1914.39
            ]
          }
        ]
      },
      deductible: 6000,
      outOfPocketMax: 10000,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "Aetna EPO network — no referral needed to see a specialist",
        "$6,000 individual / $12,000 family deductible, 20/80 coinsurance",
        "$10,000 individual / $20,000 family out-of-pocket max (no out-of-network coverage)",
        "$25 primary care / $40 specialist copay; $0 telemedicine through MyLiveDoc",
        "$0 preventive care; $60 urgent care copay",
        "Kroger PBM — $5 copay generic (30-day retail, deductible waived); $20 copay 90-day Costco mail order"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-6000-epo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-6000-epo-sbc.pdf",
      description: "PSM Livelihood 6000 EPO — an Aetna EPO plan with a $6,000 individual deductible and 20/80 coinsurance after deductible. Fixed copays for primary care, specialist, and urgent care visits. Deductible $6,000 / $12,000, out-of-pocket max $10,000 / $20,000, coinsurance 20/80. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },
    {
      id: "psm-livelihood-6500-hsa-epo",
      program: "psm-livelihood-epo",
      category: "major-medical",
      subType: "EPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 6500 HSA EPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 581.07,
      monthlyPriceFamily: 1416.4,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              581.07,
              921.2,
              991.58,
              1416.4
            ]
          },
          {
            label: "30-44",
            prices: [
              613.5,
              987.76,
              1072.25,
              1524.91
            ]
          },
          {
            label: "45-54",
            prices: [
              698.62,
              1144.27,
              1196.18,
              1657.61
            ]
          },
          {
            label: "55-64",
            prices: [
              768.69,
              1259.47,
              1337.87,
              1987.4
            ]
          }
        ]
      },
      deductible: 6500,
      outOfPocketMax: 9200,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "HSA-qualified Aetna EPO plan — no referral needed to see a specialist",
        "$6,500 individual / $13,000 family deductible, 25/75 coinsurance",
        "$9,200 individual / $18,400 family out-of-pocket max",
        "Primary care and specialist visits are 25% after deductible — no flat copay (HSA plan design)",
        "$0 preventive care; $0 telemedicine (PCP, mental health, urgent care) via MyLiveDoc-Bowtie",
        "Kroger PBM — generic drugs 25% after deductible"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-6500-hsa-epo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-6500-hsa-epo-sbc.pdf",
      description: "PSM Livelihood 6500 HSA EPO — an HSA-qualified Aetna EPO plan with a $6,500 individual deductible and 25/75 coinsurance. All services, including office visits, apply to the deductible before coinsurance kicks in. Deductible $6,500 / $13,000, out-of-pocket max $9,200 / $18,400, coinsurance 25/75. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },
    {
      id: "psm-livelihood-6800-epo",
      program: "psm-livelihood-epo",
      category: "major-medical",
      subType: "EPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 6800 EPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 552.82,
      monthlyPriceFamily: 1336.07,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              552.82,
              869.7,
              942.13,
              1336.07
            ]
          },
          {
            label: "30-44",
            prices: [
              576.27,
              909.92,
              986.44,
              1401.31
            ]
          },
          {
            label: "45-54",
            prices: [
              636.33,
              1036.27,
              1091.18,
              1551.04
            ]
          },
          {
            label: "55-64",
            prices: [
              711.03,
              1170.51,
              1234.99,
              1799.53
            ]
          }
        ]
      },
      deductible: 6800,
      outOfPocketMax: 9200,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "Aetna EPO network — no referral needed to see a specialist",
        "$6,800 individual / $13,600 family deductible, 25/75 coinsurance",
        "$9,200 individual / $18,400 family out-of-pocket max",
        "$40 primary care / $70 specialist copay; $0 telemedicine via MyLiveDoc-Bowtie",
        "$0 preventive care; $85 urgent care copay",
        "Kroger PBM — generic drugs 25% after deductible"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-6800-epo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-6800-epo-sbc.pdf",
      description: "PSM Livelihood 6800 EPO — an Aetna EPO plan with a $6,800 individual deductible and 25/75 coinsurance after deductible. Fixed copays for primary care, specialist, and urgent care visits. Deductible $6,800 / $13,600, out-of-pocket max $9,200 / $18,400, coinsurance 25/75. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },
    {
      id: "psm-livelihood-7500-epo",
      program: "psm-livelihood-epo",
      category: "major-medical",
      subType: "EPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 7500 EPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 535.45,
      monthlyPriceFamily: 1268.93,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              535.45,
              832.59,
              899.77,
              1268.93
            ]
          },
          {
            label: "30-44",
            prices: [
              557.56,
              870.31,
              941.27,
              1329.92
            ]
          },
          {
            label: "45-54",
            prices: [
              622.34,
              1002.03,
              1052.71,
              1488.38
            ]
          },
          {
            label: "55-64",
            prices: [
              701.04,
              1141.82,
              1202.14,
              1743.08
            ]
          }
        ]
      },
      deductible: 7500,
      outOfPocketMax: 10000,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "Aetna EPO network — no referral needed to see a specialist",
        "$7,500 individual / $15,000 family deductible, 20/80 coinsurance",
        "$10,000 individual / $20,000 family out-of-pocket max (no out-of-network coverage)",
        "$25 primary care / $40 specialist copay; $0 telemedicine through MyLiveDoc",
        "$0 preventive care; $60 urgent care copay",
        "Kroger PBM — $5 copay generic (30-day retail, deductible waived); $20 copay 90-day Costco mail order"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-7500-epo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-7500-epo-sbc.pdf",
      description: "PSM Livelihood 7500 EPO — an Aetna EPO plan with a $7,500 individual deductible and 20/80 coinsurance after deductible. Fixed copays for primary care, specialist, and urgent care visits. Deductible $7,500 / $15,000, out-of-pocket max $10,000 / $20,000, coinsurance 20/80. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },
    {
      id: "psm-livelihood-8300-epo",
      program: "psm-livelihood-epo",
      category: "major-medical",
      subType: "EPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 8300 EPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 524.74,
      monthlyPriceFamily: 1243.55,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              524.74,
              815.94,
              881.77,
              1243.55
            ]
          },
          {
            label: "30-44",
            prices: [
              546.41,
              852.9,
              922.45,
              1303.32
            ]
          },
          {
            label: "45-54",
            prices: [
              609.89,
              981.99,
              1031.66,
              1458.61
            ]
          },
          {
            label: "55-64",
            prices: [
              687.02,
              1118.98,
              1178.1,
              1708.22
            ]
          }
        ]
      },
      deductible: 8300,
      outOfPocketMax: 9200,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "Aetna EPO network — no referral needed to see a specialist",
        "$8,300 individual / $16,600 family deductible, 25/75 coinsurance",
        "$9,200 individual / $18,400 family out-of-pocket max",
        "$40 primary care / $70 specialist copay; $0 telemedicine via MyLiveDoc-Bowtie",
        "$0 preventive care; $85 urgent care copay",
        "Kroger PBM — generic drugs 25% after deductible"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-8300-epo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-8300-epo-sbc.pdf",
      description: "PSM Livelihood 8300 EPO — an Aetna EPO plan with an $8,300 individual deductible and 25/75 coinsurance after deductible. Fixed copays for primary care, specialist, and urgent care visits. Deductible $8,300 / $16,600, out-of-pocket max $9,200 / $18,400, coinsurance 25/75. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },
    {
      id: "psm-livelihood-1800-ppo",
      program: "psm-livelihood-ppo",
      category: "major-medical",
      subType: "PPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 1800 PPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 721.14,
      monthlyPriceFamily: 1724.51,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              721.14,
              1132.31,
              1218.83,
              1724.51
            ]
          },
          {
            label: "30-44",
            prices: [
              779.74,
              1255.4,
              1362.8,
              1854.65
            ]
          },
          {
            label: "45-54",
            prices: [
              851.69,
              1394.96,
              1458.26,
              2020.78
            ]
          },
          {
            label: "55-64",
            prices: [
              946.97,
              1551.58,
              1622.54,
              2325.93
            ]
          }
        ]
      },
      deductible: 1800,
      outOfPocketMax: 10000,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "Aetna PPO network with out-of-network coverage — no referral needed to see a specialist",
        "$1,800 individual / $3,600 family deductible, 20/80 coinsurance in-network (50/50 out-of-network)",
        "$10,000 individual / $20,000 family out-of-pocket max in-network ($20,000 / $40,000 out-of-network)",
        "$25 primary care / $40 specialist copay; $0 telemedicine through MyLiveDoc",
        "$0 preventive care; $60 urgent care copay",
        "Kroger PBM — $5 copay generic (30-day retail, deductible waived); $20 copay 90-day mail order"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-1800-ppo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-1800-ppo-sbc.pdf",
      description: "PSM Livelihood 1800 PPO — an Aetna PPO plan with a $1,800 individual deductible and 20/80 coinsurance in-network. Includes out-of-network coverage at 50/50 coinsurance after the higher out-of-network deductible. Deductible $1,800 / $3,600 in-network ($3,600 / $7,200 out-of-network), out-of-pocket max $10,000 / $20,000 in-network ($20,000 / $40,000 out-of-network), coinsurance 20/80 in-network, 50/50 out-of-network. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },
    {
      id: "psm-livelihood-2600-ppo",
      program: "psm-livelihood-ppo",
      category: "major-medical",
      subType: "PPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 2600 PPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 686.8,
      monthlyPriceFamily: 1642.39,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              686.8,
              1078.39,
              1160.79,
              1642.39
            ]
          },
          {
            label: "30-44",
            prices: [
              742.61,
              1195.62,
              1297.9,
              1766.33
            ]
          },
          {
            label: "45-54",
            prices: [
              811.13,
              1328.54,
              1388.82,
              1924.55
            ]
          },
          {
            label: "55-64",
            prices: [
              901.88,
              1477.69,
              1545.27,
              2215.17
            ]
          }
        ]
      },
      deductible: 2600,
      outOfPocketMax: 10000,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "Aetna PPO network with out-of-network coverage — no referral needed to see a specialist",
        "$2,600 individual / $5,200 family deductible, 20/80 coinsurance in-network (50/50 out-of-network)",
        "$10,000 individual / $20,000 family out-of-pocket max in-network ($20,000 / $40,000 out-of-network)",
        "$25 primary care / $40 specialist copay; $0 telemedicine through MyLiveDoc",
        "$0 preventive care; $60 urgent care copay",
        "Kroger PBM — $5 copay generic (30-day retail, deductible waived); $20 copay 90-day Costco mail order"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-2600-ppo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-2600-ppo-sbc.pdf",
      description: "PSM Livelihood 2600 PPO — an Aetna PPO plan with a $2,600 individual deductible and 20/80 coinsurance in-network. Includes out-of-network coverage at 50/50 coinsurance after the higher out-of-network deductible. Deductible $2,600 / $5,200 in-network ($5,200 / $10,400 out-of-network), out-of-pocket max $10,000 / $20,000 in-network ($20,000 / $40,000 out-of-network), coinsurance 20/80 in-network, 50/50 out-of-network. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },
    {
      id: "psm-livelihood-3500-hsa-ppo",
      program: "psm-livelihood-ppo",
      category: "major-medical",
      subType: "PPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 3500 HSA PPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 653.09,
      monthlyPriceFamily: 1592.11,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              653.09,
              1035.43,
              1114.53,
              1592.11
            ]
          },
          {
            label: "30-44",
            prices: [
              685.59,
              1103.83,
              1198.26,
              1687.8
            ]
          },
          {
            label: "45-54",
            prices: [
              764.62,
              1252.37,
              1309.19,
              1859.55
            ]
          },
          {
            label: "55-64",
            prices: [
              867.7,
              1421.69,
              1486.71,
              2131.21
            ]
          }
        ]
      },
      deductible: 3500,
      outOfPocketMax: 8300,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "HSA-qualified Aetna PPO plan with out-of-network coverage — no referral needed to see a specialist",
        "$3,500 individual / $7,000 family deductible, 20/80 coinsurance in-network (50/50 out-of-network)",
        "$8,300 individual / $16,600 family out-of-pocket max in-network ($16,600 / $33,200 out-of-network)",
        "Primary care, specialist, labs, and imaging are all deductible then 20% coinsurance (HSA plan design)",
        "$0 preventive care; $0 telemedicine via MyLiveDoc",
        "Kroger PBM — generic drugs deductible then 20% coinsurance; 90-day Costco mail order"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-3500-hsa-ppo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-3500-hsa-ppo-sbc.pdf",
      description: "PSM Livelihood 3500 HSA PPO — an HSA-qualified Aetna PPO plan with a $3,500 individual deductible and 20/80 coinsurance in-network. All services, including office visits, apply to the deductible before coinsurance kicks in. Includes out-of-network coverage at 50/50 coinsurance. Deductible $3,500 / $7,000 in-network ($7,000 / $14,000 out-of-network), out-of-pocket max $8,300 / $16,600 in-network ($16,600 / $33,200 out-of-network), coinsurance 20/80 in-network, 50/50 out-of-network. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },
    {
      id: "psm-livelihood-5000-hsa-ppo",
      program: "psm-livelihood-ppo",
      category: "major-medical",
      subType: "PPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 5000 HSA PPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 610.72,
      monthlyPriceFamily: 1488.67,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              610.72,
              968.2,
              1042.17,
              1488.67
            ]
          },
          {
            label: "30-44",
            prices: [
              644.8,
              1038.15,
              1126.96,
              1602.71
            ]
          },
          {
            label: "45-54",
            prices: [
              734.27,
              1202.65,
              1257.21,
              1742.18
            ]
          },
          {
            label: "55-64",
            prices: [
              807.91,
              1323.73,
              1406.13,
              2088.8
            ]
          }
        ]
      },
      deductible: 5000,
      outOfPocketMax: 8300,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "HSA-qualified Aetna PPO plan with out-of-network coverage — no referral needed to see a specialist",
        "$5,000 individual / $10,000 family deductible, 20/80 coinsurance in-network (50/50 out-of-network)",
        "$8,300 individual / $16,600 family out-of-pocket max in-network ($16,600 / $33,200 out-of-network)",
        "Primary care, specialist, labs, and imaging are all deductible then 20% coinsurance (HSA plan design)",
        "$0 preventive care; $0 telemedicine via MyLiveDoc",
        "Kroger PBM — generic drugs deductible then 20% coinsurance; 90-day Costco mail order"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-5000-hsa-ppo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-5000-hsa-ppo-sbc.pdf",
      description: "PSM Livelihood 5000 HSA PPO — an HSA-qualified Aetna PPO plan with a $5,000 individual deductible and 20/80 coinsurance in-network. All services, including office visits, apply to the deductible before coinsurance kicks in. Includes out-of-network coverage at 50/50 coinsurance. Deductible $5,000 / $10,000 in-network ($10,000 / $20,000 out-of-network), out-of-pocket max $8,300 / $16,600 in-network ($16,600 / $33,200 out-of-network), coinsurance 20/80 in-network, 50/50 out-of-network. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },
    {
      id: "psm-livelihood-6000-ppo",
      program: "psm-livelihood-ppo",
      category: "major-medical",
      subType: "PPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 6000 PPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 605.75,
      monthlyPriceFamily: 1463.99,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              605.75,
              952.97,
              1032.34,
              1463.99
            ]
          },
          {
            label: "30-44",
            prices: [
              631.44,
              997.04,
              1080.88,
              1535.48
            ]
          },
          {
            label: "45-54",
            prices: [
              697.25,
              1135.48,
              1195.66,
              1699.54
            ]
          },
          {
            label: "55-64",
            prices: [
              746.19,
              1282.58,
              1353.23,
              1971.82
            ]
          }
        ]
      },
      deductible: 6000,
      outOfPocketMax: 10000,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "Aetna PPO network with out-of-network coverage — no referral needed to see a specialist",
        "$6,000 individual / $12,000 family deductible, 20/80 coinsurance in-network (50/50 out-of-network)",
        "$10,000 individual / $20,000 family out-of-pocket max in-network ($20,000 / $40,000 out-of-network)",
        "$25 primary care / $40 specialist copay; $0 telemedicine through MyLiveDoc",
        "$0 preventive care; $60 urgent care copay",
        "Kroger PBM — $5 copay generic (30-day retail, deductible waived); $20 copay 90-day Costco mail order"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-6000-ppo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-6000-ppo-sbc.pdf",
      description: "PSM Livelihood 6000 PPO — an Aetna PPO plan with a $6,000 individual deductible and 20/80 coinsurance in-network. Includes out-of-network coverage at 50/50 coinsurance after the higher out-of-network deductible. Deductible $6,000 / $12,000 in-network ($12,000 / $24,000 out-of-network), out-of-pocket max $10,000 / $20,000 in-network ($20,000 / $40,000 out-of-network), coinsurance 20/80 in-network, 50/50 out-of-network. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },
    {
      id: "psm-livelihood-7500-ppo",
      program: "psm-livelihood-ppo",
      category: "major-medical",
      subType: "PPO",
      carrier: "PSM Livelihood",
      planName: "Livelihood 7500 PPO",
      tier: "N/A",
      network: "Aetna",
      monthlyPriceIndividual: 551.52,
      monthlyPriceFamily: 1307.0,
      priceUnitLabel: "starting /mo",
      rateTable: {
        rowHeader: "Age",
        columns: [
          "Employee Only",
          "Employee + Child(ren)",
          "Employee + Spouse",
          "Family"
        ],
        rows: [
          {
            label: "18-29",
            prices: [
              551.52,
              857.57,
              926.76,
              1307.0
            ]
          },
          {
            label: "30-44",
            prices: [
              574.29,
              896.42,
              969.51,
              1369.81
            ]
          },
          {
            label: "45-54",
            prices: [
              641.01,
              1032.09,
              1084.3,
              1533.03
            ]
          },
          {
            label: "55-64",
            prices: [
              722.07,
              1238.21,
              1323.73,
              1795.37
            ]
          }
        ]
      },
      deductible: 7500,
      outOfPocketMax: 10000,
      states: [
        "AK",
        "AL",
        "AR",
        "AZ",
        "CO",
        "DC",
        "DE",
        "FL",
        "GA",
        "ID",
        "IL",
        "IN",
        "KS",
        "KY",
        "LA",
        "MA",
        "ME",
        "MI",
        "MO",
        "MS",
        "MT",
        "NC",
        "ND",
        "NJ",
        "NM",
        "NV",
        "NY",
        "OH",
        "OK",
        "RI",
        "SC",
        "SD",
        "TN",
        "TX",
        "UT",
        "VA",
        "WV",
        "WY"
      ],
      keyBenefits: [
        "Aetna PPO network with out-of-network coverage — no referral needed to see a specialist",
        "$7,500 individual / $15,000 family deductible, 20/80 coinsurance in-network (50/50 out-of-network)",
        "$10,000 individual / $20,000 family out-of-pocket max in-network ($20,000 / $40,000 out-of-network)",
        "$25 primary care / $40 specialist copay; $0 telemedicine through MyLiveDoc",
        "$0 preventive care; $60 urgent care copay",
        "Kroger PBM — $5 copay generic (30-day retail, deductible waived); $20 copay 90-day Costco mail order"
      ],
      brochureUrl: "docs/brochures/psm-livelihood-7500-ppo-brochure.pdf",
      sbcUrl: "docs/sbc/psm-livelihood-7500-ppo-sbc.pdf",
      description: "PSM Livelihood 7500 PPO — an Aetna PPO plan with a $7,500 individual deductible and 20/80 coinsurance in-network. Includes out-of-network coverage at 50/50 coinsurance after the higher out-of-network deductible. Deductible $7,500 / $15,000 in-network ($15,000 / $30,000 out-of-network), out-of-pocket max $10,000 / $20,000 in-network ($20,000 / $40,000 out-of-network), coinsurance 20/80 in-network, 50/50 out-of-network. Available in AK, AL, AR, AZ, CO, DC, DE, FL, GA, ID, IL, IN, KS, KY, LA, MA, ME, MI, MO, MS, MT, NC, ND, NJ, NM, NV, NY, OH, OK, RI, SC, SD, TN, TX, UT, VA, WV, and WY."
    },

    /* ---- Bright Life Health & Wellness plans (medical + Humana dental/vision/life add-ons), loaded 2026-10-15. Rates effective 9/1/2026. ---- */

    {
      id: "bright-life-mm-2500",
      program: "bright-life",
      category: "major-medical",
      subType: "Major Medical",
      carrier: "Bright Life Health & Wellness",
      planName: "MM $2,500",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 689.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [689.00, 1219.00, 1189.00, 1679.00] },
          { label: "30-44", prices: [719.00, 1269.00, 1249.00, 1749.00] },
          { label: "45-54", prices: [759.00, 1319.00, 1279.00, 1819.00] },
          { label: "55-64", prices: [839.00, 1489.00, 1359.00, 2099.00] }
        ]
      },
      deductible: 2500,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "Cigna network with in- and out-of-network coverage — no referral needed",
        "$2,500 individual / $5,000 family in-network deductible; 20% coinsurance",
        "$10,600 individual / $21,200 family in-network out-of-pocket max; unlimited annual benefit",
        "$50 PCP / $60 specialist / $75 urgent care copay",
        "Preventive care at $0 copay / $0 deductible",
        "$0 unlimited telemedicine via Our Live Doc (virtual primary, urgent care & behavioral health)",
        "Rx via Verus: $0 preventive, $10 generic, $90 preferred / $110 non-preferred brand (30-day retail)"
      ],
      brochureUrl: "docs/brochures/bright-life-mm-2500-brochure.pdf",
      sbcUrl: "docs/sbc/bright-life-mm-sbc.pdf",
      description: "Bright Life's Major Medical plan on the Cigna network — $2,500 in-network deductible, 20% coinsurance after deductible, unlimited annual maximum benefit, and out-of-network coverage included. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "bright-life-mm-5300",
      program: "bright-life",
      category: "major-medical",
      subType: "Major Medical",
      carrier: "Bright Life Health & Wellness",
      planName: "MM $5,300",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 614.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [614.00, 1089.00, 984.00, 1479.00] },
          { label: "30-44", prices: [634.00, 1119.00, 1024.00, 1539.00] },
          { label: "45-54", prices: [654.00, 1179.00, 1064.00, 1599.00] },
          { label: "55-64", prices: [684.00, 1269.00, 1134.00, 1729.00] }
        ]
      },
      deductible: 5300,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "Cigna network with in- and out-of-network coverage — no referral needed",
        "$5,300 individual / $10,600 family in-network deductible; 20% coinsurance",
        "$10,600 individual / $21,200 family in-network out-of-pocket max; unlimited annual benefit",
        "$50 PCP / $60 specialist / $75 urgent care copay",
        "Preventive care at $0 copay / $0 deductible",
        "$0 unlimited telemedicine via Our Live Doc (virtual primary, urgent care & behavioral health)",
        "Rx via Verus: $0 preventive, $10 generic, $90 preferred / $110 non-preferred brand (30-day retail)"
      ],
      brochureUrl: "docs/brochures/bright-life-mm-5300-brochure.pdf",
      sbcUrl: "docs/sbc/bright-life-mm-sbc.pdf",
      description: "Bright Life's Major Medical plan on the Cigna network — $5,300 in-network deductible, 20% coinsurance after deductible, unlimited annual maximum benefit, and out-of-network coverage included. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "bright-life-mm-8100",
      program: "bright-life",
      category: "major-medical",
      subType: "Major Medical",
      carrier: "Bright Life Health & Wellness",
      planName: "MM $8,100",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 514.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [514.00, 909.00, 834.00, 1199.00] },
          { label: "30-44", prices: [534.00, 939.00, 864.00, 1249.00] },
          { label: "45-54", prices: [564.00, 989.00, 884.00, 1299.00] },
          { label: "55-64", prices: [604.00, 1049.00, 964.00, 1399.00] }
        ]
      },
      deductible: 8100,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "Cigna network with in- and out-of-network coverage — no referral needed",
        "$8,100 individual / $16,200 family in-network deductible; 20% coinsurance",
        "$10,600 individual / $21,200 family in-network out-of-pocket max; unlimited annual benefit",
        "$50 PCP / $60 specialist / $75 urgent care copay",
        "Preventive care at $0 copay / $0 deductible",
        "$0 unlimited telemedicine via Our Live Doc (virtual primary, urgent care & behavioral health)",
        "Rx via Verus: $0 preventive, $10 generic, $90 preferred / $110 non-preferred brand (30-day retail)"
      ],
      brochureUrl: "docs/brochures/bright-life-mm-8100-brochure.pdf",
      sbcUrl: "docs/sbc/bright-life-mm-sbc.pdf",
      description: "Bright Life's Major Medical plan on the Cigna network — $8,100 in-network deductible, 20% coinsurance after deductible, unlimited annual maximum benefit, and out-of-network coverage included. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "bright-life-hsa-5500",
      program: "bright-life",
      category: "major-medical",
      subType: "HSA",
      carrier: "Bright Life Health & Wellness",
      planName: "HSA $5,500",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 514.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [514.00, 909.00, 834.00, 1239.00] },
          { label: "30-44", prices: [534.00, 939.00, 864.00, 1289.00] },
          { label: "45-54", prices: [564.00, 989.00, 904.00, 1349.00] },
          { label: "55-64", prices: [604.00, 1079.00, 1044.00, 1459.00] }
        ]
      },
      deductible: 5500,
      outOfPocketMax: 8500,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "HSA-qualified high-deductible plan on the Cigna network (in- and out-of-network)",
        "$5,500 individual / $11,000 family in-network deductible; 20% coinsurance",
        "$8,500 individual / $17,000 family in-network out-of-pocket max",
        "Office visits, urgent care and ER at 20% after deductible",
        "Preventive care at $0 deductible",
        "$0 Our Live Doc telemedicine after deductible"
      ],
      brochureUrl: "docs/brochures/bright-life-hsa-5500-brochure.pdf",
      sbcUrl: "docs/sbc/bright-life-hsa-sbc.pdf",
      description: "Bright Life's HSA-compatible plan on the Cigna network — $5,500 in-network deductible, then 20% coinsurance up to an $8,500 individual out-of-pocket max. Pairs with a Health Savings Account. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "bright-life-hsa-8500",
      program: "bright-life",
      category: "major-medical",
      subType: "HSA",
      carrier: "Bright Life Health & Wellness",
      planName: "HSA $8,500",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 454.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [454.00, 734.00, 719.00, 889.00] },
          { label: "30-44", prices: [484.00, 839.00, 824.00, 949.00] },
          { label: "45-54", prices: [514.00, 909.00, 884.00, 1059.00] },
          { label: "55-64", prices: [554.00, 1009.00, 984.00, 1169.00] }
        ]
      },
      deductible: 8500,
      outOfPocketMax: 8500,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "HSA-qualified high-deductible plan on the Cigna network (in- and out-of-network)",
        "$8,500 individual / $17,000 family in-network deductible; 20% coinsurance",
        "$8,500 individual / $17,000 family in-network out-of-pocket max",
        "Office visits, urgent care and ER at 20% after deductible",
        "Preventive care at $0 deductible",
        "$0 Our Live Doc telemedicine after deductible"
      ],
      brochureUrl: "docs/brochures/bright-life-hsa-8500-brochure.pdf",
      sbcUrl: "docs/sbc/bright-life-hsa-sbc.pdf",
      description: "Bright Life's HSA-compatible plan on the Cigna network — $8,500 in-network deductible, then 20% coinsurance up to an $8,500 individual out-of-pocket max. Pairs with a Health Savings Account. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "bright-life-copay-ppo-1250",
      program: "bright-life",
      category: "major-medical",
      subType: "Copay PPO",
      carrier: "Bright Life Health & Wellness",
      planName: "Copay PPO $1,250",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 389.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [389.00, 729.00, 719.00, 1029.00] },
          { label: "30-44", prices: [409.00, 769.00, 759.00, 1059.00] },
          { label: "45-54", prices: [429.00, 829.00, 819.00, 1129.00] },
          { label: "55-64", prices: [459.00, 849.00, 829.00, 1169.00] }
        ]
      },
      deductible: 1250,
      outOfPocketMax: 9200,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "Cigna PPO network with out-of-network coverage — no referral needed",
        "$1,250 individual / $2,500 family in-network deductible; 80/20 coinsurance",
        "$9,200 individual / $18,400 family out-of-pocket max",
        "$50 PCP / $75 specialist / $90 urgent care copay (deductible doesn't apply)",
        "$1,000 ER copay after deductible",
        "$0 unlimited telemedicine via Our Live Doc (virtual primary, urgent care & behavioral health)",
        "Rx via Verus: $0 generic copay in-network"
      ],
      brochureUrl: "docs/brochures/bright-life-copay-ppo-1250-brochure.pdf",
      sbcUrl: "docs/sbc/bright-life-copay-ppo-sbc.pdf",
      description: "Bright Life's Copay PPO on the Cigna network — flat copays for office, specialist and urgent care visits, with a $1,250 in-network deductible for bigger-ticket care. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "bright-life-copay-ppo-2200",
      program: "bright-life",
      category: "major-medical",
      subType: "Copay PPO",
      carrier: "Bright Life Health & Wellness",
      planName: "Copay PPO $2,200",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 379.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [379.00, 719.00, 709.00, 979.00] },
          { label: "30-44", prices: [399.00, 749.00, 739.00, 1019.00] },
          { label: "45-54", prices: [419.00, 809.00, 799.00, 1099.00] },
          { label: "55-64", prices: [449.00, 839.00, 819.00, 1129.00] }
        ]
      },
      deductible: 2200,
      outOfPocketMax: 9200,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "Cigna PPO network with out-of-network coverage — no referral needed",
        "$2,200 individual / $4,400 family in-network deductible; 80/20 coinsurance",
        "$9,200 individual / $18,400 family out-of-pocket max",
        "$50 PCP / $75 specialist / $90 urgent care copay (deductible doesn't apply)",
        "$1,000 ER copay after deductible",
        "$0 unlimited telemedicine via Our Live Doc (virtual primary, urgent care & behavioral health)",
        "Rx via Verus: $0 generic copay in-network"
      ],
      brochureUrl: "docs/brochures/bright-life-copay-ppo-2200-brochure.pdf",
      sbcUrl: "docs/sbc/bright-life-copay-ppo-sbc.pdf",
      description: "Bright Life's Copay PPO on the Cigna network — flat copays for office, specialist and urgent care visits, with a $2,200 in-network deductible for bigger-ticket care. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "bright-life-copay-ppo-3500",
      program: "bright-life",
      category: "major-medical",
      subType: "Copay PPO",
      carrier: "Bright Life Health & Wellness",
      planName: "Copay PPO $3,500",
      tier: "N/A",
      network: "Cigna",
      monthlyPriceIndividual: 359.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [359.00, 689.00, 679.00, 949.00] },
          { label: "30-44", prices: [379.00, 719.00, 709.00, 989.00] },
          { label: "45-54", prices: [399.00, 779.00, 769.00, 1079.00] },
          { label: "55-64", prices: [429.00, 809.00, 799.00, 1099.00] }
        ]
      },
      deductible: 3500,
      outOfPocketMax: 9200,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "Cigna PPO network with out-of-network coverage — no referral needed",
        "$3,500 individual / $7,000 family in-network deductible; 80/20 coinsurance",
        "$9,200 individual / $18,400 family out-of-pocket max",
        "$50 PCP / $75 specialist / $90 urgent care copay (deductible doesn't apply)",
        "$1,000 ER copay after deductible",
        "$0 unlimited telemedicine via Our Live Doc (virtual primary, urgent care & behavioral health)",
        "Rx via Verus: $0 generic copay in-network"
      ],
      brochureUrl: "docs/brochures/bright-life-copay-ppo-3500-brochure.pdf",
      sbcUrl: "docs/sbc/bright-life-copay-ppo-sbc.pdf",
      description: "Bright Life's Copay PPO on the Cigna network — flat copays for office, specialist and urgent care visits, with a $3,500 in-network deductible for bigger-ticket care. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "bright-life-vl-1500",
      program: "bright-life",
      category: "major-medical",
      subType: "Visit Limit",
      carrier: "Bright Life Health & Wellness",
      planName: "VL $1,500",
      tier: "N/A",
      network: "PHCS",
      monthlyPriceIndividual: 309.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [309.00, 589.00, 579.00, 849.00] },
          { label: "30-44", prices: [339.00, 644.00, 629.00, 909.00] },
          { label: "45-54", prices: [389.00, 714.00, 699.00, 979.00] },
          { label: "55-64", prices: [399.00, 764.00, 749.00, 1009.00] }
        ]
      },
      deductible: 1500,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "PHCS network (in-network only); lowest premium in the Bright Life lineup",
        "$1,500 individual / $3,000 family deductible",
        "$50 PCP / specialist / urgent care copay — 10 combined office visits per benefit period",
        "$750 ER copay after deductible (2 accident + 2 sickness visits per period)",
        "$2,500 copay per hospital admission after deductible (10 days/admission, 3 admissions/period)",
        "$0 unlimited telemedicine via Our Live Doc (virtual primary, urgent care & behavioral health)"
      ],
      brochureUrl: "docs/brochures/bright-life-vl-1500-brochure.pdf",
      sbcUrl: "docs/sbc/bright-life-vl-sbc.pdf",
      description: "Bright Life's Visit Limit plan on the PHCS network — a lower-premium option with a $1,500 deductible, flat copays and set visit limits per service rather than unlimited coverage. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "bright-life-vl-2500",
      program: "bright-life",
      category: "major-medical",
      subType: "Visit Limit",
      carrier: "Bright Life Health & Wellness",
      planName: "VL $2,500",
      tier: "N/A",
      network: "PHCS",
      monthlyPriceIndividual: 299.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [299.00, 564.00, 549.00, 829.00] },
          { label: "30-44", prices: [329.00, 624.00, 609.00, 889.00] },
          { label: "45-54", prices: [379.00, 694.00, 679.00, 959.00] },
          { label: "55-64", prices: [389.00, 744.00, 729.00, 989.00] }
        ]
      },
      deductible: 2500,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "PHCS network (in-network only); lowest premium in the Bright Life lineup",
        "$2,500 individual / $5,000 family deductible",
        "$50 PCP / specialist / urgent care copay — 10 combined office visits per benefit period",
        "$750 ER copay after deductible (2 accident + 2 sickness visits per period)",
        "$2,500 copay per hospital admission after deductible (10 days/admission, 3 admissions/period)",
        "$0 unlimited telemedicine via Our Live Doc (virtual primary, urgent care & behavioral health)"
      ],
      brochureUrl: "docs/brochures/bright-life-vl-2500-brochure.pdf",
      sbcUrl: "docs/sbc/bright-life-vl-sbc.pdf",
      description: "Bright Life's Visit Limit plan on the PHCS network — a lower-premium option with a $2,500 deductible, flat copays and set visit limits per service rather than unlimited coverage. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "bright-life-vl-3500",
      program: "bright-life",
      category: "major-medical",
      subType: "Visit Limit",
      carrier: "Bright Life Health & Wellness",
      planName: "VL $3,500",
      tier: "N/A",
      network: "PHCS",
      monthlyPriceIndividual: 289.00,
      monthlyPriceFamily: null,
      priceUnitLabel: "starting /mo",
      rateTable: {
        columns: ["Employee", "Employee + Spouse", "Employee + Child(ren)", "Family"],
        rows: [
          { label: "18-29", prices: [289.00, 544.00, 529.00, 809.00] },
          { label: "30-44", prices: [319.00, 604.00, 589.00, 869.00] },
          { label: "45-54", prices: [359.00, 674.00, 659.00, 939.00] },
          { label: "55-64", prices: [379.00, 724.00, 709.00, 969.00] }
        ]
      },
      deductible: 3500,
      outOfPocketMax: 10600,
      states: ["ALL"],
      keyBenefits: [
        "Rate is age-banded and varies by household tier — see the full pricing table",
        "PHCS network (in-network only); lowest premium in the Bright Life lineup",
        "$3,500 individual / $7,000 family deductible",
        "$50 PCP / specialist / urgent care copay — 10 combined office visits per benefit period",
        "$750 ER copay after deductible (2 accident + 2 sickness visits per period)",
        "$2,500 copay per hospital admission after deductible (10 days/admission, 3 admissions/period)",
        "$0 unlimited telemedicine via Our Live Doc (virtual primary, urgent care & behavioral health)"
      ],
      brochureUrl: "docs/brochures/bright-life-vl-3500-brochure.pdf",
      sbcUrl: "docs/sbc/bright-life-vl-sbc.pdf",
      description: "Bright Life's Visit Limit plan on the PHCS network — a lower-premium option with a $3,500 deductible, flat copays and set visit limits per service rather than unlimited coverage. Rate shown is the starting price (age 18-29, Employee only) — see the full age/tier pricing table."
    },
    {
      id: "bright-life-dental-silver-ppo",
      program: "bright-life",
      standalone: false,
      category: "supplemental",
      subType: "Dental",
      carrier: "Humana (Bright Life Health & Wellness)",
      planName: "Dental Silver PPO",
      tier: "N/A",
      monthlyPriceIndividual: 53.33,
      monthlyPriceFamily: 183.96,
      rateTiers: [
        { label: "Employee", price: 53.33 },
        { label: "Employee + Spouse", price: 106.66 },
        { label: "Employee + Child(ren)", price: 119.99 },
        { label: "Family", price: 183.96 }
      ],
      deductible: 50,
      outOfPocketMax: null,
      states: ["AL", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "TN", "UT", "VT", "VA", "WA", "WI", "WY"],
      keyBenefits: [
        "Humana PPO/Traditional Preferred network",
        "$1,500 annual maximum + 30% extended coverage after it's met",
        "100% preventive care, no deductible (exams, cleanings, x-rays)",
        "80% basic services after deductible (fillings, extractions)",
        "50% major services after deductible (crowns, bridges, dentures)",
        "$50 individual / $150 family deductible"
      ],
      brochureUrl: "docs/brochures/bright-life-dental-silver-ppo-brochure.pdf",
      sbcUrl: null,
      description: "Humana Dental Silver PPO, $1,500 annual max. Not offered in AK, GA, LA, SD, TX, or WV — the Dental Silver TRP plan is offered in those states instead."
    },
    {
      id: "bright-life-dental-gold-ppo-ortho",
      program: "bright-life",
      standalone: false,
      category: "supplemental",
      subType: "Dental",
      carrier: "Humana (Bright Life Health & Wellness)",
      planName: "Dental Gold PPO + Ortho",
      tier: "N/A",
      monthlyPriceIndividual: 60.95,
      monthlyPriceFamily: 227.72,
      rateTiers: [
        { label: "Employee", price: 60.95 },
        { label: "Employee + Spouse", price: 121.92 },
        { label: "Employee + Child(ren)", price: 151.06 },
        { label: "Family", price: 227.72 }
      ],
      deductible: 50,
      outOfPocketMax: null,
      states: ["AL", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "TN", "UT", "VT", "VA", "WA", "WI", "WY"],
      keyBenefits: [
        "Humana PPO/Traditional Preferred network",
        "Unlimited annual maximum",
        "100% preventive care, no deductible (exams, cleanings, x-rays)",
        "80% basic / 50% major services after deductible",
        "Adult & child orthodontia: 50%, up to $1,500 lifetime max",
        "$50 individual / $150 family deductible"
      ],
      brochureUrl: "docs/brochures/bright-life-dental-gold-ppo-ortho-brochure.pdf",
      sbcUrl: null,
      description: "Humana Dental Gold PPO with unlimited annual max and adult/child orthodontia. Not offered in AK, GA, LA, SD, TX, or WV — the Dental Gold TRP plan is offered in those states instead."
    },
    {
      id: "bright-life-dental-silver-trp",
      program: "bright-life",
      standalone: false,
      category: "supplemental",
      subType: "Dental",
      carrier: "Humana (Bright Life Health & Wellness)",
      planName: "Dental Silver TRP",
      tier: "N/A",
      monthlyPriceIndividual: 58.77,
      monthlyPriceFamily: 202.73,
      rateTiers: [
        { label: "Employee", price: 58.77 },
        { label: "Employee + Spouse", price: 117.52 },
        { label: "Employee + Child(ren)", price: 132.23 },
        { label: "Family", price: 202.73 }
      ],
      deductible: 50,
      outOfPocketMax: null,
      states: ["AK", "GA", "LA", "SD", "TX", "WV"],
      keyBenefits: [
        "Only offered in AK, GA, LA, SD, TX & WV",
        "Humana PPO/Traditional Preferred network",
        "$1,500 annual maximum + 30% extended coverage after it's met",
        "100% preventive care, no deductible (exams, cleanings, x-rays)",
        "80% basic / 50% major services after deductible (in or out of network)"
      ],
      brochureUrl: "docs/brochures/bright-life-dental-silver-trp-brochure.pdf",
      sbcUrl: null,
      description: "Humana Dental Silver TRP, $1,500 annual max — the Silver option for AK, GA, LA, SD, TX, and WV residents."
    },
    {
      id: "bright-life-dental-gold-trp-ortho",
      program: "bright-life",
      standalone: false,
      category: "supplemental",
      subType: "Dental",
      carrier: "Humana (Bright Life Health & Wellness)",
      planName: "Dental Gold TRP + Ortho",
      tier: "N/A",
      monthlyPriceIndividual: 68.14,
      monthlyPriceFamily: 252.48,
      rateTiers: [
        { label: "Employee", price: 68.14 },
        { label: "Employee + Spouse", price: 136.27 },
        { label: "Employee + Child(ren)", price: 164.24 },
        { label: "Family", price: 252.48 }
      ],
      deductible: 50,
      outOfPocketMax: null,
      states: ["AK", "GA", "LA", "SD", "TX", "WV"],
      keyBenefits: [
        "Only offered in AK, GA, LA, SD, TX & WV",
        "Humana PPO/Traditional Preferred network",
        "Unlimited annual maximum",
        "100% preventive care, no deductible (exams, cleanings, x-rays)",
        "Adult & child orthodontia: 50%, up to $1,500 lifetime max"
      ],
      brochureUrl: "docs/brochures/bright-life-dental-gold-trp-ortho-brochure.pdf",
      sbcUrl: null,
      description: "Humana Dental Gold TRP with unlimited annual max and adult/child orthodontia — the Gold option for AK, GA, LA, SD, TX, and WV residents."
    },
    {
      id: "bright-life-vision",
      program: "bright-life",
      standalone: false,
      category: "supplemental",
      subType: "Vision",
      carrier: "Humana (Bright Life Health & Wellness)",
      planName: "Humana Vision",
      tier: "N/A",
      monthlyPriceIndividual: 12.22,
      monthlyPriceFamily: 36.48,
      rateTiers: [
        { label: "Employee", price: 12.22 },
        { label: "Employee + Spouse", price: 24.45 },
        { label: "Employee + Child(ren)", price: 23.22 },
        { label: "Family", price: 36.48 }
      ],
      deductible: null,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: ["Humana vision coverage", "Add-on to any Bright Life medical plan"],
      brochureUrl: "docs/brochures/bright-life-dental-vision-life-rates.pdf",
      sbcUrl: null,
      description: "Humana vision coverage available alongside a Bright Life medical plan. Ask your agent for the full vision benefit summary."
    },
    {
      id: "bright-life-basic-life",
      program: "bright-life",
      standalone: false,
      category: "supplemental",
      subType: "Life",
      carrier: "Humana (Bright Life Health & Wellness)",
      planName: "Basic Life with AD&D",
      tier: "N/A",
      monthlyPriceIndividual: 14.85,
      monthlyPriceFamily: 35.85,
      rateTiers: [
        { label: "Employee", price: 14.85 },
        { label: "Employee + Spouse", price: 25.35 },
        { label: "Employee + Child(ren)", price: 25.35 },
        { label: "Family", price: 35.85 }
      ],
      deductible: null,
      outOfPocketMax: null,
      states: ["ALL"],
      keyBenefits: [
        "$25,000 employee / $10,000 spouse / $5,000 per child coverage",
        "Includes Accidental Death & Dismemberment (AD&D)",
        "Children covered from 6 months to age 26",
        "Claims handled by Humana life service specialists"
      ],
      brochureUrl: "docs/brochures/bright-life-basic-life-brochure.pdf",
      sbcUrl: null,
      description: "Humana Basic Life insurance with AD&D — $25k for the employee, $10k for a spouse, and $5k per child (ages 6 months to 26)."
    },
    // AmeriBenefit Plan (association-based, self-employed / business owners) — added 2026-11-10
    {
      "id": "ameribenefit-cat-10000",
    "spdUrl": "docs/plan-documents/ameribenefit-cat-spd-2027.pdf",
      "program": "ameribenefit",
      "category": "major-medical",
      "subType": "Catastrophic",
      "carrier": "AmeriBenefit Plan",
      "planName": "$10,000 CAT",
      "tier": "N/A",
      "network": "Cigna PPO",
      "monthlyPriceIndividual": 307.0,
      "monthlyPriceFamily": null,
      "priceUnitLabel": "starting /mo",
      "healthTierRates": {
        "Tier 1": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                307.0,
                557.0,
                547.0,
                837.0
              ]
            },
            {
              "label": "30-44",
              "prices": [
                317.0,
                587.0,
                577.0,
                887.0
              ]
            },
            {
              "label": "45-54",
              "prices": [
                337.0,
                617.0,
                607.0,
                917.0
              ]
            },
            {
              "label": "55-64",
              "prices": [
                357.0,
                677.0,
                667.0,
                997.0
              ]
            }
          ]
        },
        "Tier 2": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                351.84,
                631.84,
                620.64,
                945.44
              ]
            },
            {
              "label": "30-44",
              "prices": [
                363.04,
                665.44,
                654.24,
                1001.44
              ]
            },
            {
              "label": "45-54",
              "prices": [
                385.44,
                699.04,
                687.84,
                1035.04
              ]
            },
            {
              "label": "55-64",
              "prices": [
                407.84,
                766.24,
                755.04,
                1124.64
              ]
            }
          ]
        },
        "Tier 3": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                423.17,
                753.57,
                740.36,
                1123.62
              ]
            },
            {
              "label": "30-44",
              "prices": [
                436.39,
                793.22,
                780.0,
                1189.7
              ]
            },
            {
              "label": "45-54",
              "prices": [
                462.82,
                832.87,
                819.65,
                1229.35
              ]
            },
            {
              "label": "55-64",
              "prices": [
                489.25,
                912.16,
                898.95,
                1335.08
              ]
            }
          ]
        }
      },
      "deductible": 10000,
      "outOfPocketMax": 10000,
      "states": [
        "ALL"
      ],
      "keyBenefits": [
        "Cigna PPO network with out-of-network coverage — no referral needed",
        "$10,000 individual / $20,000 family deductible; 100/0 coinsurance in-network",
        "No copays — everything is covered 100% after the deductible",
        "$10,000 individual / $20,000 family out-of-pocket max (in-network)",
        "$0 preventive care and $0 telemedicine (Our Live Doc)",
        "Generic Rx $0 copay; brand-name not covered (patient assistance program available)",
        "Elective surgeries/procedures not covered the first 90 days"
      ],
      "brochureUrl": null,
      "sbcUrl": "docs/sbc/ameribenefit-cat-10000-sbc-2027.pdf",
      "extraDocs": [
        {
          "label": "Association Plan Comparison (Basic / Plus / Preferred)",
          "url": "docs/brochures/ameribenefit-association-plans.pdf"
        }
      ],
      "requiresAssociation": true,
      "description": "AmeriBenefit $10,000 CAT on the Cigna PPO network. Medically underwritten, but you can't be declined — your rate is set by your health tier (Tier 1 very healthy, Tier 2 somewhat healthy, Tier 3 higher health needs). Rate shown is the starting price (Tier 1, age 18-29, Employee only). Requires an AmeriBenefit Association Plan membership ($19.99–$49.99/mo, not included in the rate)."
    },
    {
      "id": "ameribenefit-mm-5500",
    "spdUrl": "docs/plan-documents/ameribenefit-mm-spd-2027.pdf",
      "program": "ameribenefit",
      "category": "major-medical",
      "subType": "Major Medical",
      "carrier": "AmeriBenefit Plan",
      "planName": "MM $5,500",
      "tier": "N/A",
      "network": "Cigna PPO",
      "monthlyPriceIndividual": 628.14,
      "monthlyPriceFamily": null,
      "priceUnitLabel": "starting /mo",
      "healthTierRates": {
        "Tier 1": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                628.14,
                1107.89,
                1001.84,
                1501.79
              ]
            },
            {
              "label": "30-44",
              "prices": [
                648.34,
                1138.19,
                1042.24,
                1562.39
              ]
            },
            {
              "label": "45-54",
              "prices": [
                668.54,
                1198.79,
                1082.64,
                1622.99
              ]
            },
            {
              "label": "55-64",
              "prices": [
                698.84,
                1289.69,
                1153.34,
                1754.29
              ]
            }
          ]
        },
        "Tier 2": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                757.08,
                1336.58,
                1208.48,
                1812.38
              ]
            },
            {
              "label": "30-44",
              "prices": [
                781.48,
                1373.18,
                1257.28,
                1885.58
              ]
            },
            {
              "label": "45-54",
              "prices": [
                805.88,
                1446.38,
                1306.08,
                1958.78
              ]
            },
            {
              "label": "55-64",
              "prices": [
                842.48,
                1556.18,
                1391.48,
                2117.38
              ]
            }
          ]
        },
        "Tier 3": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                941.28,
                1663.28,
                1503.68,
                2256.08
              ]
            },
            {
              "label": "30-44",
              "prices": [
                971.68,
                1708.88,
                1564.48,
                2347.28
              ]
            },
            {
              "label": "45-54",
              "prices": [
                1002.08,
                1800.08,
                1625.28,
                2438.48
              ]
            },
            {
              "label": "55-64",
              "prices": [
                1047.68,
                1936.88,
                1731.68,
                2636.08
              ]
            }
          ]
        }
      },
      "deductible": 5500,
      "outOfPocketMax": 10200,
      "states": [
        "ALL"
      ],
      "keyBenefits": [
        "Cigna PPO network with out-of-network coverage — no referral needed",
        "$5,500 individual / $11,000 family deductible; 80/20 coinsurance in-network",
        "$50 primary care / $75 specialist / $90 urgent care copay",
        "$10,200 individual / $20,400 family out-of-pocket max (in-network)",
        "$0 preventive care and $0 telemedicine (Our Live Doc)",
        "Rx: $20 generic / preferred brand not covered / $220 non-preferred brand / $550 specialty",
        "Elective surgeries/procedures not covered the first 90 days"
      ],
      "brochureUrl": null,
      "sbcUrl": "docs/sbc/ameribenefit-mm-5500-sbc-2027.pdf",
      "extraDocs": [
        {
          "label": "Association Plan Comparison (Basic / Plus / Preferred)",
          "url": "docs/brochures/ameribenefit-association-plans.pdf"
        }
      ],
      "requiresAssociation": true,
      "description": "AmeriBenefit MM $5,500 on the Cigna PPO network. Medically underwritten, but you can't be declined — your rate is set by your health tier (Tier 1 very healthy, Tier 2 somewhat healthy, Tier 3 higher health needs). Rate shown is the starting price (Tier 1, age 18-29, Employee only). Requires an AmeriBenefit Association Plan membership ($19.99–$49.99/mo, not included in the rate)."
    },
    {
      "id": "ameribenefit-mm-8300",
    "spdUrl": "docs/plan-documents/ameribenefit-mm-spd-2027.pdf",
      "program": "ameribenefit",
      "category": "major-medical",
      "subType": "Major Medical",
      "carrier": "AmeriBenefit Plan",
      "planName": "MM $8,300",
      "tier": "N/A",
      "network": "Cigna PPO",
      "monthlyPriceIndividual": 516.86,
      "monthlyPriceFamily": null,
      "priceUnitLabel": "starting /mo",
      "healthTierRates": {
        "Tier 1": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                516.86,
                907.91,
                833.66,
                1195.01
              ]
            },
            {
              "label": "30-44",
              "prices": [
                536.66,
                937.61,
                863.36,
                1244.51
              ]
            },
            {
              "label": "45-54",
              "prices": [
                566.36,
                987.11,
                883.16,
                1294.01
              ]
            },
            {
              "label": "55-64",
              "prices": [
                605.96,
                1046.51,
                962.36,
                1393.01
              ]
            }
          ]
        },
        "Tier 2": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                635.08,
                1116.98,
                1025.48,
                1470.78
              ]
            },
            {
              "label": "30-44",
              "prices": [
                659.48,
                1153.58,
                1062.08,
                1531.78
              ]
            },
            {
              "label": "45-54",
              "prices": [
                696.08,
                1214.58,
                1086.48,
                1592.78
              ]
            },
            {
              "label": "55-64",
              "prices": [
                744.88,
                1287.78,
                1184.08,
                1714.78
              ]
            }
          ]
        },
        "Tier 3": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                763.58,
                1344.23,
                1233.98,
                1770.53
              ]
            },
            {
              "label": "30-44",
              "prices": [
                792.98,
                1388.33,
                1278.08,
                1844.03
              ]
            },
            {
              "label": "45-54",
              "prices": [
                837.08,
                1461.83,
                1307.48,
                1917.53
              ]
            },
            {
              "label": "55-64",
              "prices": [
                895.88,
                1550.03,
                1425.08,
                2064.53
              ]
            }
          ]
        }
      },
      "deductible": 8300,
      "outOfPocketMax": 10200,
      "states": [
        "ALL"
      ],
      "keyBenefits": [
        "Cigna PPO network with out-of-network coverage — no referral needed",
        "$8,300 individual / $16,600 family deductible; 100/0 coinsurance in-network",
        "$50 primary care / $75 specialist / $90 urgent care copay",
        "$10,200 individual / $20,400 family out-of-pocket max (in-network)",
        "$0 preventive care and $0 telemedicine (Our Live Doc)",
        "Rx: $20 generic / preferred brand not covered / $220 non-preferred brand / $550 specialty; GLP-1 $550 copay",
        "Elective surgeries/procedures not covered the first 90 days"
      ],
      "brochureUrl": null,
      "sbcUrl": "docs/sbc/ameribenefit-mm-8300-sbc-2027.pdf",
      "extraDocs": [
        {
          "label": "Association Plan Comparison (Basic / Plus / Preferred)",
          "url": "docs/brochures/ameribenefit-association-plans.pdf"
        }
      ],
      "requiresAssociation": true,
      "description": "AmeriBenefit MM $8,300 on the Cigna PPO network. Medically underwritten, but you can't be declined — your rate is set by your health tier (Tier 1 very healthy, Tier 2 somewhat healthy, Tier 3 higher health needs). Rate shown is the starting price (Tier 1, age 18-29, Employee only). Requires an AmeriBenefit Association Plan membership ($19.99–$49.99/mo, not included in the rate)."
    },
    {
      "id": "ameribenefit-mm-2700",
    "spdUrl": "docs/plan-documents/ameribenefit-mm-spd-2027.pdf",
      "program": "ameribenefit",
      "category": "major-medical",
      "subType": "Major Medical",
      "carrier": "AmeriBenefit Plan",
      "planName": "MM $2,700",
      "tier": "N/A",
      "network": "Cigna PPO",
      "monthlyPriceIndividual": 683.22,
      "monthlyPriceFamily": null,
      "priceUnitLabel": "starting /mo",
      "healthTierRates": {
        "Tier 1": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                683.22,
                1202.62,
                1173.22,
                1653.42
              ]
            },
            {
              "label": "30-44",
              "prices": [
                712.62,
                1251.62,
                1213.22,
                1722.02
              ]
            },
            {
              "label": "45-54",
              "prices": [
                751.82,
                1300.62,
                1232.02,
                1790.62
              ]
            },
            {
              "label": "55-64",
              "prices": [
                830.22,
                1467.22,
                1339.82,
                2065.02
              ]
            }
          ]
        },
        "Tier 2": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                848.58,
                1495.18,
                1458.58,
                2056.38
              ]
            },
            {
              "label": "30-44",
              "prices": [
                885.18,
                1556.18,
                1498.58,
                2141.78
              ]
            },
            {
              "label": "45-54",
              "prices": [
                933.98,
                1617.18,
                1531.78,
                2227.18
              ]
            },
            {
              "label": "55-64",
              "prices": [
                1031.58,
                1824.58,
                1665.98,
                2568.78
              ]
            }
          ]
        }
      },
      "deductible": 2700,
      "outOfPocketMax": 10200,
      "states": [
        "ALL"
      ],
      "keyBenefits": [
        "Cigna PPO network with out-of-network coverage — no referral needed",
        "$2,700 individual / $5,400 family deductible; 80/20 coinsurance in-network",
        "$50 primary care / $75 specialist / $90 urgent care copay",
        "$10,200 individual / $20,400 family out-of-pocket max (in-network)",
        "$0 preventive care and $0 telemedicine (Our Live Doc)",
        "Rx: $20 generic / preferred brand not covered / $220 non-preferred brand / $550 specialty; GLP-1 $550 copay",
        "Elective surgeries/procedures not covered the first 90 days",
        "Available for Tier 1 and Tier 2 health ratings only"
      ],
      "brochureUrl": null,
      "sbcUrl": "docs/sbc/ameribenefit-mm-2700-sbc-2027.pdf",
      "extraDocs": [
        {
          "label": "Association Plan Comparison (Basic / Plus / Preferred)",
          "url": "docs/brochures/ameribenefit-association-plans.pdf"
        }
      ],
      "requiresAssociation": true,
      "description": "AmeriBenefit MM $2,700 on the Cigna PPO network. Medically underwritten, but you can't be declined — your rate is set by your health tier (Tier 1 very healthy, Tier 2 somewhat healthy, Tier 3 higher health needs). Rate shown is the starting price (Tier 1, age 18-29, Employee only). Requires an AmeriBenefit Association Plan membership ($19.99–$49.99/mo, not included in the rate)."
    },
    {
      "id": "ameribenefit-hsa-4500",
    "spdUrl": "docs/plan-documents/ameribenefit-hsa-spd-2027.pdf",
      "program": "ameribenefit",
      "category": "major-medical",
      "subType": "HSA",
      "carrier": "AmeriBenefit Plan",
      "planName": "HSA $4,500",
      "tier": "N/A",
      "network": "Cigna PPO",
      "monthlyPriceIndividual": 527.14,
      "monthlyPriceFamily": null,
      "priceUnitLabel": "starting /mo",
      "healthTierRates": {
        "Tier 1": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                527.14,
                926.09,
                850.34,
                1259.39
              ]
            },
            {
              "label": "30-44",
              "prices": [
                547.34,
                956.39,
                880.64,
                1309.89
              ]
            },
            {
              "label": "45-54",
              "prices": [
                577.64,
                1006.89,
                921.04,
                1370.49
              ]
            },
            {
              "label": "55-64",
              "prices": [
                618.04,
                1097.79,
                1001.84,
                1481.59
              ]
            }
          ]
        },
        "Tier 2": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                640.22,
                1126.07,
                1033.82,
                1531.97
              ]
            },
            {
              "label": "30-44",
              "prices": [
                664.82,
                1162.97,
                1070.72,
                1593.47
              ]
            },
            {
              "label": "45-54",
              "prices": [
                701.72,
                1224.47,
                1119.92,
                1667.27
              ]
            },
            {
              "label": "55-64",
              "prices": [
                750.92,
                1335.17,
                1218.32,
                1802.57
              ]
            }
          ]
        },
        "Tier 3": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                753.3,
                1326.05,
                1217.3,
                1804.55
              ]
            },
            {
              "label": "30-44",
              "prices": [
                782.3,
                1369.55,
                1260.8,
                1877.05
              ]
            },
            {
              "label": "45-54",
              "prices": [
                825.8,
                1442.05,
                1318.8,
                1964.05
              ]
            },
            {
              "label": "55-64",
              "prices": [
                883.8,
                1572.55,
                1434.8,
                2123.55
              ]
            }
          ]
        }
      },
      "deductible": 4500,
      "outOfPocketMax": 8700,
      "states": [
        "ALL"
      ],
      "keyBenefits": [
        "Cigna PPO network with out-of-network coverage — no referral needed",
        "$4,500 individual / $9,000 family deductible; 80/20 coinsurance in-network",
        "Office visits: 20% after deductible (HSA-qualified)",
        "$8,700 individual / $17,400 family out-of-pocket max (in-network)",
        "$0 preventive care and $0 telemedicine (Our Live Doc)",
        "Rx after deductible: $20 generic / $180 preferred brand / $220 non-preferred brand",
        "Elective surgeries/procedures not covered the first 90 days"
      ],
      "brochureUrl": null,
      "sbcUrl": "docs/sbc/ameribenefit-hsa-4500-sbc-2027.pdf",
      "extraDocs": [
        {
          "label": "Association Plan Comparison (Basic / Plus / Preferred)",
          "url": "docs/brochures/ameribenefit-association-plans.pdf"
        }
      ],
      "requiresAssociation": true,
      "description": "AmeriBenefit HSA $4,500 on the Cigna PPO network. Medically underwritten, but you can't be declined — your rate is set by your health tier (Tier 1 very healthy, Tier 2 somewhat healthy, Tier 3 higher health needs). Rate shown is the starting price (Tier 1, age 18-29, Employee only). Requires an AmeriBenefit Association Plan membership ($19.99–$49.99/mo, not included in the rate)."
    },
    {
      "id": "ameribenefit-hsa-8000",
    "spdUrl": "docs/plan-documents/ameribenefit-hsa-spd-2027.pdf",
      "program": "ameribenefit",
      "category": "major-medical",
      "subType": "HSA",
      "carrier": "AmeriBenefit Plan",
      "planName": "HSA $8,000",
      "tier": "N/A",
      "network": "Cigna PPO",
      "monthlyPriceIndividual": 466.54,
      "monthlyPriceFamily": null,
      "priceUnitLabel": "starting /mo",
      "healthTierRates": {
        "Tier 1": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                466.54,
                765.49,
                749.34,
                905.89
              ]
            },
            {
              "label": "30-44",
              "prices": [
                496.84,
                855.39,
                840.24,
                966.49
              ]
            },
            {
              "label": "45-54",
              "prices": [
                527.14,
                926.09,
                900.84,
                1077.59
              ]
            },
            {
              "label": "55-64",
              "prices": [
                567.54,
                1027.09,
                991.74,
                1188.69
              ]
            }
          ]
        },
        "Tier 2": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                566.42,
                830.87,
                910.82,
                1101.47
              ]
            },
            {
              "label": "30-44",
              "prices": [
                603.32,
                1039.97,
                1021.52,
                1175.27
              ]
            },
            {
              "label": "45-54",
              "prices": [
                640.22,
                1126.07,
                1095.32,
                1310.57
              ]
            },
            {
              "label": "55-64",
              "prices": [
                689.42,
                1249.07,
                1206.02,
                1445.87
              ]
            }
          ]
        },
        "Tier 3": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                666.3,
                978.05,
                1072.3,
                1297.05
              ]
            },
            {
              "label": "30-44",
              "prices": [
                709.8,
                1224.55,
                1202.8,
                1384.05
              ]
            },
            {
              "label": "45-54",
              "prices": [
                753.3,
                1326.05,
                1289.8,
                1543.55
              ]
            },
            {
              "label": "55-64",
              "prices": [
                811.3,
                1471.05,
                1420.3,
                1703.05
              ]
            }
          ]
        }
      },
      "deductible": 8000,
      "outOfPocketMax": 8700,
      "states": [
        "ALL"
      ],
      "keyBenefits": [
        "Cigna PPO network with out-of-network coverage — no referral needed",
        "$8,000 individual / $16,000 family deductible; 80/20 coinsurance in-network",
        "Office visits: 20% after deductible (HSA-qualified)",
        "$8,700 individual / $17,400 family out-of-pocket max (in-network)",
        "$0 preventive care and $0 telemedicine (Our Live Doc)",
        "Rx after deductible: $20 generic / $180 preferred brand / $220 non-preferred brand",
        "Elective surgeries/procedures not covered the first 90 days"
      ],
      "brochureUrl": null,
      "sbcUrl": "docs/sbc/ameribenefit-hsa-8000-sbc-2027.pdf",
      "extraDocs": [
        {
          "label": "Association Plan Comparison (Basic / Plus / Preferred)",
          "url": "docs/brochures/ameribenefit-association-plans.pdf"
        }
      ],
      "requiresAssociation": true,
      "description": "AmeriBenefit HSA $8,000 on the Cigna PPO network. Medically underwritten, but you can't be declined — your rate is set by your health tier (Tier 1 very healthy, Tier 2 somewhat healthy, Tier 3 higher health needs). Rate shown is the starting price (Tier 1, age 18-29, Employee only). Requires an AmeriBenefit Association Plan membership ($19.99–$49.99/mo, not included in the rate)."
    },
    {
      "id": "ameribenefit-copay-2500",
    "spdUrl": "docs/plan-documents/ameribenefit-copay-spd-2027.pdf",
      "program": "ameribenefit",
      "category": "major-medical",
      "subType": "Copay PPO",
      "carrier": "AmeriBenefit Plan",
      "planName": "Copay $2,500",
      "tier": "N/A",
      "network": "Cigna PPO",
      "monthlyPriceIndividual": 367.0,
      "monthlyPriceFamily": null,
      "priceUnitLabel": "starting /mo",
      "healthTierRates": {
        "Tier 1": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                367.0,
                712.62,
                702.82,
                967.42
              ]
            },
            {
              "label": "30-44",
              "prices": [
                399.02,
                742.02,
                732.22,
                1006.62
              ]
            },
            {
              "label": "45-54",
              "prices": [
                418.62,
                800.82,
                791.02,
                1085.02
              ]
            },
            {
              "label": "55-64",
              "prices": [
                448.02,
                830.22,
                810.62,
                1114.42
              ]
            }
          ]
        },
        "Tier 2": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                470.38,
                885.18,
                872.98,
                1202.38
              ]
            },
            {
              "label": "30-44",
              "prices": [
                494.78,
                921.78,
                909.58,
                1251.18
              ]
            },
            {
              "label": "45-54",
              "prices": [
                519.18,
                994.98,
                982.78,
                1348.78
              ]
            },
            {
              "label": "55-64",
              "prices": [
                555.78,
                1031.58,
                1007.18,
                1385.38
              ]
            }
          ]
        },
        "Tier 3": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                561.34,
                1057.74,
                1043.14,
                1437.34
              ]
            },
            {
              "label": "30-44",
              "prices": [
                590.54,
                1101.54,
                1086.94,
                1495.74
              ]
            },
            {
              "label": "45-54",
              "prices": [
                619.74,
                1189.14,
                1174.54,
                1612.54
              ]
            },
            {
              "label": "55-64",
              "prices": [
                663.54,
                1232.94,
                1203.74,
                1656.34
              ]
            }
          ]
        }
      },
      "deductible": 2500,
      "outOfPocketMax": 10200,
      "states": [
        "ALL"
      ],
      "keyBenefits": [
        "Cigna PPO network with out-of-network coverage — no referral needed",
        "$2,500 individual / $5,000 family deductible; 80/20 coinsurance in-network",
        "$50 primary care / $75 specialist / $90 urgent care copay",
        "$10,200 individual / $20,400 family out-of-pocket max (in-network)",
        "$0 preventive care and $0 telemedicine (Our Live Doc)",
        "Generic Rx $0 copay; brand-name not covered (patient assistance program available)",
        "Elective surgeries/procedures not covered the first 90 days"
      ],
      "brochureUrl": null,
      "sbcUrl": "docs/sbc/ameribenefit-copay-2500-sbc-2027.pdf",
      "extraDocs": [
        {
          "label": "Association Plan Comparison (Basic / Plus / Preferred)",
          "url": "docs/brochures/ameribenefit-association-plans.pdf"
        }
      ],
      "requiresAssociation": true,
      "description": "AmeriBenefit Copay $2,500 on the Cigna PPO network. Medically underwritten, but you can't be declined — your rate is set by your health tier (Tier 1 very healthy, Tier 2 somewhat healthy, Tier 3 higher health needs). Rate shown is the starting price (Tier 1, age 18-29, Employee only). Requires an AmeriBenefit Association Plan membership ($19.99–$49.99/mo, not included in the rate)."
    },
    {
      "id": "ameribenefit-copay-1750",
    "spdUrl": "docs/plan-documents/ameribenefit-copay-spd-2027.pdf",
      "program": "ameribenefit",
      "category": "major-medical",
      "subType": "Copay PPO",
      "carrier": "AmeriBenefit Plan",
      "planName": "Copay $1,750",
      "tier": "N/A",
      "network": "Cigna PPO",
      "monthlyPriceIndividual": 379.42,
      "monthlyPriceFamily": null,
      "priceUnitLabel": "starting /mo",
      "healthTierRates": {
        "Tier 1": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                379.42,
                722.42,
                712.62,
                1016.42
              ]
            },
            {
              "label": "30-44",
              "prices": [
                408.82,
                761.62,
                751.82,
                1045.82
              ]
            },
            {
              "label": "45-54",
              "prices": [
                428.42,
                820.42,
                810.62,
                1114.42
              ]
            },
            {
              "label": "55-64",
              "prices": [
                457.82,
                840.02,
                820.42,
                1153.62
              ]
            }
          ]
        },
        "Tier 2": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                482.58,
                897.38,
                885.18,
                1263.38
              ]
            },
            {
              "label": "30-44",
              "prices": [
                506.98,
                946.18,
                933.98,
                1299.98
              ]
            },
            {
              "label": "45-54",
              "prices": [
                531.38,
                1019.38,
                1007.18,
                1385.38
              ]
            },
            {
              "label": "55-64",
              "prices": [
                567.98,
                1043.78,
                1019.38,
                1434.18
              ]
            }
          ]
        }
      },
      "deductible": 1750,
      "outOfPocketMax": 10200,
      "states": [
        "ALL"
      ],
      "keyBenefits": [
        "Cigna PPO network with out-of-network coverage — no referral needed",
        "$1,750 individual / $3,500 family deductible; 80/20 coinsurance in-network",
        "$50 primary care / $75 specialist / $90 urgent care copay",
        "$10,200 individual / $20,400 family out-of-pocket max (in-network)",
        "$0 preventive care and $0 telemedicine (Our Live Doc)",
        "Generic Rx $0 copay; brand-name not covered (patient assistance program available)",
        "Elective surgeries/procedures not covered the first 90 days",
        "Available for Tier 1 and Tier 2 health ratings only"
      ],
      "brochureUrl": null,
      "sbcUrl": "docs/sbc/ameribenefit-copay-1750-sbc-2027.pdf",
      "extraDocs": [
        {
          "label": "Association Plan Comparison (Basic / Plus / Preferred)",
          "url": "docs/brochures/ameribenefit-association-plans.pdf"
        }
      ],
      "requiresAssociation": true,
      "description": "AmeriBenefit Copay $1,750 on the Cigna PPO network. Medically underwritten, but you can't be declined — your rate is set by your health tier (Tier 1 very healthy, Tier 2 somewhat healthy, Tier 3 higher health needs). Rate shown is the starting price (Tier 1, age 18-29, Employee only). Requires an AmeriBenefit Association Plan membership ($19.99–$49.99/mo, not included in the rate)."
    },
    {
      "id": "ameribenefit-copay-4250",
    "spdUrl": "docs/plan-documents/ameribenefit-copay-spd-2027.pdf",
      "program": "ameribenefit",
      "category": "major-medical",
      "subType": "Copay PPO",
      "carrier": "AmeriBenefit Plan",
      "planName": "Copay $4,250",
      "tier": "N/A",
      "network": "Cigna PPO",
      "monthlyPriceIndividual": 363.41,
      "monthlyPriceFamily": null,
      "priceUnitLabel": "starting /mo",
      "healthTierRates": {
        "Tier 1": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                363.41,
                690.11,
                680.21,
                947.51
              ]
            },
            {
              "label": "30-44",
              "prices": [
                383.21,
                719.81,
                709.91,
                987.11
              ]
            },
            {
              "label": "45-54",
              "prices": [
                403.01,
                779.21,
                769.31,
                1076.21
              ]
            },
            {
              "label": "55-64",
              "prices": [
                428.42,
                800.82,
                791.02,
                1096.01
              ]
            }
          ]
        },
        "Tier 2": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                445.98,
                848.58,
                836.38,
                1165.78
              ]
            },
            {
              "label": "30-44",
              "prices": [
                470.38,
                885.18,
                872.98,
                1214.58
              ]
            },
            {
              "label": "45-54",
              "prices": [
                494.78,
                958.38,
                946.18,
                1324.38
              ]
            },
            {
              "label": "55-64",
              "prices": [
                531.38,
                994.98,
                982.78,
                1348.78
              ]
            }
          ]
        },
        "Tier 3": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                517.78,
                986.38,
                972.18,
                1355.58
              ]
            },
            {
              "label": "30-44",
              "prices": [
                546.18,
                1028.98,
                1014.78,
                1412.38
              ]
            },
            {
              "label": "45-54",
              "prices": [
                574.58,
                1114.18,
                1099.98,
                1540.18
              ]
            },
            {
              "label": "55-64",
              "prices": [
                617.18,
                1156.78,
                1142.58,
                1568.58
              ]
            }
          ]
        }
      },
      "deductible": 4250,
      "outOfPocketMax": 10200,
      "states": [
        "ALL"
      ],
      "keyBenefits": [
        "Cigna PPO network with out-of-network coverage — no referral needed",
        "$4,250 individual / $8,500 family deductible; 80/20 coinsurance in-network",
        "$50 primary care / $75 specialist / $90 urgent care copay",
        "$10,200 individual / $20,400 family out-of-pocket max (in-network)",
        "$0 preventive care and $0 telemedicine (Our Live Doc)",
        "Generic Rx $0 copay; brand-name not covered (patient assistance program available)",
        "Elective surgeries/procedures not covered the first 90 days"
      ],
      "brochureUrl": null,
      "sbcUrl": "docs/sbc/ameribenefit-copay-4250-sbc-2027.pdf",
      "extraDocs": [
        {
          "label": "Association Plan Comparison (Basic / Plus / Preferred)",
          "url": "docs/brochures/ameribenefit-association-plans.pdf"
        }
      ],
      "requiresAssociation": true,
      "description": "AmeriBenefit Copay $4,250 on the Cigna PPO network. Medically underwritten, but you can't be declined — your rate is set by your health tier (Tier 1 very healthy, Tier 2 somewhat healthy, Tier 3 higher health needs). Rate shown is the starting price (Tier 1, age 18-29, Employee only). Requires an AmeriBenefit Association Plan membership ($19.99–$49.99/mo, not included in the rate)."
    },
    {
      "id": "ameribenefit-vl-2750",
    "spdUrl": "docs/plan-documents/ameribenefit-vl-spd-2027.pdf",
      "program": "ameribenefit",
      "category": "major-medical",
      "subType": "Visit-Limited",
      "carrier": "AmeriBenefit Plan",
      "planName": "VL $2,750",
      "tier": "N/A",
      "network": "PHCS PPO",
      "monthlyPriceIndividual": 317.0,
      "monthlyPriceFamily": null,
      "priceUnitLabel": "starting /mo",
      "healthTierRates": {
        "Tier 1": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                317.0,
                557.0,
                552.39,
                835.19
              ]
            },
            {
              "label": "30-44",
              "prices": [
                327.0,
                617.0,
                612.99,
                895.79
              ]
            },
            {
              "label": "45-54",
              "prices": [
                367.0,
                698.84,
                683.69,
                966.49
              ]
            },
            {
              "label": "55-64",
              "prices": [
                377.0,
                749.34,
                734.19,
                1014.97
              ]
            }
          ]
        },
        "Tier 2": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                397.34,
                706.04,
                687.14,
                1039.94
              ]
            },
            {
              "label": "30-44",
              "prices": [
                409.94,
                781.64,
                762.74,
                1115.54
              ]
            },
            {
              "label": "45-54",
              "prices": [
                460.34,
                869.84,
                850.94,
                1203.74
              ]
            },
            {
              "label": "55-64",
              "prices": [
                485.54,
                932.84,
                913.94,
                1264.22
              ]
            }
          ]
        },
        "Tier 3": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                480.77,
                855.62,
                832.67,
                1261.07
              ]
            },
            {
              "label": "30-44",
              "prices": [
                496.07,
                947.42,
                924.47,
                1352.87
              ]
            },
            {
              "label": "45-54",
              "prices": [
                572.57,
                1054.52,
                1031.57,
                1459.97
              ]
            },
            {
              "label": "55-64",
              "prices": [
                587.87,
                1131.02,
                1108.07,
                1533.41
              ]
            }
          ]
        }
      },
      "deductible": 2750,
      "outOfPocketMax": 12000,
      "states": [
        "ALL"
      ],
      "keyBenefits": [
        "PHCS PPO network — in-network coverage only",
        "$2,750 individual / $5,500 family deductible",
        "$50 primary care / $75 specialist / $90 urgent care copay — 12 visits per year combined",
        "$12,000 individual / $24,000 family out-of-pocket max (in-network)",
        "$0 preventive care and $0 telemedicine (Our Live Doc)",
        "Generic Rx $0 copay; brand-name not covered (patient assistance program available)",
        "Elective surgeries/procedures not covered the first 90 days"
      ],
      "brochureUrl": null,
      "sbcUrl": "docs/sbc/ameribenefit-vl-2750-sbc-2027.pdf",
      "extraDocs": [
        {
          "label": "Association Plan Comparison (Basic / Plus / Preferred)",
          "url": "docs/brochures/ameribenefit-association-plans.pdf"
        }
      ],
      "requiresAssociation": true,
      "description": "AmeriBenefit VL $2,750 on the PHCS PPO network. Medically underwritten, but you can't be declined — your rate is set by your health tier (Tier 1 very healthy, Tier 2 somewhat healthy, Tier 3 higher health needs). Rate shown is the starting price (Tier 1, age 18-29, Employee only). Requires an AmeriBenefit Association Plan membership ($19.99–$49.99/mo, not included in the rate)."
    },
    {
      "id": "ameribenefit-vl-1250",
    "spdUrl": "docs/plan-documents/ameribenefit-vl-spd-2027.pdf",
      "program": "ameribenefit",
      "category": "major-medical",
      "subType": "Visit-Limited",
      "carrier": "AmeriBenefit Plan",
      "planName": "VL $1,250",
      "tier": "N/A",
      "network": "PHCS PPO",
      "monthlyPriceIndividual": 332.55,
      "monthlyPriceFamily": null,
      "priceUnitLabel": "starting /mo",
      "healthTierRates": {
        "Tier 1": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                332.55,
                604.37,
                594.07,
                872.17
              ]
            },
            {
              "label": "30-44",
              "prices": [
                344.5,
                661.02,
                645.57,
                933.97
              ]
            },
            {
              "label": "45-54",
              "prices": [
                377.77,
                733.12,
                717.67,
                1006.07
              ]
            },
            {
              "label": "55-64",
              "prices": [
                408.67,
                784.62,
                769.17,
                1036.97
              ]
            }
          ]
        },
        "Tier 2": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                409.77,
                767.54,
                749.55,
                1076.95
              ]
            },
            {
              "label": "30-44",
              "prices": [
                417.87,
                831.84,
                801.95,
                1151.95
              ]
            },
            {
              "label": "45-54",
              "prices": [
                472.94,
                908.2,
                889.45,
                1239.45
              ]
            },
            {
              "label": "55-64",
              "prices": [
                518.14,
                970.7,
                951.95,
                1276.77
              ]
            }
          ]
        }
      },
      "deductible": 1250,
      "outOfPocketMax": 12000,
      "states": [
        "ALL"
      ],
      "keyBenefits": [
        "PHCS PPO network — in-network coverage only",
        "$1,250 individual / $2,500 family deductible",
        "$50 primary care / $75 specialist / $90 urgent care copay — 12 visits per year combined",
        "$12,000 individual / $24,000 family out-of-pocket max (in-network)",
        "$0 preventive care and $0 telemedicine (Our Live Doc)",
        "Generic Rx $0 copay; brand-name not covered (patient assistance program available)",
        "Elective surgeries/procedures not covered the first 90 days",
        "Available for Tier 1 and Tier 2 health ratings only"
      ],
      "brochureUrl": null,
      "sbcUrl": "docs/sbc/ameribenefit-vl-1250-sbc-2027.pdf",
      "extraDocs": [
        {
          "label": "Association Plan Comparison (Basic / Plus / Preferred)",
          "url": "docs/brochures/ameribenefit-association-plans.pdf"
        }
      ],
      "requiresAssociation": true,
      "description": "AmeriBenefit VL $1,250 on the PHCS PPO network. Medically underwritten, but you can't be declined — your rate is set by your health tier (Tier 1 very healthy, Tier 2 somewhat healthy, Tier 3 higher health needs). Rate shown is the starting price (Tier 1, age 18-29, Employee only). Requires an AmeriBenefit Association Plan membership ($19.99–$49.99/mo, not included in the rate)."
    },
    {
      "id": "ameribenefit-vl-3900",
    "spdUrl": "docs/plan-documents/ameribenefit-vl-spd-2027.pdf",
      "program": "ameribenefit",
      "category": "major-medical",
      "subType": "Visit-Limited",
      "carrier": "AmeriBenefit Plan",
      "planName": "VL $3,900",
      "tier": "N/A",
      "network": "PHCS PPO",
      "monthlyPriceIndividual": 300.33,
      "monthlyPriceFamily": null,
      "priceUnitLabel": "starting /mo",
      "healthTierRates": {
        "Tier 1": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                300.33,
                536.66,
                521.81,
                799.01
              ]
            },
            {
              "label": "30-44",
              "prices": [
                309.91,
                596.06,
                581.21,
                858.41
              ]
            },
            {
              "label": "45-54",
              "prices": [
                353.51,
                665.36,
                650.51,
                927.71
              ]
            },
            {
              "label": "55-64",
              "prices": [
                373.31,
                714.86,
                700.01,
                957.41
              ]
            }
          ]
        },
        "Tier 2": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                381.75,
                675.5,
                656.75,
                1006.75
              ]
            },
            {
              "label": "30-44",
              "prices": [
                394.25,
                750.5,
                731.75,
                1081.75
              ]
            },
            {
              "label": "45-54",
              "prices": [
                444.25,
                838.0,
                819.25,
                1169.25
              ]
            },
            {
              "label": "55-64",
              "prices": [
                469.25,
                900.5,
                881.75,
                1206.75
              ]
            }
          ]
        },
        "Tier 3": {
          "columns": [
            "Employee",
            "Employee + Spouse",
            "Employee + Child(ren)",
            "Family"
          ],
          "rows": [
            {
              "label": "18-29",
              "prices": [
                465.47,
                825.02,
                802.07,
                1230.47
              ]
            },
            {
              "label": "30-44",
              "prices": [
                480.77,
                916.82,
                893.87,
                1322.27
              ]
            },
            {
              "label": "45-54",
              "prices": [
                541.97,
                1023.92,
                1000.97,
                1429.37
              ]
            },
            {
              "label": "55-64",
              "prices": [
                572.57,
                1100.42,
                1077.47,
                1475.27
              ]
            }
          ]
        }
      },
      "deductible": 3900,
      "outOfPocketMax": 12000,
      "states": [
        "ALL"
      ],
      "keyBenefits": [
        "PHCS PPO network — in-network coverage only",
        "$3,900 individual / $7,800 family deductible",
        "$50 primary care / $75 specialist / $90 urgent care copay — 12 visits per year combined",
        "$12,000 individual / $24,000 family out-of-pocket max (in-network)",
        "$0 preventive care and $0 telemedicine (Our Live Doc)",
        "Generic Rx $0 copay; brand-name not covered (patient assistance program available)",
        "Elective surgeries/procedures not covered the first 90 days"
      ],
      "brochureUrl": null,
      "sbcUrl": "docs/sbc/ameribenefit-vl-3900-sbc-2027.pdf",
      "extraDocs": [
        {
          "label": "Association Plan Comparison (Basic / Plus / Preferred)",
          "url": "docs/brochures/ameribenefit-association-plans.pdf"
        }
      ],
      "requiresAssociation": true,
      "description": "AmeriBenefit VL $3,900 on the PHCS PPO network. Medically underwritten, but you can't be declined — your rate is set by your health tier (Tier 1 very healthy, Tier 2 somewhat healthy, Tier 3 higher health needs). Rate shown is the starting price (Tier 1, age 18-29, Employee only). Requires an AmeriBenefit Association Plan membership ($19.99–$49.99/mo, not included in the rate)."
    }
  ]
};
