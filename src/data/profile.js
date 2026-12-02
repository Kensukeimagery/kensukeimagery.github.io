// =============================================================
//  ข้อมูลหลักของเว็บ — แก้ไขข้อมูลส่วนตัว/ประวัติที่ไฟล์นี้ที่เดียว
//  ทุกข้อความมี 2 ภาษา: { th: '...', en: '...' }
//  วันที่ใช้รูปแบบ ค.ศ. 'YYYY-MM' หรือ 'YYYY-MM-DD' (เว็บแปลงเป็น พ.ศ. ให้เอง)
// =============================================================

export const person = {
  nameTh: 'สุทัศน์ ทองแกมแก้ว',
  nameEn: 'Suthat Thongkamkaew',
  nick: { th: 'เคน', en: 'Ken' },
  birthDate: '2002-02-01', // ใช้คำนวณอายุอัตโนมัติ (ไม่แสดงวันเกิดเต็มบนเว็บ)
  roles: {
    th: ['พิธีกรไลฟ์สด', 'นักแสดงโฆษณา', 'พิธีกรอีเวนต์'],
    en: ['Live Commerce MC', 'Commercial Talent', 'Event Host'],
  },
  intro: {
    th: 'พิธีกรไลฟ์สดและนักแสดงโฆษณา ผู้มีพื้นฐานด้านไอทีและงานขาย ถ่ายทอดจุดเด่นของสินค้าได้อย่างเข้าใจของจริง ผ่านงานกับแบรนด์ชั้นนำทั้งสินค้าไลฟ์สไตล์ แฟชั่น และแกดเจ็ต',
    en: 'A live commerce MC and commercial talent with an IT and sales background, presenting lifestyle, fashion and gadget brands with a solid grasp of the products.',
  },
  about: {
    th: [
      'ปัจจุบันเป็นพิธีกรไลฟ์สดประจำบริษัท เทคแลนด์ เทคโนโลยี (ประเทศไทย) ดูแลการไลฟ์ขายสินค้าให้แบรนด์อย่าง NIUMO, Joyroom, Samsonite, UGREEN และ Skechers รวมถึงร่วมงานในฐานะนักแสดงโฆษณา',
      'ด้วยพื้นฐานสายเทคโนโลยีสารสนเทศและประสบการณ์งานขายทั้งหน้าร้านและโครงการ B2B ทำให้อธิบายสินค้าเชิงเทคนิคได้ชัดเจน เข้าใจลูกค้า และปิดการขายได้จริง',
      'นอกเวลางาน ชอบถ่ายภาพด้วยกล้องฟิล์ม ฟังเพลง และอ่านหนังสือ',
    ],
    en: [
      'Currently a full-time live commerce MC at Techland Technology (Thailand), hosting live sales for brands such as NIUMO, Joyroom, Samsonite, UGREEN and Skechers, and appearing in brand commercials.',
      'A background in information technology and hands-on sales, from retail floors to B2B project bidding, lets him explain technical products clearly, read the audience and close the sale.',
      'Off camera, he shoots film photography, listens to music and reads.',
    ],
  },
  stats: {
    heightCm: 185,
    weightKg: 75,
    measurementsIn: '34 – 30 – 39',
    measurementsCm: '86 – 77 – 100',
    shoe: 'US 10.5 · EU 44.5 · 27 cm',
  },
  hobbies: {
    th: ['ถ่ายภาพฟิล์ม', 'ฟังเพลง', 'อ่านหนังสือ'],
    en: ['Film photography', 'Music', 'Reading'],
  },
  skills: {
    th: ['พิธีกรไลฟ์สดขายสินค้า', 'นำเสนอสินค้าหน้ากล้อง', 'นักแสดงโฆษณา / นายแบบ', 'พิธีกรอีเวนต์และอีสปอร์ต', 'งานขายและประมูลโครงการ', 'IT Support / ฮาร์ดแวร์'],
    en: ['Live commerce hosting', 'On-camera product presentation', 'Commercial acting & modelling', 'Event & esports hosting', 'Sales & project bidding', 'IT support & hardware'],
  },
  // ภาษาที่สื่อสารได้ เช่น [{ th: 'ไทย (ภาษาแม่)', en: 'Thai (native)' }] — เว้นว่างไว้จะไม่แสดง
  languages: [],
  // คลิปรวมผลงาน (showreel) เช่น { type: 'youtube', id: 'xxxx' } — null = ไม่แสดง
  showreel: null,
  // โซเชียลส่วนตัว — แสดงที่ส่วนติดต่อ ฟุตเตอร์ เมนูมือถือ และเรซูเม่
  socials: [
    { id: 'instagram', label: 'Instagram', handle: 'kensukefps', url: 'https://www.instagram.com/kensukefps/' },
    { id: 'tiktok', label: 'TikTok', handle: 'kensukefps', url: 'https://www.tiktok.com/@kensukefps' },
    { id: 'youtube', label: 'YouTube', handle: 'kensukefps', url: 'https://www.youtube.com/@kensukefps' },
    { id: 'twitch', label: 'Twitch', handle: 'kensukefps', url: 'https://www.twitch.tv/kensukefps' },
  ],
  // ช่องทางสนับสนุน (โดเนท) — แสดงเป็นลิงก์เล็กที่ฟุตเตอร์
  support: { url: 'https://easydonate.app/kensukefps' },
  // ช่องคอนเทนต์แยก: Law with Ken (กฎหมายใกล้ตัว)
  lawChannel: {
    name: 'Law with Ken',
    caption: { th: 'ช่องกฎหมายใกล้ตัว', en: 'Everyday law channel' },
    socials: [
      { id: 'tiktok', label: 'TikTok', handle: 'law.with.ken', url: 'https://www.tiktok.com/@law.with.ken' },
      { id: 'youtube', label: 'YouTube', handle: 'LawwithKen', url: 'https://www.youtube.com/@LawwithKen' },
    ],
  },
  contact: {
    instagram: 'kensukefps',
    email: 'contact.suthat@gmail.com', // อีเมลติดต่องาน
  },
};

