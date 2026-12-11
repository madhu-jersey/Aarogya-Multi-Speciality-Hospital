// One page per department at /services/<slug>. Content only restates what the hospital offers
// (its service list, its doctors and their timings); departments without a named doctor ask
// patients to call and confirm specialist timings.

export type DepartmentText = {
  name: string;
  h1: string;
  lead: string;
  offers: string[];
  note?: string;
};

export type Department = {
  slug: string;
  // schema.org MedicalSpecialty value.
  specialty: string;
  // Initials of the department's doctor in DOCTORS, when the site names one.
  doctor?: string;
  // Search title (about 60 characters) and description (about 155).
  title: string;
  description: string;
  keywords: string[];
  en: DepartmentText;
  te: DepartmentText;
};

export const DEPARTMENTS: Department[] = [
  {
    slug: 'emergency-care',
    specialty: 'Emergency',
    title: '24x7 Emergency Hospital in Tanuku | Aarogya ICU & Ambulance',
    description: '24x7 emergency care in Sajjapuram, Tanuku: accident, poison and snake bite cases, ICU and HDU, ventilator support, night duty doctor and 24/7 ambulance.',
    keywords: ['emergency hospital Tanuku', '24 hours hospital Tanuku', 'ICU Tanuku', 'snake bite treatment Tanuku', 'accident hospital Tanuku', 'ambulance Tanuku'],
    en: {
      name: '24x7 Emergency & Critical Care',
      h1: '24x7 Emergency Care in Tanuku',
      lead: 'Our emergency department in Sajjapuram is open 24 hours a day, 7 days a week. A duty doctor is available at night, with ICU and HDU beds, ventilator support, and a 24/7 ambulance.',
      offers: ['24x7 emergency services', 'Accident cases', 'Poison cases', 'Snake bite cases', 'ICU and HDU', 'Ventilator facility', '24/7 ambulance', 'Duty doctor available at night'],
    },
    te: {
      name: '24x7 అత్యవసర మరియు క్రిటికల్ కేర్',
      h1: 'తణుకులో 24x7 అత్యవసర వైద్యం',
      lead: 'సజ్జాపురంలోని మా అత్యవసర విభాగం రోజుకు 24 గంటలు, వారంలో 7 రోజులు తెరిచి ఉంటుంది. రాత్రి వేళల్లో డ్యూటీ డాక్టర్, ఐసీయూ మరియు హెచ్‌డీయూ బెడ్లు, వెంటిలేటర్ సౌకర్యం, 24/7 అంబులెన్స్ అందుబాటులో ఉన్నాయి.',
      offers: ['24x7 అత్యవసర సేవలు', 'ప్రమాద కేసులు', 'విషం కేసులు', 'పాము కాటు కేసులు', 'ఐసీయూ మరియు హెచ్‌డీయూ', 'వెంటిలేటర్ సౌకర్యం', '24/7 అంబులెన్స్', 'రాత్రి వేళల్లో డ్యూటీ డాక్టర్'],
    },
  },
  {
    slug: 'general-medicine',
    specialty: 'PrimaryCare',
    doctor: 'BK',
    title: 'General Physician in Tanuku | Aarogya Multi Speciality Hospital',
    description: 'See Dr. Bollineni Krishna, M.D. (General Physician), in Sajjapuram, Tanuku, daily 9 AM–2 PM and 6–9 PM. Lab tests, 2D Echo and admission on site.',
    keywords: ['general physician Tanuku', 'general medicine Tanuku', 'MD physician Tanuku', 'fever doctor Tanuku'],
    en: {
      name: 'General Medicine',
      h1: 'General Physician in Tanuku',
      lead: 'Dr. Bollineni Krishna, M.D. (General Physician), sees adults for everyday and long-term medical problems, from fevers and infections to conditions that need regular follow-up. Laboratory tests, 2D Echo, and admission are available in the same building.',
      offers: ['Consultation with a general physician', 'Fever and infection care', 'Follow-up for long-term conditions', 'Laboratory tests and 2D Echo on site', 'Admission and ICU care when needed'],
    },
    te: {
      name: 'జనరల్ మెడిసిన్',
      h1: 'తణుకులో జనరల్ ఫిజీషియన్',
      lead: 'డా. బొల్లినేని కృష్ణ, ఎం.డి. (జనరల్ ఫిజీషియన్), జ్వరం, ఇన్‌ఫెక్షన్ల నుండి క్రమం తప్పకుండా పర్యవేక్షణ అవసరమైన దీర్ఘకాలిక సమస్యల వరకు పెద్దలకు వైద్యం అందిస్తారు. ల్యాబ్ పరీక్షలు, 2D ఎకో, అడ్మిషన్ అదే భవనంలో అందుబాటులో ఉన్నాయి.',
      offers: ['జనరల్ ఫిజీషియన్ సంప్రదింపు', 'జ్వరం మరియు ఇన్‌ఫెక్షన్ వైద్యం', 'దీర్ఘకాలిక సమస్యల పర్యవేక్షణ', 'ల్యాబ్ పరీక్షలు మరియు 2D ఎకో', 'అవసరమైతే అడ్మిషన్ మరియు ఐసీయూ వైద్యం'],
    },
  },
  {
    slug: 'pulmonology',
    specialty: 'Pulmonary',
    doctor: 'RK',
    title: 'Pulmonologist in Tanuku | Lung & Chest Specialist | Aarogya',
    description: 'Dr. R.K. Naidu Puppala, M.D. Pulmonology, treats lung and breathing problems in Sajjapuram, Tanuku. OP daily 9 AM–2 PM and 6–9 PM. Ventilator and ICU on site.',
    keywords: ['pulmonologist in Tanuku', 'chest specialist Tanuku', 'lung doctor Tanuku', 'asthma doctor Tanuku', 'breathing problem doctor Tanuku'],
    en: {
      name: 'Pulmonology',
      h1: 'Pulmonologist in Tanuku',
      lead: 'Dr. R.K. Naidu Puppala, M.D. Pulmonology, treats lung and respiratory diseases, such as breathing difficulty, a cough that will not settle, asthma, and chest infections. Ventilator support and an ICU are available in the hospital.',
      offers: ['Lung and respiratory disease treatment', 'Breathing difficulty and long-standing cough', 'Asthma and chest infections', 'Ventilator support in the ICU', 'Laboratory tests on site'],
    },
    te: {
      name: 'పల్మనాలజీ',
      h1: 'తణుకులో పల్మనాలజిస్ట్ (ఊపిరితిత్తుల నిపుణులు)',
      lead: 'డా. ఆర్.కె. నాయుడు పుప్పాల, ఎం.డి. పల్మనాలజీ, శ్వాస తీసుకోవడంలో ఇబ్బంది, తగ్గని దగ్గు, ఆస్తమా, ఛాతీ ఇన్‌ఫెక్షన్లు వంటి ఊపిరితిత్తులు మరియు శ్వాసకోశ వ్యాధులకు చికిత్స అందిస్తారు. హాస్పిటల్‌లో వెంటిలేటర్ సౌకర్యం మరియు ఐసీయూ ఉన్నాయి.',
      offers: ['ఊపిరితిత్తులు మరియు శ్వాసకోశ వ్యాధుల చికిత్స', 'శ్వాస ఇబ్బంది మరియు దీర్ఘకాలిక దగ్గు', 'ఆస్తమా మరియు ఛాతీ ఇన్‌ఫెక్షన్లు', 'ఐసీయూలో వెంటిలేటర్ సౌకర్యం', 'ల్యాబ్ పరీక్షలు'],
    },
  },
  {
    slug: 'general-laparoscopic-surgery',
    specialty: 'Surgical',
    doctor: 'SV',
    title: 'Laparoscopic Surgeon in Tanuku | General Surgery | Aarogya',
    description: 'General and laparoscopic (keyhole) surgery by Dr. S. Visweswara Reddy, D.N.B., F.M.A.S., in Sajjapuram, Tanuku. Advanced operation theatres, ICU and HDU.',
    keywords: ['laparoscopic surgeon Tanuku', 'general surgeon Tanuku', 'keyhole surgery Tanuku', 'surgery hospital Tanuku'],
    en: {
      name: 'General & Laparoscopic Surgery',
      h1: 'General & Laparoscopic Surgery in Tanuku',
      lead: 'Dr. S. Visweswara Reddy, D.N.B., F.M.A.S., is a general and laparoscopic surgeon. Laparoscopic (keyhole) surgery works through small cuts, which usually means less pain and a quicker return home. Operations take place in our advanced operation theatres, with ICU and HDU care afterwards.',
      offers: ['General surgery', 'Laparoscopic (keyhole) surgery', 'Advanced operation theatres', 'ICU and HDU after surgery', 'Care and follow-up after your operation'],
    },
    te: {
      name: 'జనరల్ మరియు లాప్రోస్కోపిక్ సర్జరీ',
      h1: 'తణుకులో జనరల్ మరియు లాప్రోస్కోపిక్ సర్జరీ',
      lead: 'డా. ఎస్. విశ్వేశ్వర రెడ్డి, డి.ఎన్.బి., ఎఫ్.ఎం.ఎ.ఎస్., జనరల్ మరియు లాప్రోస్కోపిక్ సర్జన్. లాప్రోస్కోపిక్ (కీహోల్) సర్జరీ చిన్న కోతల ద్వారా జరుగుతుంది, అందువల్ల సాధారణంగా నొప్పి తక్కువ, త్వరగా ఇంటికి వెళ్ళవచ్చు. ఆపరేషన్లు మా అధునాతన ఆపరేషన్ థియేటర్లలో జరుగుతాయి, తర్వాత ఐసీయూ మరియు హెచ్‌డీయూ సంరక్షణ ఉంటుంది.',
      offers: ['జనరల్ సర్జరీ', 'లాప్రోస్కోపిక్ (కీహోల్) సర్జరీ', 'అధునాతన ఆపరేషన్ థియేటర్లు', 'సర్జరీ తర్వాత ఐసీయూ మరియు హెచ్‌డీయూ', 'ఆపరేషన్ తర్వాత సంరక్షణ మరియు ఫాలో-అప్'],
    },
  },
  {
    slug: 'urology',
    specialty: 'Urologic',
    doctor: 'VP',
    title: 'Urologist in Tanuku | Kidney Stone & Prostate Care | Aarogya',
    description: 'Dr. V.D. Prasad Muthyala, M.S., M.Ch. (Urology), treats urinary tract diseases in Sajjapuram, Tanuku. Urology OPD daily, 5:00 PM to 8:00 PM.',
    keywords: ['urologist in Tanuku', 'kidney stone doctor Tanuku', 'prostate doctor Tanuku', 'urology hospital Tanuku'],
    en: {
      name: 'Urology',
      h1: 'Urologist in Tanuku',
      lead: 'Dr. V.D. Prasad Muthyala, M.S., M.Ch. (Urology), treats diseases of the urinary tract, such as kidney and bladder stones, urinary infections, and prostate problems. The urology OPD runs every day from 5:00 PM to 8:00 PM.',
      offers: ['Urinary tract disease treatment', 'Kidney and bladder stones', 'Urinary infections', 'Prostate problems', 'Urology OPD daily, 5:00 PM to 8:00 PM'],
    },
    te: {
      name: 'యూరాలజీ',
      h1: 'తణుకులో యూరాలజిస్ట్',
      lead: 'డా. వి.డి. ప్రసాద్ ముత్యాల, ఎం.ఎస్., ఎం.సిహెచ్. (యూరాలజీ), కిడ్నీ మరియు మూత్రాశయ రాళ్లు, మూత్ర ఇన్‌ఫెక్షన్లు, ప్రోస్టేట్ సమస్యలు వంటి మూత్ర నాళ వ్యాధులకు చికిత్స అందిస్తారు. యూరాలజీ ఓపీ ప్రతిరోజు సాయంత్రం 5:00 నుండి రాత్రి 8:00 వరకు ఉంటుంది.',
      offers: ['మూత్ర నాళ వ్యాధుల చికిత్స', 'కిడ్నీ మరియు మూత్రాశయ రాళ్లు', 'మూత్ర ఇన్‌ఫెక్షన్లు', 'ప్రోస్టేట్ సమస్యలు', 'యూరాలజీ ఓపీ ప్రతిరోజు సాయంత్రం 5:00 – రాత్రి 8:00'],
    },
  },
  {
    slug: 'obstetrics-gynaecology',
    specialty: 'Gynecologic',
    title: 'Gynaecologist & Maternity Hospital in Tanuku | Aarogya',
    description: 'Pregnancy check-ups, ultrasound, normal delivery, caesarean section, infertility treatment and gynaecological surgery in Sajjapuram, Tanuku.',
    keywords: ['gynaecologist in Tanuku', 'maternity hospital Tanuku', 'normal delivery Tanuku', 'infertility treatment Tanuku', 'pregnancy scan Tanuku'],
    en: {
      name: "Women's & Pregnancy Care",
      h1: 'Gynaecology, Pregnancy & Delivery Care in Tanuku',
      lead: 'From pregnancy check-ups and ultrasound scans to normal delivery, caesarean section, and infertility treatment, our women\'s care covers each stage. Electronic foetal monitoring and operation theatres are in the same building.',
      offers: ['Obstetrics and gynaecology', 'Pregnancy check-ups (antenatal care)', 'Ultrasound scan', 'Electronic foetal monitoring', 'Normal delivery', 'Caesarean section', 'Care after delivery (postnatal care)', 'Infertility treatment', 'Laparoscopic and other gynaecological surgery'],
      note: 'Call the hospital to confirm the gynaecologist\'s OP timings before you visit.',
    },
    te: {
      name: 'మహిళల మరియు గర్భిణీల వైద్యం',
      h1: 'తణుకులో గైనకాలజీ, గర్భిణీ మరియు ప్రసవ సంరక్షణ',
      lead: 'గర్భిణీ పరీక్షలు, అల్ట్రాసౌండ్ స్కాన్ల నుండి సాధారణ కాన్పు, సిజేరియన్, సంతాన లేమి చికిత్స వరకు, మా మహిళల వైద్యం ప్రతి దశలో తోడుంటుంది. ఎలక్ట్రానిక్ ఫీటల్ మానిటరింగ్ మరియు ఆపరేషన్ థియేటర్లు అదే భవనంలో ఉన్నాయి.',
      offers: ['ప్రసూతి మరియు గైనకాలజీ', 'గర్భిణీ పరీక్షలు (యాంటినేటల్ కేర్)', 'అల్ట్రాసౌండ్ స్కాన్', 'గర్భస్థ శిశువు ఎలక్ట్రానిక్ మానిటరింగ్', 'సాధారణ కాన్పు (నార్మల్ డెలివరీ)', 'సిజేరియన్ ఆపరేషన్', 'కాన్పు తర్వాత సంరక్షణ', 'సంతాన లేమి చికిత్స (ఇన్‌ఫెర్టిలిటీ)', 'లాప్రోస్కోపిక్ మరియు ఇతర గైనకాలజీ శస్త్రచికిత్సలు'],
      note: 'రాకముందు గైనకాలజిస్ట్ ఓపీ సమయాల కోసం హాస్పిటల్‌కు కాల్ చేయండి.',
    },
  },
  {
    slug: 'neurosurgery',
    specialty: 'Neurologic',
    title: 'Neurosurgery in Tanuku | Brain & Spine | Aarogya Hospital',
    description: 'Neurosurgical care in Sajjapuram, Tanuku, supported by advanced operation theatres, ICU, HDU and a 24x7 emergency team. Call to confirm specialist timings.',
    keywords: ['neurosurgeon Tanuku', 'neurosurgery Tanuku', 'brain and spine surgery Tanuku', 'head injury hospital Tanuku'],
    en: {
      name: 'Neurosurgery',
      h1: 'Neurosurgery in Tanuku',
      lead: 'Surgical care for conditions of the brain, spine, and nerves, supported by our advanced operation theatres, ICU, HDU, and 24x7 emergency team.',
      offers: ['Neurosurgery', 'Advanced operation theatres', 'ICU and HDU', '24x7 emergency team for injuries'],
      note: 'Call the hospital to confirm the neurosurgeon\'s timings before you visit.',
    },
    te: {
      name: 'న్యూరోసర్జరీ',
      h1: 'తణుకులో న్యూరోసర్జరీ',
      lead: 'మెదడు, వెన్నెముక, నరాల సమస్యలకు శస్త్రచికిత్స, మా అధునాతన ఆపరేషన్ థియేటర్లు, ఐసీయూ, హెచ్‌డీయూ, 24x7 అత్యవసర బృందం తోడ్పాటుతో.',
      offers: ['న్యూరోసర్జరీ', 'అధునాతన ఆపరేషన్ థియేటర్లు', 'ఐసీయూ మరియు హెచ్‌డీయూ', 'గాయాలకు 24x7 అత్యవసర బృందం'],
      note: 'రాకముందు న్యూరోసర్జన్ సమయాల కోసం హాస్పిటల్‌కు కాల్ చేయండి.',
    },
  },
  {
    slug: 'oncology',
    specialty: 'Oncologic',
    title: 'Oncology (Cancer Care) in Tanuku | Aarogya Hospital',
    description: 'Cancer care consultation in Sajjapuram, Tanuku, with laboratory, pharmacy and multi speciality support under one roof. Call to confirm specialist timings.',
    keywords: ['oncology Tanuku', 'cancer care Tanuku', 'cancer doctor Tanuku', 'oncologist Tanuku'],
    en: {
      name: 'Oncology',
      h1: 'Oncology (Cancer Care) in Tanuku',
      lead: 'Cancer care at Aarogya, with consultation and support from our multi speciality team, laboratory, and pharmacy under one roof.',
      offers: ['Oncology consultation', 'Laboratory tests on site', 'Pharmacy on site', 'Support from our other specialists'],
      note: 'Call the hospital to confirm the oncology specialist\'s timings before you visit.',
    },
    te: {
      name: 'ఆంకాలజీ',
      h1: 'తణుకులో ఆంకాలజీ (క్యాన్సర్ వైద్యం)',
      lead: 'ఆరోగ్యలో క్యాన్సర్ వైద్యం, మా మల్టీ స్పెషాలిటీ బృందం, ల్యాబొరేటరీ, ఫార్మసీ తోడ్పాటుతో అన్నీ ఒకే చోట.',
      offers: ['ఆంకాలజీ సంప్రదింపు', 'ల్యాబ్ పరీక్షలు', 'ఫార్మసీ', 'మా ఇతర నిపుణుల తోడ్పాటు'],
      note: 'రాకముందు ఆంకాలజీ నిపుణుల సమయాల కోసం హాస్పిటల్‌కు కాల్ చేయండి.',
    },
  },
  {
    slug: 'rheumatology',
    specialty: 'Rheumatologic',
    title: 'Rheumatology in Tanuku | Joint & Arthritis Care | Aarogya',
    description: 'Visiting rheumatology care for joint pain and arthritis in Sajjapuram, Tanuku, with laboratory tests on site. Call to confirm visiting days and timings.',
    keywords: ['rheumatologist Tanuku', 'arthritis doctor Tanuku', 'joint pain doctor Tanuku', 'rheumatology Tanuku'],
    en: {
      name: 'Rheumatology',
      h1: 'Rheumatology in Tanuku',
      lead: 'Visiting rheumatology care for joint pain, arthritis, and other rheumatic conditions, with laboratory tests in the same building.',
      offers: ['Visiting rheumatology consultation', 'Joint pain and arthritis care', 'Laboratory tests on site'],
      note: 'Rheumatology is a visiting service. Call the hospital to confirm the visiting days and timings.',
    },
    te: {
      name: 'రుమటాలజీ',
      h1: 'తణుకులో రుమటాలజీ',
      lead: 'కీళ్ల నొప్పులు, ఆర్థరైటిస్, ఇతర రుమాటిక్ సమస్యలకు విజిటింగ్ రుమటాలజీ వైద్యం, అదే భవనంలో ల్యాబ్ పరీక్షలతో.',
      offers: ['విజిటింగ్ రుమటాలజీ సంప్రదింపు', 'కీళ్ల నొప్పులు మరియు ఆర్థరైటిస్ వైద్యం', 'ల్యాబ్ పరీక్షలు'],
      note: 'రుమటాలజీ విజిటింగ్ సేవ. విజిటింగ్ రోజులు మరియు సమయాల కోసం హాస్పిటల్‌కు కాల్ చేయండి.',
    },
  },
];

export function findDepartment(slug: string) {
  return DEPARTMENTS.find((department) => department.slug === slug);
}
