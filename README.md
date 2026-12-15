
# Barangay Management System (UI only)

A front-end prototype built with React, React Router and Vite. It has no backend: all data is sample data in `src/data/mockData.js`, and actions such as approve, reject, publish and deactivate only change what is shown on screen.

# Members
1. John Dave L. Cordoto <br>
2. Aldrian Joshua Selda <br>
3. Jan Gilein Pernito <br>
4. Paule Jhana Roperos <br>
5. Mark Kerby Alcones <br>

## Run it

1. Install Node.js 18 or newer (https://nodejs.org, LTS)
2. Open a terminal in this folder
3. `npm install`
4. `npm run dev`
5. Open the link it prints (usually http://localhost:5173)

On the login page, choose **Resident** or **Admin** and click Login. There is no real authentication.

## Routes

| Path | Screen |
|---|---|
| `/` | Login |
| `/register` | Register |
| `/forgot-password` | Forgot password |
| `/dashboard` | Resident dashboard |
| `/profile` | My Profile |
| `/request-document` | Document Request form |
| `/my-requests` | Request Tracking |
| `/complaints` | Complaints (submit and track) |
| `/announcements` | Announcements |
| `/admin/dashboard` | Admin dashboard |
| `/admin/residents` | Resident Management |
| `/admin/requests` | Document Request Management |
| `/admin/approvals` | Document Approval |
| `/admin/complaints` | Complaint Management |
| `/admin/announcements` | Announcement Management |
| `/admin/reports` | Reports and Analytics |
| `/admin/staff` | Staff Management |

## Functional requirements checklist

Legend: `[x]` implemented in the UI, `[~]` partly implemented (see the note). File paths are inside `src/Pages/`.

### Resident side

#### 1. Dashboard (`/dashboard`, `Resident/Dashboard.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | Overview of resident account | Profile banner and the four summary cards at the top |
| [x] | Pending document requests | "Pending Document Requests" card |
| [x] | Upcoming appointments | "Upcoming Appointments" card |
| [x] | Recent announcements | "Recent Announcements" card |
| [x] | Recent notifications | "Recent Notifications" card |
| [x] | Quick access to barangay services | "Barangay Services" tiles |

#### 2. Registration and Login (`Resident/Register.jsx`, `Login.jsx`, `ForgotPassword.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | Create a resident account | `/register`, "Create account" button |
| [x] | Enter personal information during registration | Registration form (name, birthdate, sex, civil status, contact, address, purok) |
| [x] | Login using email/username and password | `/`, Login form |
| [x] | Forgot password interface | `/forgot-password` |
| [x] | Logout | "Logout" button at the bottom of the sidebar (`Layout/Sidebar.jsx`) |

#### 3. My Profile (`/profile`, `Resident/Profile.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | View personal information | "Personal Information" card |
| [x] | Edit personal information | "Edit information" button, then Save or Cancel |
| [x] | View contact details | "Contact Details" card |
| [x] | View household information | "Household Information" card |
| [x] | Change password | "Change Password" card |

#### 4. Document Requests (`/request-document`, `Resident/RequestDocument.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | Request Barangay Clearance | "Select a document" tiles |
| [x] | Request Certificate of Residency | "Select a document" tiles |
| [x] | Request Certificate of Indigency | "Select a document" tiles |
| [x] | Request Barangay ID | "Select a document" tiles |
| [x] | Select the purpose of the document | "Purpose" dropdown ("Others" asks you to specify) |
| [x] | Fill out the document request form | "Request form" card and "Summary" card |
| [x] | Select preferred pickup date | "Preferred pickup date" field |

#### 5. Request Tracking (`/my-requests`, `Resident/MyRequests.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | View submitted document requests | "Request History" table |
| [x] | View request reference number | "Reference" column and the detail panel title |
| [x] | Check request status | Status badge, progress bar, and status filter tabs |
| [x] | View request history | Table of all past and current requests, plus the detail panel |
| [x] | View rejection reasons | Red "Reason for rejection" box on rejected requests |

#### 6. Complaint Submission and Tracking (`/complaints`, `Resident/Complaints.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | Submit a new complaint | "Submit a Complaint" tab |
| [x] | Select complaint category | "Category" dropdown |
| [x] | Provide complaint description | "Description" field |
| [x] | Enter date and location of incident | "Date of incident" and "Location of incident" fields |
| [x] | View submitted complaints | "My Complaints" tab |
| [x] | Track complaint status | Status badge and four-step progress bar |
| [x] | View feedback or updates from staff | "Update from barangay staff" box on each complaint |

#### 7. Announcements (`/announcements`, `Resident/Announcements.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | View barangay announcements | Announcement cards |
| [x] | View upcoming barangay events | "Upcoming Events" card and the Events tab |
| [x] | View community programs | "Programs" tab |
| [x] | View emergency announcements | "Emergencies" tab (cards are highlighted) |
| [x] | View announcement details and dates | Date on each card and the "View details" button |

### Admin side

#### 1. Dashboard (`/admin/dashboard`, `Admin/AdminDashboard.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | Total registered residents | Summary card |
| [x] | Total pending document requests | Summary card |
| [x] | Total complaints received | Summary card |
| [x] | Total pending appointments | Summary card |
| [x] | Recent resident registrations | "Recent Resident Registrations" card |
| [x] | Recent complaints | "Recent Complaints" card |
| [x] | Recent system activities | "Recent System Activities" card |
| [x] | Quick access to management modules | "Quick Access" tiles |

#### 2. Resident Management (`/admin/residents`, `Admin/ResidentManagement.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | View all registered residents | Residents table |
| [x] | Search residents by name or ID | Search box above the table |
| [x] | Add new resident records | "Add resident" button and form |
| [x] | Edit resident information | "Edit" button on each row |
| [x] | View resident profiles | "View" button and "Resident Profile" panel |
| [x] | Delete or deactivate resident records (interface only) | "Deactivate" / "Activate" button |
| [x] | View household information | Household number and members in the profile panel (sample members) |

#### 3. Document Request Management (`/admin/requests`, `Admin/DocumentRequests.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | View all submitted document requests | Requests table |
| [x] | Search and filter requests | Search box, status dropdown, document type dropdown |
| [x] | View resident information and request details | "Request Details" panel |
| [x] | View requested document type | "Document" column |
| [x] | View request date and reference number | "Date" and "Reference" columns |
| [x] | Filter requests by status | Status dropdown |
| [x] | View request history | "History" section in the details panel |

#### 4. Document Approval (`/admin/approvals`, `Admin/DocumentApproval.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | Review submitted document requests | "Review" button and "Review" panel |
| [x] | Approve document requests | "Approve" button |
| [x] | Reject document requests | "Reject" button |
| [x] | Provide rejection reasons | "Reason for rejection" field shown after clicking Reject |
| [x] | Mark approved documents as Ready for Pickup | "Mark as Ready for Pickup" button |
| [x] | Mark released documents as Completed | "Mark as Completed (released)" button |
| [x] | View approved and rejected requests | "Approved" and "Rejected" tabs |

#### 5. Complaint Management (`/admin/complaints`, `Admin/ComplaintManagement.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | View all submitted complaints | Complaints table |
| [x] | View complaint details | Detail panel after clicking "Open" |
| [x] | Search and filter complaints | Search box and status dropdown |
| [x] | Categorize complaints | "Category" dropdown in the panel |
| [x] | Assign complaints to barangay staff | "Assign to" dropdown |
| [x] | Update complaint status | "Status" dropdown |
| [x] | Provide feedback or updates to residents | "Feedback to resident" field and "Save and notify resident" |
| [x] | View complaint history | "History" section in the panel |

#### 6. Announcement Management (`/admin/announcements`, `Admin/AnnouncementManagement.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | Create new announcements | "New Announcement" form |
| [x] | Edit existing announcements | "Edit" button on each item |
| [x] | Delete announcements | "Delete" button on each item |
| [x] | Publish announcements | "Publish" button |
| [x] | Set titles and descriptions | "Title" and "Description" fields |
| [x] | Set publication dates | "Publication date" field |
| [x] | Categorize announcements | "Category" dropdown (Events, Programs, Emergencies, General Notices) |

#### 7. Reports and Analytics (`/admin/reports`, `Admin/Reports.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | View total registered residents | Summary card |
| [x] | View population statistics | "Population Statistics by Purok" table |
| [x] | View document request statistics | "Document Requests" bar chart |
| [x] | View complaint statistics | "Complaints by Category" chart |
| [x] | View resolved and unresolved complaints | "Resolved vs Unresolved" bars |
| [~] | View monthly and yearly reports | Monthly / Yearly dropdown. The dropdown only changes the chart title; both views show the same sample data |
| [x] | Display statistics through charts and tables | Bar charts plus the population table |
| [x] | Generate or print reports (interface only) | "Print report" button |

#### 8. Staff Management (`/admin/staff`, `Admin/StaffManagement.jsx`)

| Done | Requirement | Screen / section |
|---|---|---|
| [x] | View registered barangay staff | Staff table |
| [x] | Add new staff accounts | "Add staff account" button and form |
| [~] | Edit staff information | Role can be edited inline in the table. Name and email editing is not included |
| [x] | Assign staff roles (Administrator, Secretary, Staff) | Role dropdown on each row |
| [x] | Activate or deactivate staff accounts | "Activate" / "Deactivate" button |
| [x] | View staff account details | "View" button and "Account Details" panel |

## Project structure

```
src/
  App.jsx                routes
  index.css              green and beige theme and shared styles
  data/mockData.js       all sample data
  components/            Field, PageHeader, StatCard, StatusBadge
  Layout/                Layout (placement) and Sidebar (appearance)
  Pages/Resident/        Login, Register, ForgotPassword, Dashboard, Profile,
                         RequestDocument, MyRequests, Complaints, Announcements
  Pages/Admin/           AdminDashboard, ResidentManagement, DocumentRequests,
                         DocumentApproval, ComplaintManagement,
                         AnnouncementManagement, Reports, StaffManagement
```