// ตัวเลขเด่นหน้าแรก
export const highlights = [
  { value: '10+', label: { th: 'แบรนด์ที่ร่วมงาน', en: 'Brands worked with' } },
  { value: '3+', label: { th: 'ปีประสบการณ์ไลฟ์สด', en: 'Years hosting live' } },
  { value: '1.5M', prefix: '฿', label: { th: 'มูลค่าโครงการที่ชนะประมูล', en: 'Project bid won' } },
  { value: '185', suffix: 'cm', label: { th: 'ส่วนสูง', en: 'Height' } },
];

// แบรนด์ที่เคยร่วมงาน (ถ้ามีโลโก้ใน logos.js จะแสดงเป็นโลโก้ ไม่มีจะแสดงเป็นตัวอักษร)
export const brands = [
  'SAMSONITE', 'TECNO', 'NIUMO', 'JOYROOM', 'MAKESENSE', 'UGREEN', 'SKECHERS', 'POSEE', 'QIAODAN', 'AKASO',
  'SOLOEVER', 'BOUSVCLIGHT', 'CIMB THAI', 'DEVAS IPASON', 'IT CITY', 'RAZER', 'THERMALTAKE', 'EPOS', 'PERSOL', 'FBT', 'SMILEYHOUND', 'EVEREST',
];

