// Centralized hospital content — Chairman section uses real NIMS Leadership data;
// Specialities, Doctors, Facilities & Testimonials use structured dummy data for NHBH.

export const chairmanData = {
  name: 'Prof. (Dr.) Balvir S. Tomar',
  role: 'Founder & Hon’ble Chancellor',
  organization: 'NIMS University Rajasthan & NIMS Group of Hospitals, Jaipur',
  image: '/images/chairman.webp',
  quote:
    'Healthcare is not a privilege — it is a sacred duty. Every heart saved and every mind healed strengthens the foundation of a healthier India.',
  headline: 'The Leading Voice in Unlocking Potential, and Changing Lives.',
  bioParagraphs: [
    'A rare precedent of exceptional talent, hard work, and acute insight with an immense zeal to serve society, Prof. (Dr.) Balvir S. Tomar was born to a noble family of educationists and doctors in Varanasi. A bright student all through his academic career, he followed the wishes of his parents and decided to become a doctor early on, taking admission at Gajra Raja Medical College, Gwalior, where he passed his MBBS with a Gold Medal and claimed the top spot in his University.',
    'With a steadfast vision to elevate healthcare to global standards in India, he established NIMS Hospital and University — combining world-class quaternary clinical infrastructure, affordable community healthcare, and groundbreaking medical research.',
    'Under his visionary leadership, NIMS Heart & Brain Hospital (NHBH) brings specialized cardiac and neurological interventions within reach of every family across Rajasthan and Northern India.',
  ],
  credentials: [
    { label: 'Academic Distinction', value: 'MBBS Gold Medalist, University Topper (G.R. Medical College, Gwalior)' },
    { label: 'Leadership', value: 'Founder & Hon’ble Chancellor, NIMS University Rajasthan, Jaipur' },
    { label: 'Global Recognition', value: 'International Medical Education & Healthcare Reform Advocate' },
    { label: 'Mission', value: 'Accessible Quaternary Cardiac & Neuro Care for All' },
  ],
};

