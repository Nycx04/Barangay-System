// All sample data in one place. Replace with API calls later.
export const resident = {
  firstName: 'John Dave', middleName: 'Lagat', lastName: 'Cordoto', id: 'BRG-2026-00123',
  birthdate: '2006-07-04', sex: 'Male', civil: 'Single',
  email: 'johndavcordoto@email.com', contact: '0917 000 0000',
  address: 'Blk 5 Lot 12, Sampaguita St.', purok: 'Purok 3',
  householdNo: 'HH-0045', head: 'Kevin Cabarroguis',
  members: [
    { name: 'Kevin Cabarroguis', rel: 'Father (Household Head)' },
    { name: 'Ramon Tan', rel: 'Mother' },
    { name: 'John Dave Cordoto', rel: 'Self' },
    { name: 'Lance De Leon', rel: 'Brother' },
  ],
}

export const residentRequests = [
  { ref: 'REQ-0142', type: 'Barangay Clearance', purpose: 'Employment', date: 'Dec 6, 2026', pickup: 'Dec 18, 2026', status: 'Pending', reason: '' },
  { ref: 'REQ-0139', type: 'Certificate of Residency', purpose: 'School enrollment', date: 'Dec 4, 2026', pickup: 'Dec 17, 2026', status: 'Approved', reason: '' },
  { ref: 'REQ-0135', type: 'Certificate of Indigency', purpose: 'Medical assistance', date: 'Dec 2, 2026', pickup: 'Dec 16, 2026', status: 'Ready for Pickup', reason: '' },
  { ref: 'REQ-0121', type: 'Barangay ID', purpose: 'Others', date: 'Nov 20, 2026', pickup: 'Nov 28, 2026', status: 'Completed', reason: '' },
  { ref: 'REQ-0108', type: 'Barangay Clearance', purpose: 'Travel', date: 'Nov 5, 2026', pickup: 'Nov 12, 2026', status: 'Rejected', reason: 'The attached valid ID was unreadable. Please bring a clear government-issued ID and submit a new request.' },
]

export const residentComplaints = [
  { id: 'CMP-031', category: 'Noise', desc: 'Loud karaoke every night past 11 PM at the corner house.', date: 'Dec 3, 2026', location: 'Sampaguita St., Purok 3', status: 'In Progress', update: 'A barangay tanod visited the household and issued a verbal warning.' },
  { id: 'CMP-027', category: 'Garbage', desc: 'Uncollected garbage piled up beside the covered court.', date: 'Nov 22, 2026', location: 'Covered Court, Purok 2', status: 'Resolved', update: 'Garbage was collected and a regular pickup schedule was set.' },
  { id: 'CMP-019', category: 'Disputes', desc: 'Boundary dispute with a neighbor over a shared fence.', date: 'Nov 8, 2026', location: 'Blk 5, Purok 3', status: 'Under Review', update: 'Both parties will be invited for mediation.' },
]

export const announcements = [
  { id: 1, title: 'Typhoon advisory: preemptive evacuation', category: 'Emergencies', date: 'Dec 14, 2026', body: 'Residents in low-lying areas should proceed to the covered court evacuation center by 6:00 PM. Bring IDs, medicines, and essentials.' },
  { id: 2, title: 'Free medical and dental mission', category: 'Events', date: 'Dec 12, 2026', body: 'Barangay Hall, 8:00 AM to 3:00 PM. Bring a valid ID. Open to all residents.' },
  { id: 3, title: 'Garbage collection schedule update', category: 'General Notices', date: 'Dec 10, 2026', body: 'Collection moves to Tuesdays and Fridays starting next week. Please segregate waste.' },
  { id: 4, title: 'Livelihood training program', category: 'Programs', date: 'Dec 8, 2026', body: 'Free soap-making and food processing training for registered residents. Slots are limited.' },
  { id: 5, title: 'Barangay assembly on December 20', category: 'Events', date: 'Dec 7, 2026', body: 'All residents are invited to attend and share concerns with barangay officials.' },
]

export const appointments = [
  { day: '15', title: 'Mediation hearing', info: '2:00 PM, Barangay Hall, Room 2' },
  { day: '17', title: 'Pick up Certificate of Residency', info: '9:30 AM, Secretary window' },
]

export const notifications = [
  { id: 1, text: 'Your certificate is ready for pickup', info: 'REQ-0135 · 2 hours ago', unread: true },
  { id: 2, text: 'Request REQ-0139 was approved', info: 'Yesterday', unread: true },
  { id: 3, text: 'New announcement posted', info: 'Typhoon advisory · Dec 14', unread: false },
]

