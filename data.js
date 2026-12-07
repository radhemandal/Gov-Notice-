/* Notice categories */
const CATEGORIES = {
  students:    { name: "Students",            description: "Exams, admissions, scholarships and school circulars." },
  roads:       { name: "Roads & traffic",     description: "Diversions, closures, repairs and transport notices." },
  electricity: { name: "Electricity",         description: "Power cuts, maintenance work and billing notices." },
  water:       { name: "Water supply",        description: "Supply interruptions, tanker schedules and quality alerts." },
  jobs:        { name: "Jobs & recruitment",  description: "Vacancies, results, interview and joining notices." },
  health:      { name: "Health",              description: "Vaccination drives, camps and public health advisories." },
  schemes:     { name: "Schemes & benefits",  description: "Welfare schemes, subsidies and application windows." },
  tenders:     { name: "Tenders",             description: "Open tenders, corrigenda and award of contract." }
};

/* Notice entries */
const NOTICES = [

  {
    id: "semester-exam-schedule",
    category: "students",
    title: "Revised timetable for the December semester examinations",
    department: "Board of Secondary Education",
    date: "2026-11-28",
    summary: "The examination start date has moved by one week. Download the revised subject-wise timetable.",
    body: [
      "The December semester examinations will now begin on 14 December 2026 instead of 7 December 2026.",
      "All other details — examination centres, reporting time and the list of permitted items — remain unchanged. Students must carry their admit card and a photo identity document to every paper.",
      "Practical examinations will be held in the week before the written papers. Centres will display the practical schedule on their notice boards.",
      "Students who have not yet collected their admit cards should contact their school office before 10 December 2026."
    ],
    file: "revised-exam-timetable.pdf"
  },

  {
    id: "nh-44-diversion",
    category: "roads",
    title: "Traffic diversion on the highway for bridge repair work",
    department: "Public Works Department",
    date: "2026-11-26",
    summary: "Heavy vehicles will be diverted for 12 days while the bridge deck is repaired.",
    body: [
      "Repair work on the bridge will begin on 3 December 2026 and is expected to finish on 15 December 2026.",
      "During this period, heavy vehicles must use the alternate route via the ring road. Light vehicles may use the service lane, where a single lane will remain open in each direction.",
      "The speed limit on the service lane is 30 km per hour. Overtaking and parking are not allowed.",
      "Commuters are advised to allow an extra 20 minutes for the journey and to follow the signs placed at both approaches."
    ],
    file: ""
  },

  {
    id: "power-shutdown-dec",
    category: "electricity",
    title: "Scheduled power shutdown for maintenance in four wards",
    department: "State Electricity Distribution Company",
    date: "2026-11-25",
    summary: "Supply will be stopped between 9 am and 2 pm on 6 December for transformer maintenance.",
    body: [
      "Supply will be temporarily stopped on 6 December 2026 from 9:00 am to 2:00 pm in Wards 4, 5, 7 and 9.",
      "The shutdown is needed to replace an ageing transformer and to trim tree branches touching the overhead lines.",
      "Hospitals and water pumping stations in these wards will receive supply from the backup feeder and should not be affected.",
      "If work finishes early, supply will be restored before 2:00 pm. Residents are requested not to touch any hanging wires and to report damage on the toll-free number."
    ],
    file: ""
  },

  {
    id: "water-supply-advisory",
    category: "water",
    title: "Water supply advisory: reduced pressure for three days",
    department: "Municipal Water Board",
    date: "2026-11-24",
    summary: "Low pressure expected while the main pipeline is cleaned. Tankers will be available on request.",
    body: [
      "Cleaning of the main distribution pipeline will take place from 2 to 4 December 2026. During these days, water pressure in the eastern zones will be lower than usual.",
      "Residents are advised to store water in advance and to use it carefully until normal supply resumes.",
      "Water tankers will be stationed at the community centre and the primary health centre. Requests can be made at the ward office.",
      "Supply is expected to return to normal on the morning of 5 December 2026."
    ],
    file: "water-tanker-schedule.pdf"
  },

  {
    id: "clerk-recruitment-2026",
    category: "jobs",
    title: "Recruitment for 320 clerk posts — online applications open",
    department: "Staff Selection Board",
    date: "2026-11-22",
    summary: "Applications are open until 20 December 2026. Written test in February.",
    body: [
      "Online applications are invited for 320 posts of junior clerk in various departments.",
      "The last date to apply is 20 December 2026. The application fee is waived for candidates from reserved categories and for applicants with disabilities.",
      "The written examination will be held in February 2027 at centres announced later on this website. The syllabus and the marking scheme are given in the official notification.",
      "Candidates should keep their registration number safe; it will be required for downloading the admit card."
    ],
    file: "clerk-recruitment-notification.pdf"
  },

  {
    id: "vaccination-camp",
    category: "health",
    title: "Free vaccination camp for children under five",
    department: "District Health Office",
    date: "2026-11-20",
    summary: "Camps at every primary health centre on the first three Sundays of December.",
    body: [
      "Free vaccination camps for children under five years will be held on 6, 13 and 20 December 2026.",
      "Camps will run from 9:00 am to 3:00 pm at all primary health centres and at the urban health post near the bus stand.",
      "Parents should bring the child's immunisation card. Children without a card will still be vaccinated; a new card will be issued at the camp.",
      "Do not bring a child who has a fever or is unwell. In that case, visit the health centre on any working day instead."
    ],
    file: ""
  },

  {
    id: "scholarship-window",
    category: "schemes",
    title: "Post-matric scholarship: last date extended to 31 December",
    department: "Department of Social Welfare",
    date: "2026-11-18",
    summary: "Students who could not apply earlier now have until the end of December.",
    body: [
      "The last date for submitting post-matric scholarship applications has been extended from 30 November to 31 December 2026.",
      "The extension applies to all categories covered under the scheme. Applications must be submitted through the state scholarship portal.",
      "Students whose applications are pending for want of a document should upload it before the new closing date. Incomplete applications will not be considered after that date.",
      "For help with the portal, contact the district welfare office on any working day between 10:00 am and 5:00 pm."
    ],
    file: ""
  },

  {
    id: "road-resurfacing-tender",
    category: "tenders",
    title: "Tender for resurfacing of eight internal roads",
    department: "Municipal Corporation",
    date: "2026-11-16",
    summary: "Bids due 18 December 2026. Tender documents available at the engineering office.",
    body: [
      "Sealed bids are invited from registered contractors for the resurfacing of eight internal roads in the central zone.",
      "Tender documents can be obtained from the engineering office on payment of the prescribed fee. Bids must be submitted by 3:00 pm on 18 December 2026 and will be opened the same day at 4:00 pm.",
      "Bidders must submit the required experience certificates and the earnest money deposit along with the bid.",
      "The corporation reserves the right to accept or reject any bid without giving reasons."
    ],
    file: "tender-document-eight-roads.pdf"
  },

  {
    id: "hostel-allotment",
    category: "students",
    title: "Hostel allotment list for the new academic session",
    department: "University Administration",
    date: "2026-11-14",
    summary: "First-round allotment published. Report to the hostel office by 10 December.",
    body: [
      "The first round of hostel allotment for the new academic session has been published.",
      "Selected students must report to the hostel office with their admission receipt and two photographs by 10 December 2026. Seats not claimed by that date will be released in the next round.",
      "Students on the waiting list will be informed by email as seats become available.",
      "Room rent for the full session must be paid at the time of reporting."
    ],
    file: "hostel-allotment-round-one.pdf"
  },

  {
    id: "street-light-repair",
    category: "roads",
    title: "Street light repair drive in the old town area",
    department: "Municipal Corporation",
    date: "2026-11-12",
    summary: "Faulty street lights will be repaired over two weeks. Report outages at the ward office.",
    body: [
      "A drive to repair defective street lights will run from 1 to 14 December 2026 in the old town area.",
      "Residents who notice a light that has been out for more than three days should report the pole number at their ward office or on the complaint line.",
      "Where a pole is damaged, replacement will take longer; those spots will be listed on the ward notice board.",
      "The drive will move street by street, starting from the market road."
    ],
    file: ""
  }

];
