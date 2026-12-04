import type { Education, Position } from "./types";

export const profile = {
  name: "Dr. Md. Nurullah",
  fullName: "Dr. Md. Nurullah Al-Madani",
  arabicName: "د. محمد نور الله المدني",
  tagline: "Educationist · Islamic Scholar · Author",
  title: "Vice Principal, Bangladesh Madrasah Teachers' Training Institute (BMTTI)",
  department: "Directorate of Madrasah Education, Ministry of Education, Gazipur",
  portrait: "/images/portrait.jpg", // a .webp with the same name is used when the browser supports it
  email: "nur.bmtti@gmail.com",
  facebook: { label: "Md. Nurullah Al Madani", url: "" as string }, // add the profile link when known
  location: "Dhaka, Bangladesh",
  languages: ["Bengali", "Arabic", "English"],
  researchAreas: [
    "Education",
    "Islamic Education",
    "Aqaid & Fiqh",
    "Arabic Language",
    "Teaching Method",
    "Women Trafficking",
    "Distance Education",
  ],
  highlights: ["Ph.D. Islamic Studies", "Islamic University of Madinah", "Author of 38 Books", "Shariah Advisor, IBBL"],
  summary:
    "Educationist, Islamic scholar and author with a Ph.D. in Islamic Studies and a degree in Islamic Law from the Islamic University of Madinah, KSA. Serves as Vice Principal of BMTTI, Ministry of Education, training madrasah teachers across Bangladesh.",
  bio: [
    "Dr. Md. Nurullah is an educationist, Islamic scholar and author. He holds a Ph.D. in Islamic Studies and a degree in Islamic Law from the Islamic University of Madinah, Kingdom of Saudi Arabia.",
    "As Vice Principal of the Bangladesh Madrasah Teachers' Training Institute (BMTTI) under the Directorate of Madrasah Education, Ministry of Education, he trains madrasah teachers from across Bangladesh. He previously served the institute as Associate Professor and as coordinator of its training programmes.",
    "He is the author of 38 books, including national madrasah textbooks and Bangladesh Open University course books, and of numerous research articles. He has served on national curriculum committees, trained internationally in International Humanitarian Law with the ICRC, and is a regular speaker on national television channels.",
  ],
  stats: [
    { value: "38", label: "Books Authored" },
    { value: "37", label: "Research Articles" },
    { value: "25+", label: "Years in Education" },
    { value: "18", label: "Trainings & Conferences" },
  ],
  media: ["NTV", "Banglavision", "GTV", "Islamic TV", "Desh TV", "Boishakhi TV", "Mohona TV", "Asian TV"],
};

export const education: Education[] = [
  { year: 2012, degree: "Ph.D.", subject: "Islamic Studies", institution: "National University", result: "Awarded" },
  { year: 2006, degree: "B.Ed.", subject: "Education", institution: "National University", result: "2nd Class" },
  { year: 2001, degree: "Kamil", subject: "Fiqh", institution: "Bangladesh Madrasah Education Board, Dhaka", result: "1st Class (7th place)" },
  { year: 2000, degree: "M.A.", subject: "Islamic Studies", institution: "Darul Ihsan University, Dhaka", result: "Excellent" },
  { year: 1999, degree: "B.A. (Hons)", subject: "Islamic Law", institution: "Islamic University of Madinah, KSA", result: "Excellent" },
  { year: 1993, degree: "Kamil", subject: "Hadith", institution: "BMEB, Dhaka", result: "1st Class (3rd place)" },
  { year: 1991, degree: "Fazil", subject: "Humanities", institution: "BMEB, Dhaka", result: "1st Class (13th place)" },
  { year: 1989, degree: "Alim", subject: "Humanities", institution: "BMEB, Dhaka", result: "2nd Division" },
  { year: 1986, degree: "Dakhil", subject: "Humanities", institution: "BMEB, Dhaka", result: "1st Division" },
];

