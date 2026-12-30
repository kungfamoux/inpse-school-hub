// Single source of truth for INPSE school information.
// Pages read contact details, hours and the term calendar from here, so the
// same fact never differs between two pages.

export const SCHOOL = {
  name: "International Nursery and Primary School Enugu",
  shortName: "INPSE",
  established: 1985,
  motto: "Honesty and Hard Work",
  address: "17 Hill View, Trans Ekulu, Enugu, Enugu State, Nigeria",
  phones: ["+234 8161 690 483", "+234 8033 606 855"],
  emails: ["i.inps@yahoo.com"],
  principalEmail: "info@inpse.com",
  hours: {
    weekday: "Monday – Friday: 8:00 AM – 4:00 PM",
    saturday: "Saturday: 9:00 AM – 1:00 PM",
    sunday: "Sunday: Closed (no school)",
    note: "Afternoon lessons begin from 4th May each session.",
  },

  admissions: {
    ages: "We accept children aged 2–12. Nursery section: ages 2–5 (Pre-Nursery, Nursery 1–2). Primary section: ages 6–12 (Primary 1–6).",
    requirements: [
      "Completed application form (available at the school office)",
      "Birth certificate (original and photocopy)",
      "2 recent passport photographs",
      "Previous school records / transcripts (if applicable)",
      "Immunization / health records",
      "Parent/guardian ID",
    ],
    process: [
      "Obtain the application form from the school office",
      "Complete and submit it with the required documents",
      "Schedule and attend an assessment/interview",
      "Receive the admission letter",
      "Pay the acceptance fee",
      "Complete registration",
    ],
    timeline: "The full process usually takes 1–2 weeks.",
    howToApply:
      "Visit our school office at 17 Hill View, Trans Ekulu, Enugu, or reach us on " +
      "+234 8161 690 483 / +234 8033 606 855 to schedule a school visit.",
  },

  fees: {
    overview:
      "School fees vary by grade level (Nursery vs Primary) and cover tuition, textbooks, and basic materials. The current fee schedule is available at the school office or can be sent to you by email.",
    paymentMethods: [
      "Bank transfer to our designated school account (details available at the office)",
      "Cash payments at the school office during working hours",
    ],
    installments:
      "We offer flexible payment plans: 50% at resumption, 25% mid-term, and 25% at end of term.",
    siblingDiscounts:
      "Sibling discounts: 10% off for the 2nd child, 15% off for the 3rd child, and 20% off for the 4th child and beyond.",
    financeContact:
      "For the exact fee schedule or any billing questions, email i.inps@yahoo.com or call +234 8161 690 483 — our finance office will be glad to help.",
  },

  academics: {
    curriculum: [
      "Core subjects: Mathematics, English Language, Basic Science, Social Studies",
      "Languages: French and Igbo",
      "Computer Studies / ICT",
      "Physical Education",
      "Creative Arts and Music",
      "Religious Studies",
    ],
    approach:
      "We follow the Nigerian Basic Education Curriculum with international teaching standards, modern teaching aids, and low teacher–student ratios (maximum 25:1).",
    assessments:
      "Regular Continuous Assessments (CA1 mid-term, CA2 late term) plus End-of-Term examinations. Results are shared through report cards and the Parent Portal.",
    teachers:
      "Our school management team provides dedicated leadership across the nursery and primary sections, working closely with teachers and parents to deliver quality, character-centred education.",
  },

  activities: [
    "Sports: football, basketball, athletics, and track & field",
    "Music and choir",
    "French Language Club",
    "Computer / ICT Club",
    "Arts & Crafts",
    "Debating and Public Speaking",
    "Educational competitions (MAN Olympiad, Rotary Club competitions)",
    "Cultural activities",
  ],

  calendar: {
    term: "Second Term 2026/2027",
    events: [
      { date: "Monday 27th April", event: "Third Term Resumes" },
      { date: "Mon 4th May", event: "Afternoon Lessons begin" },
      { date: "Wed 13th – Fri 15th May", event: "First Continuous Assessment" },
      { date: "Wed 20th May", event: "Open Day" },
      { date: "Thurs 28th May", event: "PTA Executive meeting 4:00pm" },
      { date: "Wed 3rd – Fri 5th June", event: "Second Continuous Assessment" },
      { date: "Tues 16th – Fri 19th June", event: "Mid Term Break" },
      { date: "Thurs 25th June", event: "PTA General meeting 4:00pm" },
      { date: "29th June – 3rd July", event: "Revision" },
      { date: "Mon 6th July – Fri 10th July", event: "Third Term Examination" },
      { date: "Thurs 16th July", event: "Transition Ceremony" },
      { date: "Fri 24th July", event: "Third Term Closure" },
    ],
    note: "All public holidays are observed. Full calendar is on our Newsletter page.",
  },

  facilities: [
    "Spacious, well-ventilated classrooms with modern furniture",
    "Well-stocked library with age-appropriate books",
    "Computer lab with modern systems",
    "STEM & Robotics laboratory",
    "Science lab for practical lessons",
    "Safe playground with age-appropriate equipment",
    "Clean restrooms and secure perimeter fencing",
    "24/7 security personnel and CCTV monitoring",
  ],

  achievements: [
    "Top positions in the Mathematics Association of Nigeria (MAN) Olympiad Quiz 2024",
    "Excellence in the National Rotary Club Competition 2024",
    "Strong performance in state and national assessments",
    "Over 40 years (since 1985) of graduating successful students",
  ],

  pta: "PTA meetings are held regularly — Executive meetings monthly and a General meeting once per term. The next General meeting is Thursday 25th June at 4:00 PM.",
} as const;