// ---------------- ประวัติการทำงาน ----------------
// group: 'full' = เส้นทางการทำงาน (งานประจำ + พาร์ทไทม์ ใส่ type: 'part'), เรียงใหม่ → เก่า; 'freelance' = ฟรีแลนซ์/สัญญาจ้าง, 'other' = ประสบการณ์อื่น, 'intern' = ฝึกงาน
export const experience = [
  {
    group: 'full', type: 'part',
    org: { th: 'บริษัท กิกะไลฟ์ จำกัด', en: 'Giga Live Co., Ltd.' },
    role: { th: 'พิธีกรไลฟ์ขายสินค้า (สัญญาจ้าง)', en: 'Live Commerce MC (contract)' },
    start: '2026-08-01', end: '2026-12-31',
    note: { th: 'งานพาร์ทไทม์ ทำควบคู่กับงานประจำ', en: 'Part-time, alongside my full-time role' },
    // แบรนด์ที่ไลฟ์ (ไม่มีแบรนด์ประจำ — หมุนเวียนตามงาน)
    brandList: ['FBT', 'SMILEYHOUND by GREYHOUND', 'Everest Cooler Box'],
  },
  {
    group: 'full',
    org: { th: 'บริษัท เทคแลนด์ เทคโนโลยี (ประเทศไทย) จำกัด', en: 'Techland Technology (Thailand) Co., Ltd.' },
    logo: 'LIVELAB', // LiveLab = อีกชื่อของบริษัท Techland
    role: { th: 'พิธีกรไลฟ์สด (MC Live)', en: 'Live Stream MC' },
    start: '2024-02-15', end: null,
    note: { th: 'บริษัทติดต่อมาชวนร่วมงาน จึงกลับสู่สายงานขายและไลฟ์ที่ถนัด', en: 'Approached by the company to return to the sales and live work I do best' },
    // แบรนด์ที่ไลฟ์ เรียงจากแบรนด์แรก → แบรนด์ปัจจุบัน (ตัวสุดท้าย = ปัจจุบัน)
    brands: ['POSEE', 'UGREEN', 'Bousvclight', 'Qiaodan', 'AKASO', 'SOLOEVER', 'Skechers', 'JOYROOM', 'MAKESENSE', 'NIUMO'],
    points: {
      th: ['ปัจจุบันเป็นพิธีกรไลฟ์ประจำแบรนด์ NIUMO (แกดเจ็ต) ก่อนหน้านี้ JOYROOM', 'นักแสดงโฆษณา SAMSONITE, TECNO Mobile และ POSEE'],
      en: ['Currently the resident live host for NIUMO (gadgets), previously JOYROOM', 'Commercial talent for SAMSONITE, TECNO Mobile and POSEE'],
    },
  },
  // ---- พาร์ทไทม์ ช่วงหลังออกจาก Devas IPASON ก่อนเข้า Techland (เรียงใหม่ → เก่า) ----
  {
    group: 'full', type: 'part',
    org: { th: 'ร้าน ARA COFFEE (ลาซาล 52)', en: 'ARA COFFEE (Lasalle 52)' },
    role: { th: 'บาริสต้า', en: 'Barista' },
    start: '2024-01', end: '2024-02',
  },
  {
    group: 'full', type: 'part',
    org: { th: 'ร้านโภควดี Coffee and Bar (สาขาเดอโบตั๋น บางนา)', en: 'Phokhawadee Coffee and Bar (De Bottan Bangna branch)' },
    role: { th: 'บาริสต้า', en: 'Barista' },
    start: '2024-01',
    note: { th: 'ฝึกทักษะบาริสต้า ต่อยอดเป้าหมายเปิดคาเฟ่ของตัวเองในอนาคต', en: 'Building barista skills toward opening my own café one day' },
  },
  {
    group: 'full', type: 'part',
    org: 'The City Wave · JAS Urban Srinakarin',
    role: { th: 'Assistant Bartender (บาร์ดาดฟ้า)', en: 'Assistant Bartender (rooftop bar)' },
    start: '2023-12',
    note: { th: 'ลองเปิดประสบการณ์ใหม่ในสายงานบริการ', en: 'Trying something new in hospitality' },
    photos: ['work-citywave-5', 'work-citywave-7', 'work-citywave-6', 'work-citywave-8', 'work-citywave-4', 'work-citywave-2', 'work-citywave-1'],
  },
  {
    group: 'full',
    org: { th: 'บริษัท เดวาส์ ไอพาสัน จำกัด', en: 'Devas IPASON Co., Ltd.' },
    logo: 'DEVAS IPASON',
    role: { th: 'Sales Executive', en: 'Sales Executive' },
    // ลำดับตำแหน่งตั้งแต่เข้างานจนถึงตำแหน่งสุดท้าย
    path: ['Senior Admin and Sales Staff', 'Senior Sales Staff', 'Products and Sales Staff', 'Product Manager', 'Sales Executive'],
    start: '2023-02-05', end: '2023-10-05',
    // หน้าที่ที่เคยทำ
    duties: {
      th: ['แอดมินตอบแชทลูกค้า', 'พนักงานขาย', 'หัวหน้าฝ่ายขาย', 'ดูแลโปรดักต์', 'เทรนเนอร์สินค้า'],
      en: ['Customer chat admin', 'Sales', 'Sales team lead', 'Product management', 'Product trainer'],
    },
    points: {
      th: ['ชนะการประมูลโครงการ IT โรงเรียนเซนต์หลุยส์ ฉะเชิงเทรา มูลค่า 1,500,000 บาท', 'พิธีกรไลฟ์ขายสินค้า แนะนำโปรโมชั่นและกิจกรรม', 'พิธีกรการแข่งขัน Valorant ณ มหาวิทยาลัยศรีปทุม'],
      en: ['Won a ฿1.5M IT project bid for St. Louis School, Chachoengsao', 'Hosted live sales, promotions and campaigns', 'Esports MC for a Valorant tournament at Sripatum University'],
    },
  },
  {
    group: 'full',
    org: { th: 'บริษัท ไอที ซิตี้ จำกัด (มหาชน)', en: 'IT City Public Co., Ltd.' },
    logo: 'IT CITY',
    role: { th: 'พนักงานขายหน้าร้าน', en: 'Retail Sales Staff' },
    start: '2022-07-24', end: '2023-01-30',
    note: { th: 'งานประจำแรกหลังเรียนจบ', en: 'First full-time job after graduating' },
    duties: {
      th: ['พนักงานขาย', 'แคชเชียร์', 'ช่างคอม'],
      en: ['Sales', 'Cashier', 'Computer technician'],
    },
  },
  {
    group: 'freelance',
    org: 'CIMB Thai',
    logo: 'CIMB THAI',
    role: { th: 'นักแสดงเดินทรูป รับบทมาสคอต "Reminder Man"', en: 'Troupe performer as mascot "Reminder Man"' },
    clips: [{ cover: '/img/fb/976940862115240.webp', url: 'https://www.facebook.com/CIMBThai/videos/976940862115240/' }],
    photos: ['work-cimb-1', 'work-cimb-2', 'work-cimb-3', 'work-cimb-4'],
  },
  {
    group: 'freelance',
    org: 'ENTAKU Exhibition',
    logo: 'ENTAKU',
    when: { th: '14 ต.ค. – 4 พ.ย. 2569', en: '14 Oct – 4 Nov 2026' },
    note: { th: 'ภาพถ่ายเมื่อ 18 ก.ย. 2569', en: 'Photos taken on 18 September 2026' },
    role: { th: 'นักแสดงถ่ายแบบคอนเทนต์นิทรรศการ “อยากอวยให้ทุกครั้ง”', en: 'Featured model — exhibition “อยากอวยให้ทุกครั้ง”' },
    photos: ['work-entaku-1', 'work-entaku-2', 'work-entaku-3', 'work-entaku-4'],
  },
  {
    group: 'freelance',
    org: 'PERSOL Thailand',
    logo: 'PERSOL',
    role: { th: 'นักแสดงคอนเทนต์สัมภาษณ์ (บท Graphic Designer)', en: 'Interview content actor (as a Graphic Designer)' },
  },
  {
    group: 'freelance',
    org: 'Spica Hair Design',
    role: { th: 'นายแบบทรงผม', en: 'Hair model' },
    when: { th: '22 ก.ย. 2569', en: '22 Sep 2026' },
    clips: [{ cover: '/img/ig/DdlHoLKC8cW.webp', url: 'https://www.instagram.com/reel/DdlHoLKC8cW/' }],
  },
  {
    group: 'freelance',
    org: 'Commart',
    logo: 'COMMART',
    role: { th: 'เดินบิล พนักงานขาย และตัวแทนแนะนำสินค้าประจำบูธ (Razer, EPOS, Thermaltake, IPASON)', en: 'Booth sales & product presenter (Razer, EPOS, Thermaltake, IPASON)' },
  },
  {
    group: 'other',
    org: 'BIG Motor Sale 2017',
    logo: 'HYUNDAI',
    role: { th: 'ดูแลลูกค้าและรถยนต์ บูธ Hyundai', en: 'Customer & vehicle care, Hyundai booth' },
    start: '2017',
  },
  {
    group: 'intern',
    org: { th: 'บมจ. สยามแก๊ส แอนด์ ปิโตรเคมิคัลส์', en: 'Siam Gas and Petrochemicals PCL' },
    logo: 'SIAM GAS',
    role: { th: 'IT Support (ฝึกงาน)', en: 'IT Support Intern' },
    start: '2021-06', end: '2021-09',
  },
  {
    group: 'intern',
    org: { th: 'บมจ. มิตรสิบ ลิสซิ่ง (สำนักงานใหญ่)', en: 'Mitsib Leasing PCL (Head Office)' },
    logo: 'MITSIB',
    role: { th: 'IT Support (ฝึกงาน)', en: 'IT Support Intern' },
    start: '2019-07', end: '2019-09',
  },
];

