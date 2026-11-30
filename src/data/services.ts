import type { Service, CategoryInfo, ServiceCategory, MajorPortal } from '../types';

export const categories: CategoryInfo[] = [
  {
    id: 'academic',
    label: 'Academic',
    description: 'Attendance, registration, results, and academic records',
    icon: 'GraduationCap',
  },
  {
    id: 'fees',
    label: 'Fees & Payments',
    description: 'Fee payment, receipts, and financial services',
    icon: 'CreditCard',
  },
  {
    id: 'learning',
    label: 'Learning',
    description: 'Course materials, assignments, and online learning',
    icon: 'BookOpen',
  },
  {
    id: 'university-services',
    label: 'University Services',
    description: 'Hostel, transport, library, and campus services',
    icon: 'Building2',
  },
  {
    id: 'student-services',
    label: 'Student Services',
    description: 'Requests, complaints, support, and student help',
    icon: 'Headphones',
  },
];

// The Canonical 7 Major Portals of Lovely Professional University (LPU)
export const majorPortals: MajorPortal[] = [
  {
    id: 'ums',
    name: 'UMS',
    fullName: 'University Management System',
    shortDesc: 'Attendance, course registration, exam results & timetable',
    description: 'UMS is the primary academic enterprise portal at LPU. It is the central authority for attendance records, grade calculation, semester registration, and exam scheduling.',
    url: 'https://ums.lpu.in',
    category: 'academic',
    badge: 'Core Academic',
    icon: 'GraduationCap',
    features: [
      'View daily attendance & shortage warnings',
      'Semester-wise course & elective registration',
      'Download exam admit cards & hall tickets',
      'Check official semester results & CGPA marksheet',
      'View weekly class schedule & room allocations',
    ],
  },
  {
    id: 'lms',
    name: 'LMS',
    fullName: 'Learning Management System (e-Connect)',
    shortDesc: 'Study materials, lecture slides, assignments & virtual classrooms',
    description: 'LMS is LPU’s digital education hub where course professors publish lecture slides, share reading materials, conduct virtual lectures, and accept online homework.',
    url: 'https://lms.lpu.in',
    category: 'learning',
    badge: 'Coursework & Slides',
    icon: 'BookOpen',
    features: [
      'Download faculty lecture notes & syllabus modules',
      'Submit weekly coursework & project assignments',
      'Join live virtual lectures & webinars',
      'Participate in course discussion forums & quizzes',
    ],
  },
  {
    id: 'rms',
    name: 'RMS',
    fullName: 'Relationship Management System & Helpdesk',
    shortDesc: 'Student grievances, administrative requests & support tickets',
    description: 'RMS serves as LPU’s unified student service desk. Students raise formal requests for documentation, grade queries, ID re-issuance, and administrative grievances with ticket tracking.',
    url: 'https://rms.lpu.in',
    category: 'student-services',
    badge: 'Help & Grievances',
    icon: 'Headphones',
    features: [
      'Raise administrative service & support requests',
      'Submit academic or hostel grievances for investigation',
      'Track real-time ticket status & staff resolutions',
      'Request student ID cards & official document updates',
    ],
  },
  {
    id: 'fee-portal',
    name: 'Fee & Accounts Portal',
    fullName: 'University Online Accounts & Fee Portal',
    shortDesc: 'Semester fee payments, official receipts & scholarship disbursement',
    description: 'The Fee & Accounts Portal processes all tuition payments, hostel fee schedules, examination charges, official PDF receipts, and scholarship adjustments.',
    url: 'https://ums.lpu.in/fees',
    category: 'fees',
    badge: 'Finance & Receipts',
    icon: 'CreditCard',
    features: [
      'Secure online payment for semester tuition & dues',
      'Instant download of verified fee receipts & challans',
      'Track scholarship eligibility & deduction status',
      'View pending dues breakdown by semester',
    ],
  },
  {
    id: 'placement-portal',
    name: 'Placement Portal',
    fullName: 'LPU Training & Placement Portal',
    shortDesc: 'Campus placement drives, company registrations & aptitude resources',
    description: 'Managed by the Division of Career Services, this portal connects students to hiring companies, interview schedules, campus placement drives, and aptitude preparation materials.',
    url: 'https://placements.lpu.in',
    category: 'student-services',
    badge: 'Career & Jobs',
    icon: 'Briefcase',
    features: [
      'Browse upcoming campus recruitment & internship drives',
      'Verify CGPA eligibility criteria for visiting companies',
      'One-click registration for corporate test rounds',
      'Access placement mock tests & aptitude resources',
    ],
  },
  {
    id: 'library-portal',
    name: 'Library Portal',
    fullName: 'Central Library OPAC & Digital Repository',
    shortDesc: 'Book catalog search, book issue status, IEEE & e-journal access',
    description: 'The Library Portal gives access to LPU’s central library network, allowing students to search over 1.5 million volumes, view book availability, and access global e-databases.',
    url: 'https://library.lpu.in',
    category: 'university-services',
    badge: 'Books & Research',
    icon: 'Library',
    features: [
      'Search 1.5M+ books in the central OPAC database',
      'Check real-time book shelf availability & reservations',
      'Access IEEE Xplore, ScienceDirect & digital journals',
      'Track borrowed book due dates and return receipts',
    ],
  },
  {
    id: 'hostel-portal',
    name: 'Hostel & Residential Portal',
    fullName: 'Hostel & Residential Life Management',
    shortDesc: 'Room allocation, outstation leave passes, mess menu & campus shuttle',
    description: 'This portal manages residential life for tens of thousands of on-campus students, covering hostel room allotment, warden leave approvals, mess meal calendars, and bus routes.',
    url: 'https://ums.lpu.in/hostel',
    category: 'university-services',
    badge: 'Residential Life',
    icon: 'Building2',
    features: [
      'View room allocation, building number & roommate details',
      'Apply online for day-out & night outstation leave passes',
      'Check weekly mess schedule & nutritional meal menu',
      'View campus shuttle routes, bus timings & pick-up points',
    ],
  },
];