export const experience: Position[] = [
  { role: "Vice Principal", organisation: "BMTTI, Directorate of Madrasah Education, Ministry of Education", place: "Board Bazar, Gazipur (present)" },
  { role: "Associate Professor", organisation: "BMTTI, Ministry of Education", place: "Gazipur" },
  { role: "Coordinator, training programmes", organisation: "BMTTI", place: "Gazipur" },
  { role: "Assistant Hostel Super (four years)", organisation: "BMTTI", place: "Gazipur" },
  { role: "Lecturer", organisation: "Jamea Quasemia", place: "Narsingdi (2000–2001)" },
  { role: "Tutor, CALP Programme", organisation: "Bangladesh Open University", place: "Gazipur (2000)" },
  { role: "Khatib", organisation: "BMTTI Jame Mosque, Gazipur; Ganibag Jame Mosque, East Rampura; Baitul Mamur Jame Mosque, Rampura", place: "Dhaka" },
];

export const leadership: Position[] = [
  { role: "Chairman", organisation: "Nibras Foundation Bangladesh", place: "Banasree, Rampura, Dhaka" },
  { role: "Member, Shariah Advisory Board", organisation: "Islami Bank Bangladesh PLC", place: "Dhaka" },
  { role: "Chairman", organisation: "Maharat Model Madrasah", place: "Uttara, Dhaka" },
  { role: "Chairman", organisation: "Kamrama Shok Fazil Madrasah", place: "Kapasia, Gazipur" },
  { role: "Chairman", organisation: "Charok Gasia Central Jame Masjid", place: "Barguna" },
  { role: "Chairman", organisation: "Charok Gasia Nurani & Hifz Madrasah", place: "Barguna" },
  { role: "Vice Chairman", organisation: "Combined Education and Welfare Foundation", place: "Gulshan, Dhaka" },
  { role: "Chairman, Academic Committee", organisation: "Nibras Foundation Bangladesh", place: "Dhaka" },
  { role: "Chief Editor", organisation: "Quarterly Nibras", place: "Nibras Foundation Bangladesh" },
  { role: "Chairman", organisation: "Tahsin Foundation", place: "Barguna" },
  { role: "Chairman", organisation: "BMTTI Employees' Co-operative Society", place: "Gazipur" },
  { role: "Vice Chairman", organisation: "Nibras Madrasah Managing Committee", place: "Dhaka" },
  { role: "Secretary", organisation: "Baladil Ameen Jame Masjid & Residential Society", place: "Tongi, Gazipur" },
  { role: "Asst. Secretary General", organisation: "Saudi Arabian Universities Alumni Association of Bangladesh (SUAAB)", place: "Dhaka" },
  { role: "Founder Secretary General", organisation: "Nibras Foundation Bangladesh", place: "Dhaka" },
];

export const committees: string[] = [
  "Member, Curriculum Preparation Committee, Bachelor of Madrasah Education (BMEd), National University",
  "Member, Curriculum Preparation Committee (Ebtedayee & Dakhil), Bangladesh Madrasah Education Board",
  "Member, Curriculum Preparation Committee, Islami Bank Foundation Quranic Language Institute (proposed)",
  "Member, Expert Committee to Introduce Spoken Arabic in Madrasah Education",
  "Member, Interactive Digital Madrasah Textbook (IDMT) Preparation Committee, BMEB",
  "Member, Editorial Board, BMTTI Training Manual",
  "Member, Tender & Purchase Committee, BMTTI",
];

export const expertRoles: string[] = [
  "Local Expert, ISESCO National Training on Islamic Education Teaching Methods, Dhaka (2004)",
  "Master Trainer, Population Education, NCTB, Dhaka (2003)",
  "Master Trainer, HIV/AIDS Programme, PIACT Bangladesh",
  "Master Trainer, CPD Training Programme, TQI, DSHE, Dhaka",
  "Master Trainer, ICT Project, Directorate of Secondary & Higher Secondary Education",
];