export const specialitiesData = [
  {
    id: 'interventional-cardiology',
    name: 'Interventional Cardiology',
    category: 'Heart Centre',
    shortDesc: '24×7 Primary Angioplasty, Complex Bifurcation Stenting, TAVR & Structural Heart Interventions.',
    overview:
      'Our Interventional Cardiology wing is equipped with next-generation Bi-Plane Flat Panel Cath Labs capable of handling complex coronary, structural, and peripheral vascular interventions with ultra-low radiation.',
    procedures: [
      '24×7 Primary PCI (Angioplasty) for Acute Heart Attack',
      'Complex CTO, Bifurcation & Left Main Stenting (IVUS/OCT Guided)',
      'TAVR / TAVI (Transcatheter Aortic Valve Replacement)',
      'Pacemaker, ICD & CRT-D Implantation',
      'Pediatric Device Closures (ASD, VSD, PDA)',
    ],
    technology: ['Bi-Plane Digital Cath Lab', 'Intravascular Ultrasound (IVUS)', 'FFR & OCT Imaging', 'ECMO Support'],
    doctorsCount: 14,
    bedsCount: 85,
  },
  {
    id: 'ctvs-heart-surgery',
    name: 'Cardiothoracic & Vascular Surgery (CTVS)',
    category: 'Heart Centre',
    shortDesc: 'Beating-Heart Bypass (CABG), Minimally Invasive Valve Repair & Aortic Aneurysm Surgery.',
    overview:
      'Our CTVS department delivers high-precision open-heart and minimally invasive cardiac surgeries backed by dedicated modular laminar-airflow cardiac OTs and a 1:1 nurse-to-patient Cardiac ICU.',
    procedures: [
      'Total Arterial Beating-Heart CABG (Bypass Surgery)',
      'Minimally Invasive Cardiac Surgery (MICS)',
      'Mitral & Aortic Valve Replacement / Repair',
      'Congenital Heart Defect Corrections',
      'Thoracic & Aortic Dissection Surgery',
    ],
    technology: ['Modular Laminar Cardiac OTs', 'Heart-Lung Bypass Machines', 'Intra-Aortic Balloon Pump (IABP)', '24×7 Cardiac ICU'],
    doctorsCount: 9,
    bedsCount: 60,
  },
  {
    id: 'interventional-neurology',
    name: 'Interventional Neurology & Stroke',
    category: 'Brain Centre',
    shortDesc: 'Rapid Mechanical Thrombectomy, Brain Aneurysm Coiling & 24×7 Code-Stroke Unit.',
    overview:
      'Every minute counts in a brain stroke. NHBH operates a dedicated 24×7 Code-Stroke protocol with CT Perfusion, IV Thrombolysis, and endovascular clot retrieval to reverse stroke damage.',
    procedures: [
      'Mechanical Thrombectomy for Acute Ischemic Stroke',
      'Endovascular Brain Aneurysm Coiling & Flow Diverters',
      'AVM (Arteriovenous Malformation) Embolization',
      'Carotid Artery Stenting',
      'Refractory Epilepsy & Movement Disorder Clinic',
    ],
    technology: ['3-Tesla Silent MRI', '128-Slice CT Perfusion', 'Bi-Plane Neuro Cath Lab', 'Video EEG Telemetry'],
    doctorsCount: 12,
    bedsCount: 70,
  },
  {
    id: 'neurosurgery-spine',
    name: 'Neurosurgery & Spine Institute',
    category: 'Brain Centre',
    shortDesc: 'Awake Craniotomy, Neuronavigation Brain Tumor Removal & Endoscopic Spine Surgery.',
    overview:
      'Combining sub-millimeter neuronavigation with high-magnification Zeiss surgical microscopes, our neurosurgeons perform ultra-safe brain tumor, skull-base, and minimally invasive spine surgeries.',
    procedures: [
      'Micro-Neurosurgery for Brain & Skull-Base Tumors',
      'Awake Craniotomy with Intraoperative Neuromonitoring',
      'Minimally Invasive Endoscopic Spine & Disc Surgery',
      'Pediatric Neurosurgery & Hydrocephalus Shunts',
      'Head Injury & Neuro-Trauma Decompression',
    ],
    technology: ['StealthStation Neuronavigation', 'Zeiss Pentero Neuro Microscope', 'CUSA Ultrasonic Aspirator', 'Intra-op Neuromonitoring'],
    doctorsCount: 10,
    bedsCount: 65,
  },
  {
    id: 'interventional-radiology',
    name: 'Interventional Radiology',
    category: 'Diagnostics & Intervention',
    shortDesc: 'Pin-hole Image-Guided Vascular, Neuro, Hepatic & Oncology Interventions.',
    overview:
      'Minimally invasive, image-guided procedures performed through tiny pin-hole incisions — reducing hospital stay, pain, and recovery time.',
    procedures: [
      'Uterine Fibroid & Prostate Artery Embolization',
      'TACE & Radiofrequency Ablation for Liver Tumors',
      'DVT Thrombolysis & IVC Filter Placement',
      'Image-Guided Biopsies & Drainage',
    ],
    technology: ['4D Ultrasound Fusion', 'DSA Angiography Suite', '3T MRI & Dual-Source CT'],
    doctorsCount: 6,
    bedsCount: 25,
  },
  {
    id: 'critical-care-emergency',
    name: 'Cardiac & Neuro Critical Care',
    category: 'Emergency & ICU',
    shortDesc: '24×7 Level-1 Cardiac & Neuro ICU, Ventilator Support, CRRT & ACLS Ambulances.',
    overview:
      'Round-the-clock intensivist-led ICUs equipped with continuous invasive hemodynamic monitoring, bedside echocardiography, and rapid response emergency teams.',
    procedures: [
      '24×7 Cardiac Arrest & Arrhythmia Resuscitation',
      'Acute Stroke & Status Epilepticus Stabilization',
      'Continuous Renal Replacement Therapy (CRRT)',
      'ECMO & Advanced Mechanical Ventilation',
    ],
    technology: ['Multipara Central Telemetry', 'Portable Bedside Echo & EEG', 'ACLS Cardiac Ambulances'],
    doctorsCount: 15,
    bedsCount: 75,
  },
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