export const adminResidents = [
  { id: 'BRG-2026-00123', name: 'Maria Reyes Santos', purok: 'Purok 3', household: 'HH-0045', contact: '0917 000 0000', status: 'Active' },
  { id: 'BRG-2026-00124', name: 'Roberto Santos', purok: 'Purok 3', household: 'HH-0045', contact: '0917 000 0001', status: 'Active' },
  { id: 'BRG-2026-00131', name: 'Angelica Dela Cruz', purok: 'Purok 1', household: 'HH-0012', contact: '0918 000 0002', status: 'Active' },
  { id: 'BRG-2026-00140', name: 'Juan Bautista', purok: 'Purok 2', household: 'HH-0030', contact: '0919 000 0003', status: 'Active' },
  { id: 'BRG-2026-00152', name: 'Liza Mendoza', purok: 'Purok 4', household: 'HH-0061', contact: '0920 000 0004', status: 'Inactive' },
  { id: 'BRG-2026-00160', name: 'Carlo Ramos', purok: 'Purok 1', household: 'HH-0015', contact: '0921 000 0005', status: 'Active' },
]

export const adminRequests = [
  { ref: 'REQ-0145', resident: 'Angelica Dela Cruz', type: 'Barangay Clearance', purpose: 'Employment', date: 'Dec 8, 2026', status: 'Pending', reason: '' },
  { ref: 'REQ-0144', resident: 'Juan Bautista', type: 'Certificate of Indigency', purpose: 'Medical assistance', date: 'Dec 8, 2026', status: 'Pending', reason: '' },
  { ref: 'REQ-0142', resident: 'Maria Santos', type: 'Barangay Clearance', purpose: 'Employment', date: 'Dec 6, 2026', status: 'Pending', reason: '' },
  { ref: 'REQ-0139', resident: 'Maria Santos', type: 'Certificate of Residency', purpose: 'School enrollment', date: 'Dec 4, 2026', status: 'Approved', reason: '' },
  { ref: 'REQ-0135', resident: 'Carlo Ramos', type: 'Certificate of Indigency', purpose: 'Medical assistance', date: 'Dec 2, 2026', status: 'Ready for Pickup', reason: '' },
  { ref: 'REQ-0121', resident: 'Liza Mendoza', type: 'Barangay ID', purpose: 'Others', date: 'Nov 20, 2026', status: 'Completed', reason: '' },
  { ref: 'REQ-0108', resident: 'Juan Bautista', type: 'Barangay Clearance', purpose: 'Travel', date: 'Nov 5, 2026', status: 'Rejected', reason: 'Unreadable ID attachment.' },
]

export const staffList = [
  { id: 1, name: 'Elena Garcia', role: 'Administrator', email: 'elena@barangay.gov', status: 'Active' },
  { id: 2, name: 'Mario Villanueva', role: 'Secretary', email: 'mario@barangay.gov', status: 'Active' },
  { id: 3, name: 'Grace Aquino', role: 'Staff', email: 'grace@barangay.gov', status: 'Active' },
  { id: 4, name: 'Ramon Torres', role: 'Staff', email: 'ramon@barangay.gov', status: 'Inactive' },
]

export const adminComplaints = [
  { id: 'CMP-034', resident: 'Angelica Dela Cruz', category: 'Noise', desc: 'Loud music during late hours.', date: 'Dec 9, 2026', location: 'Purok 1', assigned: 'Unassigned', status: 'Pending', feedback: '' },
  { id: 'CMP-033', resident: 'Carlo Ramos', category: 'Garbage', desc: 'Overflowing bins near the market.', date: 'Dec 7, 2026', location: 'Public Market', assigned: 'Grace Aquino', status: 'Under Review', feedback: '' },
  { id: 'CMP-031', resident: 'Maria Santos', category: 'Noise', desc: 'Loud karaoke every night past 11 PM.', date: 'Dec 3, 2026', location: 'Sampaguita St.', assigned: 'Mario Villanueva', status: 'In Progress', feedback: 'Warning issued to the household.' },
  { id: 'CMP-027', resident: 'Maria Santos', category: 'Garbage', desc: 'Uncollected garbage beside the court.', date: 'Nov 22, 2026', location: 'Covered Court', assigned: 'Grace Aquino', status: 'Resolved', feedback: 'Collected and schedule set.' },
]

export const activities = [
  'Mario Villanueva approved REQ-0139',
  'Grace Aquino updated complaint CMP-033',
  'Elena Garcia published an announcement',
  'New resident registered: Carlo Ramos',
]

export const monthlyRequests = [
  { label: 'Jul', value: 42 }, { label: 'Aug', value: 55 }, { label: 'Sep', value: 48 },
  { label: 'Oct', value: 63 }, { label: 'Nov', value: 71 }, { label: 'Dec', value: 38 },
]
export const complaintsByCategory = [
  { label: 'Noise', value: 18 }, { label: 'Garbage', value: 12 }, { label: 'Disputes', value: 9 }, { label: 'Others', value: 3 },
]
export const populationByPurok = [
  { purok: 'Purok 1', residents: 312, households: 74 },
  { purok: 'Purok 2', residents: 288, households: 69 },
  { purok: 'Purok 3', residents: 346, households: 81 },
  { purok: 'Purok 4', residents: 302, households: 72 },
]