export const services: Service[] = [
  {
    id: 'check-attendance',
    name: 'Check Attendance',
    description: 'View your real-time attendance records, lecture counts, percentage, and subject-wise breakdown.',
    category: 'academic',
    keywords: ['attendance', 'absent', 'present', 'percentage', 'classes', 'shortage', 'UMS', 'duty leave'],
    portal: {
      name: 'UMS',
      fullName: 'University Management System',
      description: 'UMS is the central academic portal for LPU students. It handles official attendance tracking, exam results, course registration, and class timetables.',
      url: 'https://ums.lpu.in',
      features: ['View attendance percentage', 'Check subject-wise attendance', 'Track attendance shortage warnings', 'View class schedule'],
    },
    instructions: ['Log in to UMS with your registration number and password.', 'Navigate to the Attendance section from the student dashboard.', 'Select the current semester to view your subject-by-subject attendance records.'],
    verified: false,
  },
  {
    id: 'pay-semester-fees',
    name: 'Pay Semester Fees',
    description: 'Pay your tuition fees, hostel fees, and other semester charges online securely.',
    category: 'fees',
    keywords: ['fees', 'payment', 'tuition', 'semester', 'pay', 'challan', 'hostel fees', 'accounts', 'fee portal'],
    portal: {
      name: 'Fee & Accounts Portal',
      fullName: 'University Online Accounts & Fee Portal',
      description: 'The Fee & Accounts Portal processes all tuition payments, hostel fees, examination dues, and generates official payment receipts.',
      url: 'https://ums.lpu.in/fees',
      features: ['View fee structure', 'Pay semester fees online', 'Download fee receipts', 'Check pending dues'],
    },
    instructions: ['Open the Fee & Accounts Portal using your student credentials.', 'Review your fee schedule and pending due amount.', 'Select a payment gateway (UPI, Net Banking, Card) and complete the transaction.', 'Download the official payment acknowledgement.'],
    verified: false,
  },
  {
    id: 'access-study-materials',
    name: 'Access Study Materials / LMS',
    description: 'Access lecture notes, presentations, assignments, and course content uploaded by faculty.',
    category: 'learning',
    keywords: ['LMS', 'study material', 'notes', 'lecture', 'assignment', 'course content', 'slides', 'learning', 'e-connect'],
    portal: {
      name: 'LMS',
      fullName: 'Learning Management System (e-Connect)',
      description: 'LMS is where university professors upload syllabus presentations, lecture notes, supplementary reading, and assignment briefs.',
      url: 'https://lms.lpu.in',
      features: ['Access lecture notes and slides', 'Download study materials', 'Submit assignments online', 'View course announcements'],
    },
    instructions: ['Log in to LMS with your student credentials.', 'Select your registered course from the current semester dashboard.', 'Navigate to the relevant chapter or week to download PDFs and slides.'],
    verified: false,
  },
  {
    id: 'course-registration',
    name: 'Course Registration',
    description: 'Register for courses each semester, choose electives, and confirm your academic pathway.',
    category: 'academic',
    keywords: ['registration', 'course', 'enroll', 'elective', 'subject', 'semester registration', 'UMS'],
    portal: {
      name: 'UMS',
      fullName: 'University Management System',
      description: 'UMS is used for mandatory semester-wise course registration and elective selection during the official academic window.',
      url: 'https://ums.lpu.in',
      features: ['Register for semester courses', 'Select elective subjects', 'View course schedule', 'Confirm registration status'],
    },
    instructions: ['Log in to UMS during the designated registration period.', 'Navigate to Academic -> Course Registration.', 'Select your core and elective subjects.', 'Submit and download your registration confirmation slip.'],
    verified: false,
  },
  {
    id: 'book-a-slot',
    name: 'Book a Slot',
    description: 'Book exam slots, practical lab evaluations, or presentation time slots.',
    category: 'academic',
    keywords: ['slot', 'booking', 'exam', 'practical', 'schedule', 'time slot', 'UMS'],
    portal: {
      name: 'UMS',
      fullName: 'University Management System',
      description: 'UMS provides the slot booking facility for mid-term exams, end-term practical evaluations, and presentation sessions.',
      url: 'https://ums.lpu.in',
      features: ['Book exam slots', 'Schedule practical sessions', 'View available time slots', 'Confirm slot bookings'],
    },
    instructions: ['Log in to UMS.', 'Navigate to Examination -> Slot Booking.', 'Select your course and pick an available date and time slot.', 'Confirm your slot to generate your booking slip.'],
    verified: false,
  },
  {
    id: 'raise-a-request',
    name: 'Raise a Request / Grievance (RMS)',
    description: 'Submit official requests for documents, fee queries, complaints, or administrative assistance.',
    category: 'student-services',
    keywords: ['request', 'complaint', 'support', 'help', 'ticket', 'grievance', 'issue', 'RMS', 'helpdesk'],
    portal: {
      name: 'RMS',
      fullName: 'Relationship Management System & Helpdesk',
      description: 'RMS is LPU’s dedicated student grievance and support portal where students raise formal service requests and track staff resolutions.',
      url: 'https://rms.lpu.in',
      features: ['Raise administrative service requests', 'Submit academic or hostel grievances', 'Track resolution status & staff responses', 'Contact student advisory team'],
    },
    instructions: ['Log in to RMS with your student credentials.', 'Click on "Create New Request".', 'Select the department category (Accounts, Exam, Hostel, Academic).', 'Detail your query, attach supporting files if any, and submit to receive a tracking ticket ID.'],
    verified: false,
  },
  {
    id: 'check-exam-results',
    name: 'Check Exam Results',
    description: 'View your semester exam results, subject grades, grade point average (TGPA), and cumulative CGPA.',
    category: 'academic',
    keywords: ['results', 'grades', 'marks', 'CGPA', 'GPA', 'marksheet', 'exam', 'score', 'UMS', 'TGPA'],
    portal: {
      name: 'UMS',
      fullName: 'University Management System',
      description: 'UMS is the official portal for checking semester examination marks, grade sheets, and official academic transcripts.',
      url: 'https://ums.lpu.in',
      features: ['View semester results', 'Check CGPA and TGPA', 'Download provisional marksheets', 'View subject-wise grades'],
    },
    instructions: ['Log in to UMS.', 'Go to Examination -> Results.', 'Select the desired semester to view your full grade breakdown.'],
    verified: false,
  },
  {
    id: 'download-admit-card',
    name: 'Download Admit Card',
    description: 'Download and print your official exam admit card / hall ticket with room numbers.',
    category: 'academic',
    keywords: ['admit card', 'hall ticket', 'exam card', 'download', 'UMS', 'roll number'],
    portal: {
      name: 'UMS',
      fullName: 'University Management System',
      description: 'UMS generates and distributes official examination admit cards detailing roll numbers, course codes, and seating blocks.',
      url: 'https://ums.lpu.in',
      features: ['Download admit card', 'View exam schedule', 'Check room allocation & reporting time'],
    },
    instructions: ['Log in to UMS.', 'Navigate to the Examination section.', 'Click on Download Admit Card for the upcoming exam cycle.', 'Print the generated PDF for entry into examination halls.'],
    verified: false,
  },
  {
    id: 'check-timetable',
    name: 'Check Timetable',
    description: 'View your weekly class schedule, lecture timings, block locations, and room numbers.',
    category: 'academic',
    keywords: ['timetable', 'schedule', 'class', 'lecture', 'room', 'timing', 'UMS', 'block'],
    portal: {
      name: 'UMS',
      fullName: 'University Management System',
      description: 'UMS displays your personalized, real-time class timetable including faculty names and assigned campus block rooms.',
      url: 'https://ums.lpu.in',
      features: ['View weekly timetable', 'Check block & room numbers', 'See lecture timings', 'View faculty details'],
    },
    instructions: ['Log in to UMS.', 'Click on Timetable from the main navigation menu.', 'View your interactive weekly schedule.'],
    verified: false,
  },
  {
    id: 'hostel-services',
    name: 'Hostel Services & Leave Pass',
    description: 'Access hostel room allocation, roommate info, mess schedule, and apply for outstation leave passes.',
    category: 'university-services',
    keywords: ['hostel', 'room', 'mess', 'accommodation', 'room allocation', 'leave pass', 'warden', 'hostel portal'],
    portal: {
      name: 'Hostel & Residential Portal',
      fullName: 'Hostel & Residential Life Management',
      description: 'The Hostel & Residential Portal coordinates student accommodation, leave applications to wardens, and mess menus across campus hostels.',
      url: 'https://ums.lpu.in/hostel',
      features: ['View hostel allocation', 'Apply for outstation or day-out leave pass', 'Check mess schedule & meal menus', 'Report room maintenance issues'],
    },
    instructions: ['Log in to the Hostel & Residential Portal.', 'Navigate to Hostel Services.', 'Choose your task: view room allotment or apply for a warden leave pass.'],
    verified: false,
  },
  {
    id: 'library-services',
    name: 'Library Services (OPAC & Books)',
    description: 'Search central library book catalog, check availability, view issued books, and access IEEE e-journals.',
    category: 'university-services',
    keywords: ['library', 'books', 'e-library', 'borrow', 'return', 'catalogue', 'digital library', 'OPAC', 'IEEE'],
    portal: {
      name: 'Library Portal',
      fullName: 'Central Library OPAC & Digital Repository',
      description: 'The Library Portal provides OPAC search across over 1.5 million physical library books, reservation tools, and academic research databases.',
      url: 'https://library.lpu.in',
      features: ['Search 1.5M+ book catalogue', 'Check live book availability & reservations', 'View issued books & renewal dates', 'Access e-resources and research journals'],
    },
    instructions: ['Visit the Library Portal.', 'Use the central search bar to query by book title, author, or ISBN.', 'View the shelf location and current borrowing status in Central Library.'],
    verified: false,
  },
  {
    id: 'submit-assignments',
    name: 'Submit Assignments',
    description: 'Upload and submit homework, programming projects, and coursework to professors online.',
    category: 'learning',
    keywords: ['assignment', 'submit', 'upload', 'project', 'homework', 'coursework', 'LMS'],
    portal: {
      name: 'LMS',
      fullName: 'Learning Management System (e-Connect)',
      description: 'LMS allows students to submit assignments, lab reports, and presentations directly to course instructors with deadline verification.',
      url: 'https://lms.lpu.in',
      features: ['Submit assignments online', 'Upload project files & reports', 'View submission deadlines & rubrics', 'Check evaluation marks and faculty feedback'],
    },
    instructions: ['Log in to LMS.', 'Select the subject course.', 'Navigate to the Assignments tab.', 'Attach your completed files and click Submit before the deadline timer expires.'],
    verified: false,
  },
  {
    id: 'view-placement-info',
    name: 'Placement Drives & Internships',
    description: 'Access upcoming campus recruitment drives, company eligibility criteria, and career resources.',
    category: 'student-services',
    keywords: ['placement', 'job', 'recruitment', 'career', 'company', 'drive', 'interview', 'internship', 'placement portal'],
    portal: {
      name: 'Placement Portal',
      fullName: 'LPU Training & Placement Portal',
      description: 'The Placement Portal is managed by the Career Services Division to announce visiting companies, register eligible students, and manage interviews.',
      url: 'https://placements.lpu.in',
      features: ['View upcoming campus placement drives', 'Check company CGPA eligibility criteria', 'Register for campus recruitment rounds', 'Access mock placement preparation materials'],
    },
    instructions: ['Visit the Placement Portal.', 'Log in with your university student ID.', 'Review the list of visiting companies and click Register for those where you meet criteria.'],
    verified: false,
  },
  {
    id: 'download-fee-receipt',
    name: 'Download Fee Receipt',
    description: 'Download official university fee payment receipts and challans for scholarship or taxation records.',
    category: 'fees',
    keywords: ['receipt', 'fee receipt', 'payment proof', 'download', 'challan', 'fee portal', 'accounts'],
    portal: {
      name: 'Fee & Accounts Portal',
      fullName: 'University Online Accounts & Fee Portal',
      description: 'The Fee & Accounts Portal stores complete transaction history, allowing instant generation of stamped official payment receipts.',
      url: 'https://ums.lpu.in/fees',
      features: ['Download official fee receipts', 'View payment transaction history', 'Check fee structure per semester'],
    },
    instructions: ['Log in to the Fee & Accounts Portal.', 'Navigate to Payment History / Receipts.', 'Locate the semester payment and click Download PDF Receipt.'],
    verified: false,
  },
  {
    id: 'check-scholarship-status',
    name: 'Check Scholarship Status',
    description: 'Check your scholarship eligibility, fee waiver percentage, and disbursement details.',
    category: 'fees',
    keywords: ['scholarship', 'financial aid', 'merit', 'fee waiver', 'discount', 'LPUNEST scholarship', 'fee portal'],
    portal: {
      name: 'Fee & Accounts Portal',
      fullName: 'University Online Accounts & Fee Portal',
      description: 'The Fee & Accounts Portal displays scholarship award records, LPUNEST percentages, and tuition adjustments.',
      url: 'https://ums.lpu.in/fees',
      features: ['Check scholarship eligibility', 'View application & verification status', 'Track fee waiver disbursement', 'Download scholarship award letter'],
    },
    instructions: ['Log in to the Fee & Accounts Portal.', 'Navigate to the Scholarship & Concession section.', 'Verify your scholarship category and applied fee deduction.'],
    verified: false,
  },
  {
    id: 'transport-services',
    name: 'Campus Transport & Bus Routes',
    description: 'View university bus routes, pick-up points, timings, and campus shuttle services.',
    category: 'university-services',
    keywords: ['bus', 'transport', 'route', 'shuttle', 'commute', 'travel', 'hostel portal'],
    portal: {
      name: 'Hostel & Residential Portal',
      fullName: 'Hostel & Residential Life Management',
      description: 'Coordinates university bus transit, daily inter-city commuting routes, and on-campus electric shuttle schedules.',
      url: 'https://ums.lpu.in/hostel',
      features: ['View inter-city bus routes', 'Check pick-up and drop timings', 'View transport fee details & pass status'],
    },
    instructions: ['Log in to the Hostel & Residential Portal.', 'Navigate to Transport Services.', 'Select your assigned bus route to view the stop-by-stop timetable.'],
    verified: false,
  },
  {
    id: 'online-lectures',
    name: 'Attend Online Lectures',
    description: 'Join live online classes, webinar lectures, and review recorded classroom sessions.',
    category: 'learning',
    keywords: ['online class', 'virtual', 'live lecture', 'webinar', 'video', 'zoom', 'teams', 'LMS'],
    portal: {
      name: 'LMS',
      fullName: 'Learning Management System (e-Connect)',
      description: 'LMS provides direct entry links to virtual classroom lectures and stores video archives of previous sessions.',
      url: 'https://lms.lpu.in',
      features: ['Join live online lectures', 'Access recorded lecture archives', 'View virtual lecture schedule', 'Participate in live class discussions'],
    },
    instructions: ['Log in to LMS.', 'Go to your course page.', 'Click on the "Join Live Class" link at the scheduled time.'],
    verified: false,
  },
  {
    id: 'student-id-card',
    name: 'Student ID Card Services',
    description: 'Request a duplicate student ID card, report a lost RFID card, or track issuance status.',
    category: 'student-services',
    keywords: ['ID card', 'identity', 'student card', 'lost card', 'new card', 'RMS'],
    portal: {
      name: 'RMS',
      fullName: 'Relationship Management System & Helpdesk',
      description: 'RMS processes student identity card requests, lost card reports, and RFID gate pass re-issuance.',
      url: 'https://rms.lpu.in',
      features: ['Request duplicate ID card', 'Report lost RFID campus card', 'Track ID processing & pickup counter'],
    },
    instructions: ['Log in to RMS.', 'Select "Student Services" -> "ID Card Re-issue Request".', 'Fill in reason, upload photo/police report if lost, and track approval status.'],
    verified: false,
  },
  {
    id: 'apply-hostel-leave',
    name: 'Apply for Hostel Leave Pass',
    description: 'Submit an online day-out or night outstation leave request to hostel wardens.',
    category: 'university-services',
    keywords: ['leave', 'outstation', 'day out', 'night out', 'hostel pass', 'warden permission', 'gate pass'],
    portal: {
      name: 'Hostel & Residential Portal',
      fullName: 'Hostel & Residential Life Management',
      description: 'The Hostel & Residential Portal processes electronic gate passes and outstation leave approvals from wardens and parents.',
      url: 'https://ums.lpu.in/hostel',
      features: ['Apply for day-out or night-out leave pass', 'Track warden & parent approval status', 'Generate digital gate pass barcode', 'View hostel attendance history'],
    },
    instructions: ['Log in to the Hostel & Residential Portal.', 'Select "Hostel Leave" -> "Apply New Leave".', 'Provide departure time, destination, and return timing.', 'Submit for warden digital sign-off and gate pass generation.'],
    verified: false,
  },
];

