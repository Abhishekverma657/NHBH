// Centralized hospital content — Chairman section uses real NIMS Leadership data;
// Specialities, Doctors, Facilities & Testimonials use structured dummy data for NHBH.

export const chairmanData = {
  name: 'Prof. (Dr.) Balvir S. Tomar',
  role: 'Founder & Hon’ble Chancellor',
  organization: 'NIMS University Rajasthan, Jaipur & NIMS Heart & Brain Hospital (NHBH)',
  image: '/images/chairman.webp',
  quote:
    'Healthcare is not a privilege — it is a sacred duty. Every heart saved and every mind healed strengthens the foundation of a healthier India.',
  headline: 'The Leading Voice in Unlocking Potential & Changing Lives',
  bioParagraphs: [
    'A rare precedent of exceptional talent, hard work and acute insight with an immense zeal to serve society, Dr. Tomar was born to a noble family of educationists and doctors in Varanasi. A bright student all through his academic career, he followed the wishes of his parents and decided to become a doctor early on for which he took admission in the Gajra Raja Medical College in Gwalior. A true achiever he passed his MBBS with a Gold Medal and claimed the top spot in his University.',
    'With a steadfast vision to elevate healthcare to global standards in India, he established NIMS Hospital and University — combining world-class quaternary clinical infrastructure, affordable community healthcare, and groundbreaking pedagogical research.',
    'Under his visionary leadership, NIMS Heart & Brain Hospital (NHBH) brings specialized cardiac and neurological interventions within reach of every family across Rajasthan and Northern India.',
  ],
  credentials: [
    { label: 'Academic Distinction', value: 'MBBS Gold Medalist, University Topper (G.R. Medical College, Gwalior)' },
    { label: 'Leadership', value: 'Founder & Hon’ble Chancellor, NIMS University Rajasthan, Jaipur' },
    { label: 'Global Recognition', value: 'International President, World Health Summit – 2025' },
    { label: 'Mission', value: 'Accessible Quaternary Cardiac & Neuro Care for All' },
  ],
  academicAffiliations: [
    'M.B.B.S., M.D., M.C.H. (USA) — M.I.A.P., M.A.H.T. (ENGLAND)',
    'F.I.A.P., F.A.A.P. (USA) – F.I.C.A. (USA) — F.A.C.U. (LONDON)',
    'Pediatric Hepatology — Kings College Hospital, London (UK)',
    'Pediatric Gastroenterology — Harvard University (USA)',
    'W.H.O. Fellow — Child Health in USA',
    'Commonwealth Medical Fellow — London, United Kingdom',
  ],
  globalLeadershipRoles: [
    'International President, World Health Summit – 2025',
    'Board of Trustees – Virchow Foundation',
    'Vice President – Strategic Council of GUNI',
    'Goodwill Ambassador – AUAP',
  ],
  academicClinicalRoles: [
    'President – Int. Soc. Pediatric Gastroenterology & Transplant',
    'Chairman Panel on Healthcare – CII Rajasthan',
    'Director: Institute of Nutrition & Public Health',
    'Director: Stem Cell & Regenerative Medicine',
  ],
};