export const education = [
  {
    level: { th: 'ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)', en: 'Higher Vocational Diploma' },
    major: { th: 'สาขาวิชาเทคโนโลยีสารสนเทศ', en: 'Information Technology' },
    school: { th: 'วิทยาลัยพณิชยการบางนา', en: 'Bangna Commercial College' },
    logo: 'BNCC',
  },
  {
    level: { th: 'ประกาศนียบัตรวิชาชีพ (ปวช.)', en: 'Vocational Certificate' },
    major: { th: 'สาขาวิชาคอมพิวเตอร์ธุรกิจ', en: 'Business Computer' },
    school: { th: 'วิทยาลัยพณิชยการบางนา', en: 'Bangna Commercial College' },
    logo: 'BNCC',
  },
];

export const awards = [
  {
    // ยังไม่ทราบปีที่ได้รับ — ใส่ year เมื่อเจ้าของยืนยัน
    title: { th: 'รางวัลแต่งกายยอดเยี่ยม สำหรับพิธีกร/ผู้ไลฟ์สด', en: 'Best Costume Award — Host / Live Host' },
    event: { th: 'รางวัลภายในบริษัท Techland Technology', en: 'Company award, Techland Technology' },
    short: 'Techland',
    shortTitle: { th: 'รางวัลแต่งกายยอดเยี่ยม (ไลฟ์โฮสต์)', en: 'Best Costume Award (Live Host)' },
    image: 'award-costume',
    portrait: true,
    problem: {
      th: 'มอบให้ผู้ที่เสนอชื่อเข้าชิงด้วยตนเอง พร้อมแสดงผลงานการแต่งกายที่โดดเด่น',
      en: 'Awarded to a self-nominated entrant who presented outstanding styling.',
    },
    results: { th: ['ได้รับรางวัล (มีรางวัลเดียว)'], en: ['Winner (single award)'] },
  },
  {
    year: '2019',
    title: { th: 'Bangna Print Service — ระบบพิมพ์เอกสารบริการตนเอง', en: 'Bangna Print Service — self-service document printing system' },
    event: { th: 'Thailand Innovation · ประเภทนวัตกรรมซอฟต์แวร์และระบบสมองกลฝังตัว', en: 'Thailand Innovation · Software & Embedded System Innovation' },
    image: 'award-printservice',
    team: { th: 'ผลงานทีมนักศึกษา ปวส. วิทยาลัยพณิชยการบางนา', en: 'Student team project, Bangna Commercial College (diploma level)' },
    facts: {
      th: ['สั่งพิมพ์ได้ตลอด 24 ชั่วโมง โดยไม่ต้องมีพนักงาน', 'เข้าสู่ระบบด้วย Google OAuth', 'พิมพ์เอกสารบนกระดาษ A4'],
      en: ['Print any time, 24 hours a day, no staff needed', 'Sign in with Google OAuth', 'Prints documents on A4 paper'],
    },
    problem: {
      th: 'โจทย์: ร้านรับพิมพ์ส่วนใหญ่ไม่เปิดนอกเวลา และการจ้างพนักงานคุมเครื่องเป็นต้นทุนสูง — จึงทำระบบให้ผู้ใช้พิมพ์เองได้ทั้งวันทั้งคืน',
      en: 'Most print shops close after hours and paying staff to run the machine is costly, so the system lets users print by themselves, day and night.',
    },
    steps: {
      th: ['สแกน QR หรือเข้าเว็บ แล้วสมัครสมาชิก (ได้เครดิตทดลองพิมพ์ 10 บาท)', 'อัปโหลดไฟล์ PDF, JPG หรือ PNG', 'รับบาร์โค้ดสำหรับสั่งพิมพ์', 'สแกนที่เครื่องพิมพ์บริการตนเอง (หรือกรอกรหัส) แล้วรับเอกสาร'],
      en: ['Scan the QR code or open the site, then register (10 baht trial credit)', 'Upload a PDF, JPG or PNG file', 'Get a barcode for your print job', 'Scan it at the self-service printer (or type the code) and collect the pages'],
    },
    stats: [
      { value: '4.23 / 5', label: { th: 'ความพึงพอใจโดยรวมของผู้ใช้', en: 'overall user satisfaction' } },
      { value: '4.56', label: { th: 'ความสะดวกในการใช้งาน (คะแนนสูงสุด)', en: 'ease of use (highest rated)' } },
      { value: '4.53', label: { th: 'ประสิทธิภาพของเครื่อง', en: 'machine performance' } },
    ],
    stack: { th: 'พัฒนาด้วย PHP, JavaScript, Bootstrap · งบทั้งโครงการ 10,000 บาท', en: 'Built with PHP, JavaScript and Bootstrap · whole project budget: 10,000 baht' },
    results: { th: ['รางวัลชนะเลิศ ระดับจังหวัด', 'รางวัลชมเชย เหรียญเงิน ระดับภูมิภาค (ภาคกลาง)'], en: ['Winner, provincial level', 'Honourable mention (silver), Central region'] },
    url: 'https://thaiinvention.net/detail.php?p=cHJvamVjdF9pZD01Njc3MSZjZmdfaWQ9MzUmY29tcGV0X2lkPTE=&cond=JnNfY29tcGV0PTE=',
  },
  {
    year: '2018',
    title: { th: 'ราวตากผ้าอัตโนมัติ', en: 'Automatic clothesline' },
    event: { th: 'Thailand Innovation · ประเภทสิ่งประดิษฐ์ด้านพัฒนาคุณภาพชีวิต', en: 'Thailand Innovation · Quality-of-life inventions' },
    image: 'award-clothesline',
    team: { th: 'ผลงานทีมนักศึกษา ปวช. วิทยาลัยพณิชยการบางนา', en: 'Student team project, Bangna Commercial College (vocational level)' },
    facts: {
      th: ['ยาว 2 เมตร สูงจากพื้น 1.30 เมตร', 'เก็บผ้าให้เองเมื่อฝนตก ด้วยระบบตรวจจับน้ำฝน', 'ใช้พลังงานแสงอาทิตย์ร่วมกับแบตเตอรี่สำรอง'],
      en: ['2 m long, 1.30 m above the floor', 'Pulls the clothes in by itself when it rains, using a rain sensor', 'Runs on solar power with a backup battery'],
    },
    results: { th: ['รางวัลชมเชย'], en: ['Honourable mention'] },
    url: 'https://thaiinvention.net/bb_projectdetail.php?p=cHJvamVjdF9pZD00MDAwMCZjZmdfaWQ9MjkmY29tcGV0X2lkPTE=',
  },
];

// ---------- Japanese (strings in ja.js) ----------
import { deepAdd, personJa, highlightsJa, expJa, eduJa, awardsJa, orgKey } from './ja.js';
deepAdd(person, personJa);
highlights.forEach((h, i) => { if (highlightsJa[i]) h.label.ja = highlightsJa[i]; });
experience.forEach((e) => deepAdd(e, expJa[orgKey(e)]));
education.forEach((e, i) => deepAdd(e, eduJa[i]));
awards.forEach((a, i) => deepAdd(a, awardsJa[i]));