export function getServicesByCategory(category: ServiceCategory): Service[] {
  return services.filter(s => s.category === category);
}

export function getServicesByPortal(portalName: string): Service[] {
  const pLower = portalName.toLowerCase();
  return services.filter(s => s.portal.name.toLowerCase() === pLower || s.portal.fullName.toLowerCase().includes(pLower));
}

export function getServiceById(id: string): Service | undefined {
  return services.find(s => s.id === id);
}

export function getMajorPortals(): MajorPortal[] {
  return majorPortals;
}

export function getPortalById(id: string): MajorPortal | undefined {
  return majorPortals.find(p => p.id === id);
}

export function searchServices(query: string): Service[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  return services
    .map(service => {
      let score = 0;
      const name = service.name.toLowerCase();
      const desc = service.description.toLowerCase();
      const portalName = service.portal.name.toLowerCase();
      const portalFull = service.portal.fullName.toLowerCase();
      const cat = service.category.toLowerCase().replace('-', ' ');

      if (name === q) score += 100;
      else if (name.startsWith(q)) score += 80;
      else if (name.includes(q)) score += 60;

      if (portalName === q || portalFull.includes(q)) score += 50;

      for (const kw of service.keywords) {
        const kwLower = kw.toLowerCase();
        if (kwLower === q) { score += 40; break; }
        if (kwLower.includes(q) || q.includes(kwLower)) { score += 20; break; }
      }

      if (cat.includes(q)) score += 15;
      if (desc.includes(q)) score += 10;

      return { service, score };
    })
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(r => r.service);
}

// Exactly 7 popular services — representing the 7 key tasks across the university
export function getPopularServices(): Service[] {
  return [
    services.find(s => s.id === 'check-attendance')!,
    services.find(s => s.id === 'pay-semester-fees')!,
    services.find(s => s.id === 'access-study-materials')!,
    services.find(s => s.id === 'raise-a-request')!,
    services.find(s => s.id === 'check-exam-results')!,
    services.find(s => s.id === 'library-services')!,
    services.find(s => s.id === 'view-placement-info')!,
  ];
}