export const specialitiesData = [
  {
    "id": "anaesthesiology",
    "name": "Anaesthesiology & Critical Care",
    "category": "Emergency & ICU",
    "badge": "24×7 ICU & Pain Management",
    "tag": "Clinical",
    "image": "https://dbsthospital.com/images/anesthesia.jpg",
    "shortDesc": "Round-the-clock intensive care, perioperative anaesthesia, acute & chronic pain management, and Level-1 trauma critical care resuscitation.",
    "overview": "Round-the-clock intensive care, perioperative anaesthesia, acute & chronic pain management, and Level-1 trauma critical care resuscitation.",
    "procedures": [
      "Comprehensive Anaesthesiology & Critical Care Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "24×7 ICU & Pain Management",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "cardiology",
    "name": "Cardiology",
    "category": "Heart Centre",
    "badge": "24×7 Cath Lab & Heart Care",
    "tag": "Clinical",
    "image": "https://dbsthospital.com/images/cardiology.jpg",
    "shortDesc": "Round-the-clock primary angioplasty (PTCA), cardiac catheterization, coronary angiography, pacemaker implantation, and cardiac intensive care.",
    "overview": "Round-the-clock primary angioplasty (PTCA), cardiac catheterization, coronary angiography, pacemaker implantation, and cardiac intensive care.",
    "procedures": [
      "Comprehensive Cardiology Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "24×7 Cath Lab & Heart Care",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "clinical-hematology",
    "name": "Clinical Hematology",
    "category": "Super Specialities",
    "badge": "Blood Disorders & Hemato-Oncology",
    "tag": "Clinical",
    "image": "https://dbsthospital.com/images/bst-blood-bank.jpg",
    "shortDesc": "Comprehensive diagnosis and medical management of anemias, bleeding disorders, hemophilia, ITP, clotting diseases, and blood cancers.",
    "overview": "Comprehensive diagnosis and medical management of anemias, bleeding disorders, hemophilia, ITP, clotting diseases, and blood cancers.",
    "procedures": [
      "Comprehensive Clinical Hematology Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Blood Disorders & Hemato-Oncology",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "clinical-psychology",
    "name": "Clinical Psychology",
    "category": "Brain Centre",
    "badge": "Psychotherapy & Counseling",
    "tag": "Support",
    "image": "https://dbsthospital.com/images/bst-doctor-consultation.jpg",
    "shortDesc": "Cognitive behavioral therapy (CBT), child psychological counseling, IQ and personality testing, stress management, and emotional therapy.",
    "overview": "Cognitive behavioral therapy (CBT), child psychological counseling, IQ and personality testing, stress management, and emotional therapy.",
    "procedures": [
      "Comprehensive Clinical Psychology Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Psychotherapy & Counseling",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "emergency-medicine",
    "name": "Emergency Medicine",
    "category": "Emergency & ICU",
    "badge": "24/7 Level-1 Emergency & Trauma",
    "tag": "Clinical",
    "image": "https://dbsthospital.com/images/bst-hospital-exterior.jpg",
    "shortDesc": "24/7 immediate trauma resuscitation, stroke protocol, acute myocardial infarction pathway, dedicated emergency triage, and mobile ALS ambulance dispatch.",
    "overview": "24/7 immediate trauma resuscitation, stroke protocol, acute myocardial infarction pathway, dedicated emergency triage, and mobile ALS ambulance dispatch.",
    "procedures": [
      "Comprehensive Emergency Medicine Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "24/7 Level-1 Emergency & Trauma",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "endocrinology",
    "name": "Endocrinology & Diabetology",
    "category": "Super Specialities",
    "badge": "Hormonal & Thyroid Care",
    "tag": "Clinical",
    "image": "https://dbsthospital.com/images/bst-doctor-consultation.jpg",
    "shortDesc": "Expert care for type 1 and type 2 diabetes mellitus, thyroid disorders, osteoporosis, pituitary-adrenal gland disorders, and metabolic health.",
    "overview": "Expert care for type 1 and type 2 diabetes mellitus, thyroid disorders, osteoporosis, pituitary-adrenal gland disorders, and metabolic health.",
    "procedures": [
      "Comprehensive Endocrinology & Diabetology Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Hormonal & Thyroid Care",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "gastroenterology",
    "name": "Gastroenterology",
    "category": "Super Specialities",
    "badge": "Endoscopy & Liver Clinic",
    "tag": "Clinical",
    "image": "https://dbsthospital.com/images/general_surgery.jpg",
    "shortDesc": "Diagnostic and therapeutic upper GI endoscopy, colonoscopy, ERCP, chronic liver disease management, and viral hepatitis treatment.",
    "overview": "Diagnostic and therapeutic upper GI endoscopy, colonoscopy, ERCP, chronic liver disease management, and viral hepatitis treatment.",
    "procedures": [
      "Comprehensive Gastroenterology Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Endoscopy & Liver Clinic",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "general-surgery",
    "name": "General & Laparoscopic Surgery",
    "category": "Super Specialities",
    "badge": "Minimal Access & Laparoscopy",
    "tag": "Surgical",
    "image": "https://dbsthospital.com/images/general_surgery.jpg",
    "shortDesc": "Advanced laparoscopic cholecystectomy, hernia repairs, appendectomy, gastrointestinal surgery, thyroid surgery, and acute surgical emergencies.",
    "overview": "Advanced laparoscopic cholecystectomy, hernia repairs, appendectomy, gastrointestinal surgery, thyroid surgery, and acute surgical emergencies.",
    "procedures": [
      "Comprehensive General & Laparoscopic Surgery Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Minimal Access & Laparoscopy",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "general-medicine",
    "name": "General Medicine",
    "category": "Super Specialities",
    "badge": "General Medicine & OPD",
    "tag": "Clinical",
    "image": "https://dbsthospital.com/images/bst-doctor-consultation.jpg",
    "shortDesc": "Comprehensive adult medicine, management of chronic lifestyle diseases, diabetes mellitus, hypertension, fevers, and multi-system infectious disorders.",
    "overview": "Comprehensive adult medicine, management of chronic lifestyle diseases, diabetes mellitus, hypertension, fevers, and multi-system infectious disorders.",
    "procedures": [
      "Comprehensive General Medicine Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "General Medicine & OPD",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "interventional-radiology",
    "name": "Interventional Radiology",
    "category": "Diagnostics & Intervention",
    "badge": "Image-Guided Interventions",
    "tag": "Diagnostics",
    "image": "https://dbsthospital.com/images/radiodiagnosis.jpg",
    "shortDesc": "Minimally invasive image-guided vascular embolization, catheter drainage, tumor ablation, angiograms, and non-surgical interventions.",
    "overview": "Minimally invasive image-guided vascular embolization, catheter drainage, tumor ablation, angiograms, and non-surgical interventions.",
    "procedures": [
      "Comprehensive Interventional Radiology Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Image-Guided Interventions",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "medical-oncology",
    "name": "Medical Oncology",
    "category": "Super Specialities",
    "badge": "Cancer Care & Chemotherapy",
    "tag": "Clinical",
    "image": "https://dbsthospital.com/images/general_surgery.jpg",
    "shortDesc": "Comprehensive cancer management with advanced systemic chemotherapy, immunotherapy, targeted biological therapy, and day-care infusion suites.",
    "overview": "Comprehensive cancer management with advanced systemic chemotherapy, immunotherapy, targeted biological therapy, and day-care infusion suites.",
    "procedures": [
      "Comprehensive Medical Oncology Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Cancer Care & Chemotherapy",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "nephrology",
    "name": "Nephrology",
    "category": "Super Specialities",
    "badge": "Kidney Care & Hemodialysis",
    "tag": "Clinical",
    "image": "https://dbsthospital.com/images/bst-icu-ward.jpg",
    "shortDesc": "State-of-the-art dialysis center, acute and chronic kidney disease treatment, glomerulonephritis management, and pre-transplant nephrology care.",
    "overview": "State-of-the-art dialysis center, acute and chronic kidney disease treatment, glomerulonephritis management, and pre-transplant nephrology care.",
    "procedures": [
      "Comprehensive Nephrology Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Kidney Care & Hemodialysis",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "neurology",
    "name": "Neurology",
    "category": "Brain Centre",
    "badge": "Comprehensive Stroke & Brain Care",
    "tag": "Clinical",
    "image": "https://dbsthospital.com/images/bst-doctor-consultation.jpg",
    "shortDesc": "Specialized diagnosis and treatment for acute ischemic stroke, epilepsy, Parkinsonism, neuromuscular disorders, migraines, and nerve conduction studies.",
    "overview": "Specialized diagnosis and treatment for acute ischemic stroke, epilepsy, Parkinsonism, neuromuscular disorders, migraines, and nerve conduction studies.",
    "procedures": [
      "Comprehensive Neurology Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Comprehensive Stroke & Brain Care",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "neurosurgery",
    "name": "Neurosurgery",
    "category": "Brain Centre",
    "badge": "Brain & Spine Institute",
    "tag": "Surgical",
    "image": "https://dbsthospital.com/images/orthopedics.jpg",
    "shortDesc": "Micro-neurosurgical procedures for brain tumors, neuro-vascular aneurysms, head trauma resuscitation, and minimally invasive spine surgeries.",
    "overview": "Micro-neurosurgical procedures for brain tumors, neuro-vascular aneurysms, head trauma resuscitation, and minimally invasive spine surgeries.",
    "procedures": [
      "Comprehensive Neurosurgery Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Brain & Spine Institute",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "nuclear-medicine",
    "name": "Nuclear Medicine",
    "category": "Diagnostics & Intervention",
    "badge": "Molecular Imaging & Radionuclide",
    "tag": "Diagnostics",
    "image": "https://dbsthospital.com/images/radiodiagnosis.jpg",
    "shortDesc": "State-of-the-art molecular diagnostic imaging, PET-CT scans, thyroid radionuclide therapy, and gamma camera scans.",
    "overview": "State-of-the-art molecular diagnostic imaging, PET-CT scans, thyroid radionuclide therapy, and gamma camera scans.",
    "procedures": [
      "Comprehensive Nuclear Medicine Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Molecular Imaging & Radionuclide",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "orthopaedics",
    "name": "Orthopaedics & Joint Replacement",
    "category": "Super Specialities",
    "badge": "Joint Replacement & Trauma",
    "tag": "Surgical",
    "image": "https://dbsthospital.com/images/orthopedics.jpg",
    "shortDesc": "Total knee and hip replacement, complex poly-trauma stabilization, arthroscopic knee/shoulder surgeries, sports injury care, and fracture clinic.",
    "overview": "Total knee and hip replacement, complex poly-trauma stabilization, arthroscopic knee/shoulder surgeries, sports injury care, and fracture clinic.",
    "procedures": [
      "Comprehensive Orthopaedics & Joint Replacement Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Joint Replacement & Trauma",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "pathology",
    "name": "Pathology & Laboratory Medicine",
    "category": "Diagnostics & Intervention",
    "badge": "Fully Automated Clinical Lab",
    "tag": "Diagnostics",
    "image": "https://dbsthospital.com/images/pathology.jpg",
    "shortDesc": "24×7 clinical biochemistry, hematology, histopathology, cytopathology, microbiology, serology, and molecular diagnostics with barcoded accuracy.",
    "overview": "24×7 clinical biochemistry, hematology, histopathology, cytopathology, microbiology, serology, and molecular diagnostics with barcoded accuracy.",
    "procedures": [
      "Comprehensive Pathology & Laboratory Medicine Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Fully Automated Clinical Lab",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "physiotherapy",
    "name": "Physiotherapy & Rehabilitation",
    "category": "Super Specialities",
    "badge": "Physical Therapy & Rehab",
    "tag": "Support",
    "image": "https://dbsthospital.com/images/orthopedics.jpg",
    "shortDesc": "Post-operative orthopaedic rehabilitation, stroke neuro-rehabilitation, sports injury recovery, pain management therapy, and posture correction.",
    "overview": "Post-operative orthopaedic rehabilitation, stroke neuro-rehabilitation, sports injury recovery, pain management therapy, and posture correction.",
    "procedures": [
      "Comprehensive Physiotherapy & Rehabilitation Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Physical Therapy & Rehab",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "plastic-surgery",
    "name": "Plastic Surgery",
    "category": "Super Specialities",
    "badge": "Reconstructive & Cosmetic Surgery",
    "tag": "Surgical",
    "image": "https://dbsthospital.com/images/general_surgery.jpg",
    "shortDesc": "Reconstructive surgery for trauma wounds, post-cancer defects, burns management, cleft lip/palate repair, hand surgery, and aesthetic procedures.",
    "overview": "Reconstructive surgery for trauma wounds, post-cancer defects, burns management, cleft lip/palate repair, hand surgery, and aesthetic procedures.",
    "procedures": [
      "Comprehensive Plastic Surgery Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Reconstructive & Cosmetic Surgery",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "psychiatry",
    "name": "Psychiatry & Behavioral Sciences",
    "category": "Brain Centre",
    "badge": "Mental Health & Wellness",
    "tag": "Clinical",
    "image": "https://dbsthospital.com/images/bst-doctor-consultation.jpg",
    "shortDesc": "Confidential care for depression, anxiety disorders, bipolar disorder, schizophrenia, addiction de-addiction therapy, and geriatric psychiatry.",
    "overview": "Confidential care for depression, anxiety disorders, bipolar disorder, schizophrenia, addiction de-addiction therapy, and geriatric psychiatry.",
    "procedures": [
      "Comprehensive Psychiatry & Behavioral Sciences Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Mental Health & Wellness",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "radiology",
    "name": "Radiology & Imaging",
    "category": "Diagnostics & Intervention",
    "badge": "Advanced 24×7 Diagnostic Imaging",
    "tag": "Diagnostics",
    "image": "https://dbsthospital.com/images/radiodiagnosis.jpg",
    "shortDesc": "State-of-the-art multi-slice CT, high-resolution digital X-rays, 3D/4D ultrasound, color Doppler, and computerized radiography.",
    "overview": "State-of-the-art multi-slice CT, high-resolution digital X-rays, 3D/4D ultrasound, color Doppler, and computerized radiography.",
    "procedures": [
      "Comprehensive Radiology & Imaging Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Advanced 24×7 Diagnostic Imaging",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "spine-surgery",
    "name": "Spine Surgery",
    "category": "Brain Centre",
    "badge": "Endoscopic & Minimally Invasive Spine",
    "tag": "Surgical",
    "image": "https://dbsthospital.com/images/orthopedics.jpg",
    "shortDesc": "Discectomy for slip disc, spinal canal decompression, spinal fusion, scoliosis correction, and vertebral trauma fixation.",
    "overview": "Discectomy for slip disc, spinal canal decompression, spinal fusion, scoliosis correction, and vertebral trauma fixation.",
    "procedures": [
      "Comprehensive Spine Surgery Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Endoscopic & Minimally Invasive Spine",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "surgical-oncology",
    "name": "Surgical Oncology",
    "category": "Super Specialities",
    "badge": "Complex Cancer Surgery",
    "tag": "Surgical",
    "image": "https://dbsthospital.com/images/general_surgery.jpg",
    "shortDesc": "Advanced surgical resections for head & neck, breast, gastrointestinal, thoracic, gynaecological, and musculoskeletal malignancies.",
    "overview": "Advanced surgical resections for head & neck, breast, gastrointestinal, thoracic, gynaecological, and musculoskeletal malignancies.",
    "procedures": [
      "Comprehensive Surgical Oncology Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Complex Cancer Surgery",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "tb-resp-diseases",
    "name": "TB & Respiratory Diseases",
    "category": "Super Specialities",
    "badge": "Chest & Lung Health",
    "tag": "Clinical",
    "image": "https://dbsthospital.com/images/bst-doctor-consultation.jpg",
    "shortDesc": "Diagnosis and management of asthma, COPD, pneumonia, tuberculosis, interstitial lung diseases, and sleep apnea testing.",
    "overview": "Diagnosis and management of asthma, COPD, pneumonia, tuberculosis, interstitial lung diseases, and sleep apnea testing.",
    "procedures": [
      "Comprehensive TB & Respiratory Diseases Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Chest & Lung Health",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  },
  {
    "id": "urology",
    "name": "Urology",
    "category": "Super Specialities",
    "badge": "Laser Kidney Stone & Prostate",
    "tag": "Surgical",
    "image": "https://dbsthospital.com/images/general_surgery.jpg",
    "shortDesc": "Holmium laser lithotripsy for kidney stones, TURP for prostate enlargement, reconstructive urology, uro-oncology, and male fertility care.",
    "overview": "Holmium laser lithotripsy for kidney stones, TURP for prostate enlargement, reconstructive urology, uro-oncology, and male fertility care.",
    "procedures": [
      "Comprehensive Urology Consultation & Evaluation",
      "Advanced Diagnostic & Evidence-Based Treatment",
      "24×7 Emergency & Inpatient Multidisciplinary Care"
    ],
    "technology": [
      "Laser Kidney Stone & Prostate",
      "NABH Quality Protocols",
      "Digital EMR & Diagnostics"
    ],
    "doctorsCount": 6,
    "bedsCount": 30
  }
];

export const doctorsData = [
  {
    "id": "dr-anil-kumar-choudhary",
    "name": "Dr. Anil Kumar Choudhary",
    "designation": "Associate professor",
    "department": "Cardiology",
    "specialityId": "interventional-cardiology",
    "subSpecialty": "Interventional Cardiology",
    "timing": "",
    "cabinRoom": "4",
    "opdBlock": "UG floor",
    "floorLevel": "",
    "email": "chaudharyanil007.ac@gmail.com",
    "qualification": "MBBS, MD (PGI), DM Cardiology (PGI)",
    "experience": "",
    "shortDesc": "Complex hearts, expert hands. Leading interventional cardiology in Rajasthan.",
    "longBio": "Dr. Choudhary, an interventional cardiologist in Jaipur, handles the toughest coronary cases, including left main and bifurcation stenting. He started Rajasthan's first heart failure and congenital heart disease clinics, and his work also covers pacemakers, ICDs, CRT, and valve, vascular and congenital interventions.",
    "clinicalHighlights": [
      "Complex Angioplasty (Rotational Atherectomy, IVL, Left Main, Bifurcation)",
      "Cardiac Implantable Devices (Pacemaker, ICD, CRT, LBB area pacing)",
      "Heart Failure Management",
      "Adult & Pediatric Congenital Heart Diseases (ASD, VSD, PDA)",
      "Structural Heart Diseases (BAV, BMV, BPV, VSR, RSOV)",
      "Peripheral Angiography & Angioplasty (Carotid, Subclavian, Vertebral, Mesenteric, Renal)",
      "Peripheral Artery Disease Interventions (Aorto-iliac-femoral, Popliteal)",
      "Aortic Aneurysm (TEVAR/EVAR)",
      "Venous Interventions (IVC filter, Thrombectomy)"
    ],
    "expertise": [
      "Interventional Cardiology"
    ],
    "onlineOpdAvailable": true,
    "socialLinks": {
      "linkedin": "dr-anil-choudhary-pgi554",
      "youtube": "",
      "facebook": "https://www.facebook.com/share/1AMCKkfLso/?mibextid=wwXIfr",
      "instagram": "https://www.instagram.com/dranil_choudhary?hvrq=MXVneGRkd3JsdDY2Zg%3D%3D&utm_source=qr"
    },
    "remark": "",
    "image": "https://lms-media-storage-2026.s3.ap-south-1.amazonaws.com/NABH/doctors/dummy-doctor.png",
    "isFeatured": true,
    "isActive": true,
    "order": 1
  },
  {
    "id": "dr-neeraj-rao",
    "name": "Dr. Neeraj Rao",
    "designation": "Consultant Radiologist",
    "department": "Radiodiagnosis",
    "specialityId": "interventional-neurology",
    "subSpecialty": "NeuroRadiology & MSK Imaging",
    "timing": "9am to 4pm",
    "cabinRoom": "Basement",
    "opdBlock": "NA",
    "floorLevel": "Basement",
    "email": "neerajrao10@gmail.com",
    "qualification": "MBBS, DNB Radiodiagnosis, MSK Fellowship",
    "experience": "",
    "shortDesc": "Radiologist with a special interest in Neuroimaging and Musculoskeletal (MSK) Imaging, focusing on advanced diagnostic imaging, accurate interpretation, and comprehensive patient care.",
    "longBio": "Dr. Neeraj Rao is a qualified Radiologist with comprehensive experience in diagnostic radiology and advanced medical imaging. He has expertise in performing and interpreting a wide range of radiological investigations, including CT, MRI, Ultrasonography (USG), Doppler studies, X-ray, and Fluoroscopy.\n\nHis clinical practice encompasses all major imaging modalities, with a focus on accurate diagnosis, detailed image interpretation, and clinical correlation. He has a special interest in Neuroimaging and Musculoskeletal (MSK) Imaging, particularly advanced MRI applications in the evaluation of neurological, spinal, and musculoskeletal disorders.\n\nHis areas of interest include MRI brain and spine, cerebrovascular and neurological imaging, sports-related injuries, joint and ligament pathologies, degenerative musculoskeletal disorders, and soft tissue imaging. He is also interested in the continuous advancement of diagnostic imaging techniques and subspecialty radiology.\n\nWith a commitment to diagnostic accuracy, evidence-based practice, and multidisciplinary collaboration, he strives to provide clinically meaningful radiological reports that assist treating physicians in appropriate decision-making and improve patient care.",
    "clinicalHighlights": [
      "CT Imaging: Comprehensive CT examinations and cross-sectional imaging.",
      "MRI: Brain, spine, musculoskeletal, and advanced MRI applications.",
      "Ultrasonography: General, abdominal, pelvic, small parts, and other diagnostic ultrasound examinations.",
      "Doppler Imaging: Vascular, arterial, venous, and obstetric Doppler studies.",
      "X-ray: General and specialized radiographic examinations.",
      "Fluoroscopy: Fluoroscopy-guided diagnostic procedures.",
      "Neuroimaging: Brain, spine, and neurological disorders.",
      "Musculoskeletal Imaging: Sports injuries, joint disorders, ligament injuries, and bone and soft tissue pathologies."
    ],
    "expertise": [
      "NeuroRadiology",
      "MSK Imaging"
    ],
    "onlineOpdAvailable": true,
    "socialLinks": {
      "linkedin": "NA",
      "youtube": "NA",
      "facebook": "NA",
      "instagram": "NA"
    },
    "remark": "NA",
    "image": "https://lms-media-storage-2026.s3.ap-south-1.amazonaws.com/NABH/doctors/dummy-doctor.png",
    "isFeatured": true,
    "isActive": true,
    "order": 2
  },
  {
    "id": "dr-shiteez-agrawal",
    "name": "Dr. Shiteez Agrawal",
    "designation": "Consultant",
    "department": "Neurosurgery",
    "specialityId": "neurosurgery-spine",
    "subSpecialty": "",
    "timing": "",
    "cabinRoom": "6",
    "opdBlock": "NHBH",
    "floorLevel": "UG",
    "email": "shitijagrawal@gmail.com",
    "qualification": "Mch neurosurgery",
    "experience": "",
    "shortDesc": "",
    "longBio": "MBBS MS MCH neurosurgery",
    "clinicalHighlights": [],
    "expertise": [
      "Neurosurgery"
    ],
    "onlineOpdAvailable": true,
    "socialLinks": {
      "linkedin": "",
      "youtube": "",
      "facebook": "",
      "instagram": ""
    },
    "remark": "",
    "image": "https://lms-media-storage-2026.s3.ap-south-1.amazonaws.com/NABH/doctors/dummy-doctor.png",
    "isFeatured": true,
    "isActive": true,
    "order": 3
  },
  {
    "id": "dr-alok-dutt-sharma",
    "name": "Dr. Alok Dutt Sharma",
    "designation": "Consultant Incharge",
    "department": "Neurointervention",
    "specialityId": "interventional-neurology",
    "subSpecialty": "",
    "timing": "",
    "cabinRoom": "",
    "opdBlock": "",
    "floorLevel": "",
    "email": "alokduttsharmamedico@gmail.com",
    "qualification": "MBBS, MD, DNB, DM Neurointervention",
    "experience": "",
    "shortDesc": "Minimally Invasive Treatment for Brain Stroke, Brain Aneurysm and Carotid Stenting",
    "longBio": "Neurointervention treatment is advanced treatment for brain aneurysm and Brain Stroke patients. Stroke Mechanical Thrombectomy is best done within 6-8 hours of onset of Stroke, the occluded blood vessels are opened with Thrombectomy and blood flow is restored. In brain hemorrhage the brain aneurysm is treated with endovascular method and aneurysm is treated with coils without opening the brain. Similarly , brain AV malformations are treated with embolization.",
    "clinicalHighlights": [
      "Brain Aneurysm Coiling, Flow diverter treatment for brain aneurysm, brain AVM embolization, Carotid Stenting, Stroke Mechanical Thrombectomy, Spinal AVM embolization"
    ],
    "expertise": [
      "Neurointervention"
    ],
    "onlineOpdAvailable": true,
    "socialLinks": {
      "linkedin": "",
      "youtube": "",
      "facebook": "",
      "instagram": ""
    },
    "remark": "",
    "image": "https://lms-media-storage-2026.s3.ap-south-1.amazonaws.com/NABH/doctors/dummy-doctor.png",
    "isFeatured": true,
    "isActive": true,
    "order": 4
  },
  {
    "id": "dr-radha-sharma",
    "name": "Dr. Radha Sharma",
    "designation": "Assistant professor",
    "department": "Anaesthesia",
    "specialityId": "critical-care-emergency",
    "subSpecialty": "Ot & icu",
    "timing": "",
    "cabinRoom": "Icu& ot",
    "opdBlock": "",
    "floorLevel": "Secound floor",
    "email": "radhasharma2307@gmail.com",
    "qualification": "DNB anesthetia",
    "experience": "",
    "shortDesc": "Anaesthesiology | Perioperative Medicine | Critical Care | Regional Anaesthesia | Evidence-Based Clinical Practice| Advanced Airway Management.",
    "longBio": "An Anaesthesiologist with clinical involvement in perioperative medicine, operating theatre management, and intensive care.\n\nMy clinical practice encompasses comprehensive pre-anaesthetic assessment, perioperative optimisation, administration and management of general and regional anaesthesia, advanced airway management, invasive haemodynamic monitoring, and the management of critically ill patients.\n\nWith active involvement in both operating theatre and intensive care services, my professional interests extend to ventilatory management, haemodynamic stabilisation, critical care interventions, perioperative complications, and multidisciplinary management of complex clinical cases.\n\nI consider anaesthesiology a dynamic specialty that integrates applied physiology, clinical pharmacology, advanced technology, and evidence-based decision-making.\n\nCommitted to clinical excellence, patient safety, continuous medical education, and delivering comprehensive, compassionate care across the perioperative and critical care continuum.",
    "clinicalHighlights": [],
    "expertise": [
      "Ot",
      "icu"
    ],
    "onlineOpdAvailable": true,
    "socialLinks": {
      "linkedin": "Doc Radha Sharma",
      "youtube": "",
      "facebook": "",
      "instagram": "Doc.radha"
    },
    "remark": "",
    "image": "https://lms-media-storage-2026.s3.ap-south-1.amazonaws.com/NABH/doctors/dummy-doctor.png",
    "isFeatured": true,
    "isActive": true,
    "order": 5
  },
  {
    "id": "dr-raamkesh-singh-parmar",
    "name": "Dr. Raamkesh Singh Parmar",
    "designation": "Senior Consultant & Head Of Department",
    "department": "Medicine , Diabetes & Metabolism",
    "specialityId": "interventional-radiology",
    "subSpecialty": "Medicine , Diabetes , metabolism & Rheumatology",
    "timing": "",
    "cabinRoom": "OPD - 3",
    "opdBlock": "",
    "floorLevel": "UG Floor",
    "email": "Ramkeshsinghparmar@gmail.com",
    "qualification": "MBBS , MD (MEDICINE) , FICP , FIDM",
    "experience": "",
    "shortDesc": "Senior Expert in Medicine Diabetes infection chest  gastro &",
    "longBio": "Dr Ramkesh Singh Parmaar expert in Medical care Diabetes hypertension thyroid allergy infection  chest and gastro liver. And rheumatology care . Having. More. Then. 20 years of experience alumni of sms medical college jaipur and Aiims Delhi",
    "clinicalHighlights": [],
    "expertise": [
      "Medicine",
      "Diabetes",
      "metabolism",
      "Rheumatology"
    ],
    "onlineOpdAvailable": true,
    "socialLinks": {
      "linkedin": "",
      "youtube": "",
      "facebook": "",
      "instagram": ""
    },
    "remark": "",
    "image": "https://lms-media-storage-2026.s3.ap-south-1.amazonaws.com/NABH/doctors/dummy-doctor.png",
    "isFeatured": true,
    "isActive": true,
    "order": 6
  },
  {
    "id": "dr-polepalle-sai-sravya",
    "name": "Dr. Polepalle Sai Sravya",
    "designation": "Assistant professor",
    "department": "Anaesthesia",
    "specialityId": "critical-care-emergency",
    "subSpecialty": "Critical care",
    "timing": "OT plus ICU",
    "cabinRoom": "",
    "opdBlock": "",
    "floorLevel": "Second floor",
    "email": "saisravya03061996@gmail.com",
    "qualification": "MBBS , MD Anesthesia",
    "experience": "",
    "shortDesc": "",
    "longBio": "Dr Sravya , completed MD Anesthesia with 4 yrs of experience in handling  cases of neurosurgery , ortho , urology , gynecology, general surgery, ENT , regional blocks , difficult airway",
    "clinicalHighlights": [],
    "expertise": [
      "Critical care"
    ],
    "onlineOpdAvailable": true,
    "socialLinks": {
      "linkedin": "",
      "youtube": "",
      "facebook": "",
      "instagram": ""
    },
    "remark": "",
    "image": "https://lms-media-storage-2026.s3.ap-south-1.amazonaws.com/NABH/doctors/dummy-doctor.png",
    "isFeatured": true,
    "isActive": true,
    "order": 7
  }
];

export const facilitiesData = [
  {
    title: 'Bi-Plane Hybrid Cath Lab',
    desc: 'Ultra-low-dose 3D vascular imaging for simultaneous cardiac and neuro-endovascular interventions.',
    tag: 'Cardiac & Neuro',
  },
  {
    title: '3-Tesla Silent MRI & 128-Slice CT',
    desc: 'Rapid stroke perfusion mapping, functional brain imaging, and non-invasive CT coronary angiography.',
    tag: 'Diagnostics',
  },
  {
    title: 'Modular Laminar-Airflow OTs',
    desc: 'HEPA-filtered ultra-sterile operating suites equipped with StealthStation neuronavigation.',
    tag: 'Surgery',
  },
  {
    title: '24×7 Code-Stroke & STEMI ER',
    desc: 'Dedicated emergency triage bypassing queues for chest pain and stroke symptoms.',
    tag: 'Emergency',
  },
];

export const testimonialsData = [
  {
    name: 'Rajendra Prasad Verma',
    location: 'Jaipur, Rajasthan',
    procedure: 'Emergency Primary Angioplasty',
    quote:
      'Brought my father during a severe heart attack at 2 AM. Within 25 minutes he was in the Cath Lab. Today he is completely healthy and walking 3 km daily.',
  },
  {
    name: 'Sunita Devi Choudhary',
    location: 'Sikar, Rajasthan',
    procedure: 'Brain Aneurysm Coiling',
    quote:
      'We were terrified when doctors diagnosed a brain aneurysm. The neuro-intervention team at NHBH treated it without open surgery and she was home in 4 days.',
  },
  {
    name: 'Mahendra Singh Shekhawat',
    location: 'Alwar, Rajasthan',
    procedure: 'Beating-Heart Bypass (CABG)',
    quote:
      'World-class ICU hygiene, transparent billing, and deeply compassionate doctors. NHBH feels like a global hospital right here in Jaipur.',
  },
];

export const newsData = [
    {
      id: '24x7-stemi-stroke-command-launch',
      title: 'NHBH Launches 24×7 STEMI Heart & Acute Stroke Command Centre in Jaipur',
      category: 'Hospital Milestones',
      date: '09 Dec 2026',
      author: 'Dr. Arvind Singh Rathore • Cardiology Desk',
      readTime: '3 min read',
      summary:
        'Equipped with Bi-Plane Digital Cath Labs and 128-Slice CT Perfusion, NHBH now guarantees Door-to-Balloon under 30 minutes for acute heart attacks and rapid thrombectomy for brain stroke.',
      details:
        'NIMS Heart & Brain Hospital (NHBH) has officially commissioned Rajasthan’s dedicated 24×7 STEMI & Code-Stroke Command Centre on NH-11C, Jaipur-Delhi Highway.\n\nThe unit integrates ACLS cardiac ambulances with direct Cath Lab triage, bypassing routine emergency queues so critical heart attack and acute ischemic stroke patients receive life-saving intervention well within the golden hour.\n\nWith round-the-clock interventional cardiologists, stroke neurologists, and dedicated neuro-intensivists on campus, patients from Jaipur, Sikar, Alwar, and across Northern India now have immediate access to quaternary emergency care.',
      image: 'https://dbsthospital.com/images/cardiology.jpg',
      isFeatured: true,
      order: 1,
    },
    {
      id: 'bi-plane-neuro-cath-lab-milestone',
      title: '100+ Successful Brain Aneurysm & Mechanical Thrombectomy Cases Completed',
      category: 'Medical Updates',
      date: '04 Dec 2026',
      author: 'NHBH Neurosciences Wing',
      readTime: '4 min read',
      summary:
        'Our Interventional Neurology & Neurosurgery team celebrates a major clinical milestone in minimally invasive endovascular brain procedures with rapid 3-day discharge outcomes.',
      details:
        'The Brain Centre at NHBH has crossed 100 successful complex neuro-interventions, including mechanical thrombectomies for acute stroke and endovascular coiling for ruptured cerebral aneurysms.\n\nUsing Bi-Plane 3D rotational angiography and 3-Tesla Silent MRI perfusion mapping, our specialists treat delicate brain vascular lesions without open craniotomy, dramatically cutting ICU stay and accelerating neurological recovery.',
      image: 'https://dbsthospital.com/images/radiodiagnosis.jpg',
      isFeatured: false,
      order: 2,
    },
    {
      id: 'free-cardiac-neuro-camp',
      title: 'Mega Cardiac, Neuro & Bone Health Screening Camp at NIMS Campus',
      category: 'Health Camps',
      date: '28 Nov 2026',
      author: 'Community Outreach Cell',
      readTime: '2 min read',
      summary:
        'Over 650 citizens screened with complimentary ECG, Echocardiography, Blood Sugar, and Specialist OPD consultations by senior NHBH faculty.',
      details:
        'Under the visionary leadership of Prof. (Dr.) Balvir S. Tomar, NHBH organized a full-day community health outreach camp offering free cardiac, neurological, orthopaedic, and diabetes screenings for families across Jaipur and nearby districts.\n\nPatients diagnosed with hypertension, arrhythmia, or early cerebrovascular risk factors were enrolled into structured preventive follow-up clinics at NHBH.',
      image: '/images/chairman.webp',
      isFeatured: false,
      order: 3,
    },
    {
      id: 'online-opd-video-consult',
      title: 'All NHBH Super-Specialists Now Offer Online OPD & Video Consultations',
      category: 'Press Release',
      date: '20 Nov 2026',
      author: 'NHBH Director’s Office',
      readTime: '2 min read',
      summary:
        'Patients across Rajasthan and India can now book both in-person OPD slots and video consultations with NHBH Heart, Brain, and Radiodiagnosis consultants.',
      details:
        'As directed by the Director’s Office, all NHBH consultants across Cardiology, Neurology, Neurosurgery, Radiodiagnosis, and General Medicine now offer scheduled video consultations in addition to their regular 9:00 AM – 4:00 PM in-person OPD.\n\nOutstation patients can share MRI, CT, and angiography reports digitally and receive expert second opinions before travelling to Jaipur.',
      image: 'https://dbsthospital.com/images/bst-doctor-consultation.jpg',
      isFeatured: false,
      order: 4,
    },
    {
      id: 'modular-icu-upgradation',
      title: '350+ Bedded Cardiac & Neuro Critical Care Expansion Commissioned',
      category: 'Hospital Milestones',
      date: '12 Nov 2026',
      author: 'Critical Care & Anaesthesia Dept.',
      readTime: '3 min read',
      summary:
        'New HEPA-filtered Modular ICUs with 1:1 critical care nursing, bedside echocardiography, and ECMO life-support now operational.',
      details:
        'NHBH has expanded its Level-1 Cardiac & Neuro Critical Care capacity with multipara central telemetry, CRRT dialysis support, and negative/positive-pressure isolation rooms.\n\nRound-the-clock intensivists monitor every post-operative cardiac, neurosurgical, and poly-trauma patient to ensure global NABH patient-safety benchmarks.',
      image: 'https://dbsthospital.com/images/anesthesia.jpg',
      isFeatured: false,
      order: 5,
    },
    {
      id: 'msk-neuroradiology-clinic',
      title: 'Dedicated NeuroRadiology & Musculoskeletal MRI Clinic Opens at NHBH',
      category: 'Medical Updates',
      date: '05 Nov 2026',
      author: 'Dr. Neeraj Rao • Radiodiagnosis',
      readTime: '3 min read',
      summary:
        'High-resolution 3T MRI, Doppler, and cross-sectional CT imaging for brain, spine, sports injuries, and joint pathologies now available with rapid reporting.',
      details:
        'The Department of Radiodiagnosis at NHBH has launched a specialized Neuroimaging & Musculoskeletal (MSK) Imaging clinic.\n\nFocusing on MRI brain & spine, cerebrovascular imaging, sports-related ligament injuries, and vascular Doppler studies, the clinic delivers rapid, clinically correlated reports to guide precision surgical and medical care.',
      image: '/images/hero-poster.png',
      isFeatured: false,
      order: 6,
    },
  ];

export const galleryData = [
    {
      id: 'nhbh-reception-care',
      title: 'NHBH Reception & 24×7 Patient Support Desk',
      category: 'Campus & OPD',
      caption: 'Seamless registration, billing, and dedicated patient assistance desk at NHBH Jaipur.',
      src: '/images/hero-poster.png',
      type: 'image',
      order: 1,
    },
    {
      id: 'nhbh-campus-walkthrough',
      title: 'Inside NHBH: Cardiac & Neuro ICU Walkthrough',
      category: 'Cath Lab & ICU',
      caption: 'Live look inside our Modular ICUs, Emergency Triage, and Clinical Wing.',
      src: '/videos/hero.mp4',
      type: 'video',
      order: 2,
    },
    {
      id: 'founder-leadership',
      title: 'Prof. (Dr.) Balvir S. Tomar — Founder & Hon’ble Chancellor',
      category: 'Events & Leadership',
      caption: 'Visionary leadership behind NIMS University Rajasthan & NIMS Heart & Brain Hospital.',
      src: '/images/chairman.webp',
      type: 'image',
      order: 3,
    },
    {
      id: 'nhbh-cath-lab-suite',
      title: 'Bi-Plane Digital Cath Lab & Interventional Suite',
      category: 'Cath Lab & ICU',
      caption: '24×7 Primary Angioplasty and Neuro-Intervention suite for STEMI and Acute Stroke.',
      src: 'https://dbsthospital.com/images/cardiology.jpg',
      type: 'image',
      order: 4,
    },
    {
      id: 'nhbh-radiology-mri',
      title: '3-Tesla Silent MRI & 128-Slice CT Imaging',
      category: 'Cath Lab & ICU',
      caption: 'High-precision Neuroimaging, Cardiac CT Angiography, and MSK Diagnostics.',
      src: 'https://dbsthospital.com/images/radiodiagnosis.jpg',
      type: 'image',
      order: 5,
    },
    {
      id: 'nhbh-opd-consultation',
      title: 'Super-Speciality OPD & Patient Counselling Suites',
      category: 'Campus & OPD',
      caption: 'Dedicated Heart, Brain, and Multi-Speciality consultation chambers.',
      src: 'https://dbsthospital.com/images/bst-doctor-consultation.jpg',
      type: 'image',
      order: 6,
    },
  ];

  export const aboutHospitalData = {
    bannerImage: '/images/about/nhbh-hospital-about-us.webp',
    vision: {
      title: 'Our Vision',
      subtitle: 'Setting New Benchmarks in Cardiac & Neurological Care',
      description:
        'At NIMS Brain and Heart Hospital, our vision is to set new benchmarks in cardiology and neuro care in Jaipur at par and beyond that available across the globe. We strive to set a new standard through our commitment to clinical excellence, patient-centered service, and state-of-the-art infrastructure. We envision being a leading healthcare destination for patients seeking comprehensive, cutting-edge heart and brain care.',
      image: '/images/about/our-vision-indian-cardiac-care-unit.jpeg',
    },
    resilience: {
      title: 'Stay Resilient & Patient',
      description:
        'NIMS Heart and Brain Hospital, where compassionate care meets advanced treatments for your well-being. Trust in our expertise and commitment to your health.',
      image: '/images/about/stay-resilient-compassionate-care.jpeg',
    },
    history: [
      {
        period: '2000 – 2010',
        title: 'Founding Years',
        description:
          'NHBH was established with the vision of providing specialized heart and brain care. The initial 100-bed facility quickly became known for its compassionate service and expert medical staff.',
      },
      {
        period: '2011 – 2020',
        title: 'Expansion & Growth',
        description:
          'Over the next decade, NHBH expanded into a 250+ bed super-speciality hospital, introducing advanced surgical suites, dedicated Cardiac & Neuro ICUs, and precision robotic surgical programs.',
      },
      {
        period: '2021 – Present',
        title: 'Modern Era & Innovation',
        description:
          'NHBH has embraced cutting-edge technologies, including bi-plane Cath Labs, 3-Tesla Silent MRI, 128-Slice CT, telemedicine services, and continuous clinical research initiatives.',
      },
    ],
    communityImpact: {
      title: 'Making a Difference: Our Community Impact',
      description:
        'We believe in giving back to the community. Through our Health Camps, Educational Workshops, and Volunteer Programs, NHBH actively engages in promoting public health and wellness, ensuring that quality healthcare is accessible to all.',
      image: '/images/about/community-impact.jpg',
      initiatives: [
        'Village Health Camps organized by our specialist doctors',
        'Educational Workshops for Community Heart & Stroke Awareness',
        'Volunteer Programs in Action across Rajasthan',
      ],
    },
    awards: [
      {
        title: 'Top Neurology Specialist Hospital in Rajasthan 2023',
        body: 'HealthCare Leaders Forum',
      },
      {
        title: 'Excellence in Cardiac & Emergency Intervention',
        body: 'Medical Excellence Awards',
      },
      {
        title: 'NABH Accredited Quality & Patient Safety Standards',
        body: 'Healthcare Achievement Awards',
      },
    ],
  };

