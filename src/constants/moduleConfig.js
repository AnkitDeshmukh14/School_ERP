import { IoPersonAddOutline, IoCalendarOutline, IoTimeOutline, IoReaderOutline, IoCardOutline, IoLibraryOutline, IoBusOutline, IoBusinessOutline, IoLayersOutline, IoBriefcaseOutline, IoReceiptOutline, IoMegaphoneOutline, IoSettingsOutline } from 'react-icons/io5';

export const MODULE_CONFIGS = {
  admissions: {
    title: 'Admissions Registry',
    icon: IoPersonAddOutline,
    stats: [
      { key: 'total', label: 'Total Applications', icon: IoPersonAddOutline, variant: 'glass' },
      { key: 'approved', label: 'Approved Adms', icon: IoPersonAddOutline, variant: 'success' },
      { key: 'pending', label: 'Pending Review', icon: IoPersonAddOutline, variant: 'warning' },
      { key: 'rejected', label: 'Rejected / Waitlist', icon: IoPersonAddOutline, variant: 'info' }
    ],
    chartType: 'line',
    chartTitle: 'Monthly Applications Recieved',
    chartData: [
      { name: 'Jan', value: 45 },
      { name: 'Feb', value: 62 },
      { name: 'Mar', value: 85 },
      { name: 'Apr', value: 120 },
      { name: 'May', value: 95 },
      { name: 'Jun', value: 140 }
    ],
    fields: [
      { name: 'applicantName', label: 'Applicant Name', type: 'text', required: true },
      { name: 'gradeApplied', label: 'Grade Applied', type: 'select', options: ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'], required: true },
      { name: 'guardianName', label: 'Guardian Name', type: 'text', required: true },
      { name: 'email', label: 'Email Address', type: 'email', required: true },
      { name: 'status', label: 'Admission Status', type: 'select', options: ['Pending', 'Approved', 'Rejected'], required: true }
    ],
    columns: [
      { key: 'applicantName', label: 'Applicant', sortable: true },
      { key: 'gradeApplied', label: 'Grade', sortable: true },
      { key: 'guardianName', label: 'Guardian', sortable: true },
      { key: 'email', label: 'Email' },
      { key: 'status', label: 'Status', sortable: true, badge: true }
    ],
    filters: [
      { label: 'Grade', key: 'gradeApplied', options: ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'] },
      { label: 'Status', key: 'status', options: ['Pending', 'Approved', 'Rejected'] }
    ],
    defaultSortKey: 'applicantName',
    mockData: [
      { id: 'adm-1', applicantName: 'Aditya Sen', gradeApplied: 'Grade 10', guardianName: 'Ramesh Sen', email: 'aditya@email.com', status: 'Approved' },
      { id: 'adm-2', applicantName: 'Emma Watson', gradeApplied: 'Grade 12', guardianName: 'David Watson', email: 'emma@email.com', status: 'Pending' },
      { id: 'adm-3', applicantName: 'Rahul Roy', gradeApplied: 'Grade 9', guardianName: 'Sanjay Roy', email: 'rahul@email.com', status: 'Rejected' },
      { id: 'adm-4', applicantName: 'Sophie Smith', gradeApplied: 'Grade 11', guardianName: 'John Smith', email: 'sophie@email.com', status: 'Approved' }
    ]
  },

  attendance: {
    title: 'Student Attendance Tracker',
    icon: IoCalendarOutline,
    stats: [
      { key: 'present', label: 'Present Students', icon: IoCalendarOutline, variant: 'success' },
      { key: 'absent', label: 'Absent Students', icon: IoCalendarOutline, variant: 'warning' },
      { key: 'late', label: 'Late Arrivals', icon: IoCalendarOutline, variant: 'info' }
    ],
    chartType: 'bar',
    chartTitle: 'Daily Attendance Trends (%)',
    chartData: [
      { name: 'Mon', value: 96 },
      { name: 'Tue', value: 94 },
      { name: 'Wed', value: 95 },
      { name: 'Thu', value: 92 },
      { name: 'Fri', value: 91 }
    ],
    fields: [
      { name: 'studentName', label: 'Student Name', type: 'text', required: true },
      { name: 'grade', label: 'Class Grade', type: 'select', options: ['Grade 9-A', 'Grade 10-A', 'Grade 11-A', 'Grade 12-A'], required: true },
      { name: 'date', label: 'Attendance Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Present', 'Absent', 'Late'], required: true }
    ],
    columns: [
      { key: 'studentName', label: 'Student', sortable: true },
      { key: 'grade', label: 'Grade', sortable: true },
      { key: 'date', label: 'Date', sortable: true },
      { key: 'status', label: 'Status', sortable: true, badge: true }
    ],
    filters: [
      { label: 'Grade', key: 'grade', options: ['Grade 9-A', 'Grade 10-A', 'Grade 11-A', 'Grade 12-A'] },
      { label: 'Status', key: 'status', options: ['Present', 'Absent', 'Late'] }
    ],
    defaultSortKey: 'studentName',
    mockData: [
      { id: 'att-1', studentName: 'Aryan Sharma', grade: 'Grade 10-A', date: '2026-06-26', status: 'Present' },
      { id: 'att-2', studentName: 'Emily Watson', grade: 'Grade 10-A', date: '2026-06-26', status: 'Present' },
      { id: 'att-3', studentName: 'Kabir Mehta', grade: 'Grade 11-A', date: '2026-06-26', status: 'Absent' },
      { id: 'att-4', studentName: 'Chloe Jenkins', grade: 'Grade 9-A', date: '2026-06-26', status: 'Late' }
    ]
  },

  timetable: {
    title: 'Period Timetables',
    icon: IoTimeOutline,
    stats: [
      { key: 'total', label: 'Total Periods', icon: IoTimeOutline, variant: 'glass' },
      { key: 'allocated', label: 'Allocated slots', icon: IoTimeOutline, variant: 'success' },
      { key: 'free', label: 'Free classrooms', icon: IoTimeOutline, variant: 'info' }
    ],
    chartType: 'bar',
    chartTitle: 'Allocated Hours per Grade',
    chartData: [
      { name: 'Grade 9', value: 30 },
      { name: 'Grade 10', value: 32 },
      { name: 'Grade 11', value: 35 },
      { name: 'Grade 12', value: 35 }
    ],
    fields: [
      { name: 'gradeClass', label: 'Class Section', type: 'select', options: ['Grade 9-A', 'Grade 10-A', 'Grade 11-A', 'Grade 12-A'], required: true },
      { name: 'subject', label: 'Subject Name', type: 'text', required: true },
      { name: 'teacher', label: 'Teacher Assigned', type: 'text', required: true },
      { name: 'timing', label: 'Lecture Time', type: 'text', required: true },
      { name: 'roomNo', label: 'Classroom Room No', type: 'text', required: true }
    ],
    columns: [
      { key: 'gradeClass', label: 'Class Section', sortable: true },
      { key: 'subject', label: 'Subject', sortable: true },
      { key: 'teacher', label: 'Teacher', sortable: true },
      { key: 'timing', label: 'Timings' },
      { key: 'roomNo', label: 'Room No', sortable: true }
    ],
    filters: [
      { label: 'Class', key: 'gradeClass', options: ['Grade 9-A', 'Grade 10-A', 'Grade 11-A', 'Grade 12-A'] }
    ],
    defaultSortKey: 'gradeClass',
    mockData: [
      { id: 'tt-1', gradeClass: 'Grade 10-A', subject: 'Advanced Calculus', teacher: 'Mr. James Carter', timing: '09:00 AM - 09:55 AM', roomNo: 'Room 302' },
      { id: 'tt-2', gradeClass: 'Grade 12-A', subject: 'Chemistry Lab', teacher: 'Dr. Sarah Jenkins', timing: '10:00 AM - 10:55 AM', roomNo: 'Lab 2' },
      { id: 'tt-3', gradeClass: 'Grade 11-A', subject: 'Geometry Advanced', teacher: 'Mrs. Claire Vance', timing: '01:30 PM - 02:25 PM', roomNo: 'Room 401' }
    ]
  },

  homework: {
    title: 'Homework & Tasks',
    icon: IoReaderOutline,
    stats: [
      { key: 'total', label: 'Total Homework', icon: IoReaderOutline, variant: 'glass' },
      { key: 'pending', label: 'Pending Submission', icon: IoReaderOutline, variant: 'warning' },
      { key: 'checked', label: 'Graded & Checked', icon: IoReaderOutline, variant: 'success' }
    ],
    chartType: 'line',
    chartTitle: 'Monthly Homework Submissions',
    chartData: [
      { name: 'Jan', value: 120 },
      { name: 'Feb', value: 140 },
      { name: 'Mar', value: 165 },
      { name: 'Apr', value: 180 },
      { name: 'May', value: 195 }
    ],
    fields: [
      { name: 'title', label: 'Homework Title', type: 'text', required: true },
      { name: 'subject', label: 'Subject Name', type: 'text', required: true },
      { name: 'gradeClass', label: 'Class Section', type: 'select', options: ['Grade 9-A', 'Grade 10-A', 'Grade 11-A', 'Grade 12-A'], required: true },
      { name: 'dueDate', label: 'Submission Due Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Checked'], required: true }
    ],
    columns: [
      { key: 'title', label: 'Title', sortable: true },
      { key: 'subject', label: 'Subject', sortable: true },
      { key: 'gradeClass', label: 'Class Section', sortable: true },
      { key: 'dueDate', label: 'Due Date', sortable: true },
      { key: 'status', label: 'Status', sortable: true, badge: true }
    ],
    filters: [
      { label: 'Class', key: 'gradeClass', options: ['Grade 9-A', 'Grade 10-A', 'Grade 11-A', 'Grade 12-A'] },
      { label: 'Status', key: 'status', options: ['Pending', 'Checked'] }
    ],
    defaultSortKey: 'dueDate',
    mockData: [
      { id: 'hw-1', title: 'Exercise 12B - Integration Limits', subject: 'Mathematics', gradeClass: 'Grade 10-A', dueDate: '2026-06-27', status: 'Pending' },
      { id: 'hw-2', title: 'Lab report - Acid-Base titration curves', subject: 'Chemistry', gradeClass: 'Grade 10-A', dueDate: '2026-06-29', status: 'Pending' },
      { id: 'hw-3', title: 'Essay - Shakespeare character analysis', subject: 'English', gradeClass: 'Grade 11-A', dueDate: '2026-06-25', status: 'Checked' }
    ]
  },

  fees: {
    title: 'School Fee Billing Ledger',
    icon: IoCardOutline,
    stats: [
      { key: 'total', label: 'Total Invoiced', icon: IoCardOutline, variant: 'glass' },
      { key: 'collected', label: 'Fees Collected', icon: IoCardOutline, variant: 'success' },
      { key: 'pending', label: 'Outstanding Balance', icon: IoCardOutline, variant: 'warning' }
    ],
    chartType: 'area',
    chartTitle: 'Fee Collections vs Targets (₹)',
    chartData: [
      { name: 'Jan', target: 40000, value: 38000 },
      { name: 'Feb', target: 45000, value: 42000 },
      { name: 'Mar', target: 50000, value: 49000 },
      { name: 'Apr', target: 48000, value: 47000 },
      { name: 'May', target: 52000, value: 51000 }
    ],
    fields: [
      { name: 'studentName', label: 'Student Name', type: 'text', required: true },
      { name: 'feeType', label: 'Fee Category', type: 'select', options: ['Tuition Fee', 'Bus Fee', 'Exam Fee', 'Hostel Fee'], required: true },
      { name: 'amount', label: 'Billing Amount (₹)', type: 'number', required: true },
      { name: 'dueDate', label: 'Payment Due Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Paid', 'Unpaid', 'Overdue'], required: true }
    ],
    columns: [
      { key: 'studentName', label: 'Student', sortable: true },
      { key: 'feeType', label: 'Category', sortable: true },
      { key: 'amount', label: 'Amount (₹)', sortable: true, render: (val) => `₹${val}` },
      { key: 'dueDate', label: 'Due Date', sortable: true },
      { key: 'status', label: 'Status', sortable: true, badge: true }
    ],
    filters: [
      { label: 'Category', key: 'feeType', options: ['Tuition Fee', 'Bus Fee', 'Exam Fee', 'Hostel Fee'] },
      { label: 'Status', key: 'status', options: ['Paid', 'Unpaid', 'Overdue'] }
    ],
    defaultSortKey: 'dueDate',
    mockData: [
      { id: 'fee-1', studentName: 'Aryan Sharma', feeType: 'Tuition Fee', amount: 1200, dueDate: '2026-07-01', status: 'Unpaid' },
      { id: 'fee-2', studentName: 'Emily Watson', feeType: 'Tuition Fee', amount: 1200, dueDate: '2026-06-15', status: 'Paid' },
      { id: 'fee-3', studentName: 'Lucas Dupont', feeType: 'Hostel Fee', amount: 800, dueDate: '2026-06-10', status: 'Overdue' }
    ]
  },

  library: {
    title: 'Library Registry',
    icon: IoLibraryOutline,
    stats: [
      { key: 'total', label: 'Total Catalog Books', icon: IoLibraryOutline, variant: 'glass' },
      { key: 'issued', label: 'Books On Loan', icon: IoLibraryOutline, variant: 'info' },
      { key: 'available', label: 'Available Copies', icon: IoLibraryOutline, variant: 'success' }
    ],
    chartType: 'bar',
    chartTitle: 'Book Inventory by Category',
    chartData: [
      { name: 'Science', value: 120 },
      { name: 'Maths', value: 85 },
      { name: 'History', value: 65 },
      { name: 'Lit', value: 110 }
    ],
    fields: [
      { name: 'title', label: 'Book Title', type: 'text', required: true },
      { name: 'author', label: 'Author Name', type: 'text', required: true },
      { name: 'isbn', label: 'ISBN Code', type: 'text', required: true },
      { name: 'quantity', label: 'Quantity Copies', type: 'number', required: true },
      { name: 'location', label: 'Shelf Location', type: 'text', required: true }
    ],
    columns: [
      { key: 'title', label: 'Book Title', sortable: true },
      { key: 'author', label: 'Author', sortable: true },
      { key: 'isbn', label: 'ISBN' },
      { key: 'quantity', label: 'Stock Copies', sortable: true },
      { key: 'location', label: 'Shelf Location', sortable: true }
    ],
    filters: [],
    defaultSortKey: 'title',
    mockData: [
      { id: 'lib-1', title: 'Introduction to Quantum Physics', author: 'Dr. Richard Feynman', isbn: '978-0131103627', quantity: 6, location: 'Shelf A-4' },
      { id: 'lib-2', title: 'Organic Chemistry Vol II', author: 'Paula Y. Bruice', isbn: '978-0321803221', quantity: 4, location: 'Shelf B-2' },
      { id: 'lib-3', title: 'A Brief History of Time', author: 'Stephen Hawking', isbn: '978-0553380163', quantity: 12, location: 'Shelf D-1' }
    ]
  },

  transport: {
    title: 'Transport Routes & Fleet',
    icon: IoBusOutline,
    stats: [
      { key: 'routes', label: 'Active Routes', icon: IoBusOutline, variant: 'glass' },
      { key: 'vehicles', label: 'Operational Buses', icon: IoBusOutline, variant: 'success' },
      { key: 'gps', label: 'GPS Connected', icon: IoBusOutline, variant: 'info' }
    ],
    chartType: 'line',
    chartTitle: 'Route Occupancy Rates (%)',
    chartData: [
      { name: 'Route A', value: 85 },
      { name: 'Route B', value: 92 },
      { name: 'Route C', value: 76 },
      { name: 'Route D', value: 88 }
    ],
    fields: [
      { name: 'routeName', label: 'Bus Route Name', type: 'text', required: true },
      { name: 'vehicleNo', label: 'Bus License Plate', type: 'text', required: true },
      { name: 'driverName', label: 'Driver Assigned Name', type: 'text', required: true },
      { name: 'contactNo', label: 'Driver Phone Contact', type: 'text', required: true },
      { name: 'status', label: 'SLA Status', type: 'select', options: ['Active', 'In Maintenance'], required: true }
    ],
    columns: [
      { key: 'routeName', label: 'Route Name', sortable: true },
      { key: 'vehicleNo', label: 'Bus Number', sortable: true },
      { key: 'driverName', label: 'Driver Name', sortable: true },
      { key: 'contactNo', label: 'Contact Phone' },
      { key: 'status', label: 'Status', sortable: true, badge: true }
    ],
    filters: [
      { label: 'Status', key: 'status', options: ['Active', 'In Maintenance'] }
    ],
    defaultSortKey: 'routeName',
    mockData: [
      { id: 'tr-1', routeName: 'Sector 62 to Campus', vehicleNo: 'DL-1PB-4902', driverName: 'Satish Kumar', contactNo: '9812902812', status: 'Active' },
      { id: 'tr-2', routeName: 'Rajouri Garden to Campus', vehicleNo: 'DL-1PB-8711', driverName: 'Manpreet Singh', contactNo: '9711827110', status: 'Active' },
      { id: 'tr-3', routeName: 'Dwarka Block C to Campus', vehicleNo: 'DL-1PB-8540', driverName: 'Harish Rawat', contactNo: '9655829102', status: 'In Maintenance' }
    ]
  },

  hostel: {
    title: 'Hostel Lodging Directory',
    icon: IoBusinessOutline,
    stats: [
      { key: 'rooms', label: 'Total Dorm Rooms', icon: IoBusinessOutline, variant: 'glass' },
      { key: 'beds', label: 'Beds Occupied', icon: IoBusinessOutline, variant: 'success' },
      { key: 'available', label: 'Available Beds', icon: IoBusinessOutline, variant: 'info' }
    ],
    chartType: 'bar',
    chartTitle: 'Occupancy by Hostel Block',
    chartData: [
      { name: 'Block A (Boys)', value: 85 },
      { name: 'Block B (Girls)', value: 92 },
      { name: 'Block C (Junior)', value: 64 }
    ],
    fields: [
      { name: 'roomNo', label: 'Dorm Room Number', type: 'text', required: true },
      { name: 'hostelWing', label: 'Hostel Building Block', type: 'select', options: ['Block A (Boys)', 'Block B (Girls)', 'Block C (Junior)'], required: true },
      { name: 'capacity', label: 'Total Bed Capacity', type: 'number', required: true },
      { name: 'occupied', label: 'Occupied Beds', type: 'number', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Full', 'Available'], required: true }
    ],
    columns: [
      { key: 'roomNo', label: 'Room No', sortable: true },
      { key: 'hostelWing', label: 'Hostel Wing', sortable: true },
      { key: 'capacity', label: 'Bed Capacity', sortable: true },
      { key: 'occupied', label: 'Occupied Beds', sortable: true },
      { key: 'status', label: 'Status', sortable: true, badge: true }
    ],
    filters: [
      { label: 'Wing', key: 'hostelWing', options: ['Block A (Boys)', 'Block B (Girls)', 'Block C (Junior)'] },
      { label: 'Status', key: 'status', options: ['Full', 'Available'] }
    ],
    defaultSortKey: 'roomNo',
    mockData: [
      { id: 'hst-1', roomNo: 'Dorm-102', hostelWing: 'Block A (Boys)', capacity: 4, occupied: 4, status: 'Full' },
      { id: 'hst-2', roomNo: 'Dorm-205', hostelWing: 'Block B (Girls)', capacity: 4, occupied: 2, status: 'Available' },
      { id: 'hst-3', roomNo: 'Dorm-310', hostelWing: 'Block C (Junior)', capacity: 2, occupied: 1, status: 'Available' }
    ]
  },

  inventory: {
    title: 'Inventory & Supplies',
    icon: IoLayersOutline,
    stats: [
      { key: 'total', label: 'Stock Categories', icon: IoLayersOutline, variant: 'glass' },
      { key: 'low', label: 'Low Stock Alerts', icon: IoLayersOutline, variant: 'warning' },
      { key: 'purchase', label: 'Pending POs', icon: IoLayersOutline, variant: 'info' }
    ],
    chartType: 'bar',
    chartTitle: 'Asset Value by Category (₹)',
    chartData: [
      { name: 'Stationery', value: 8500 },
      { name: 'Labs', value: 24000 },
      { name: 'IT Equip', value: 45000 },
      { name: 'Sports', value: 6200 }
    ],
    fields: [
      { name: 'itemName', label: 'Inventory Item Name', type: 'text', required: true },
      { name: 'category', label: 'Supply Category', type: 'select', options: ['Stationery', 'Labs & Chemicals', 'IT Equipments', 'Sports Gear'], required: true },
      { name: 'stockLevel', label: 'Available Stock Quantity', type: 'number', required: true },
      { name: 'unitCost', label: 'Unit Cost (₹)', type: 'number', required: true },
      { name: 'supplier', label: 'Supplier Vendor', type: 'text', required: true }
    ],
    columns: [
      { key: 'itemName', label: 'Item Name', sortable: true },
      { key: 'category', label: 'Category', sortable: true },
      { key: 'stockLevel', label: 'Stock Qty', sortable: true },
      { key: 'unitCost', label: 'Unit Cost (₹)', sortable: true, render: (val) => `₹${val}` },
      { key: 'supplier', label: 'Supplier', sortable: true }
    ],
    filters: [
      { label: 'Category', key: 'category', options: ['Stationery', 'Labs & Chemicals', 'IT Equipments', 'Sports Gear'] }
    ],
    defaultSortKey: 'itemName',
    mockData: [
      { id: 'inv-1', itemName: 'A4 Printing Sheets (Boxes)', category: 'Stationery', stockLevel: 45, unitCost: 15, supplier: 'Ankit Paper Corp' },
      { id: 'inv-2', itemName: 'Hydrochloric Acid 1L (Bottles)', category: 'Labs & Chemicals', stockLevel: 8, unitCost: 35, supplier: 'Bhatia Chem Distributors' },
      { id: 'inv-3', itemName: 'Dell Optiplex Desktops', category: 'IT Equipments', stockLevel: 4, unitCost: 650, supplier: 'Dell Enterprise India' }
    ]
  },

  hr: {
    title: 'HR & Auxiliary Staff Registry',
    icon: IoBriefcaseOutline,
    stats: [
      { key: 'total', label: 'Total Employees', icon: IoBriefcaseOutline, variant: 'glass' },
      { key: 'active', label: 'Active Employees', icon: IoBriefcaseOutline, variant: 'success' },
      { key: 'leave', label: 'On Vacation / Leave', icon: IoBriefcaseOutline, variant: 'warning' }
    ],
    chartType: 'bar',
    chartTitle: 'Headcount by Department',
    chartData: [
      { name: 'Admin Staff', value: 8 },
      { name: 'Security', value: 12 },
      { name: 'Finance', value: 4 },
      { name: 'Maintenance', value: 15 }
    ],
    fields: [
      { name: 'empName', label: 'Staff Member Name', type: 'text', required: true },
      { name: 'department', label: 'Department Section', type: 'select', options: ['Security Force', 'Academic Office', 'Accounts & Finance', 'Estate & Maintenance'], required: true },
      { name: 'designation', label: 'Designation Role', type: 'text', required: true },
      { name: 'email', label: 'Email Address', type: 'email', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Active', 'On Leave'], required: true }
    ],
    columns: [
      { key: 'empName', label: 'Staff Name', sortable: true },
      { key: 'department', label: 'Department', sortable: true },
      { key: 'designation', label: 'Designation', sortable: true },
      { key: 'email', label: 'Email' },
      { key: 'status', label: 'Status', sortable: true, badge: true }
    ],
    filters: [
      { label: 'Department', key: 'department', options: ['Security Force', 'Academic Office', 'Accounts & Finance', 'Estate & Maintenance'] },
      { label: 'Status', key: 'status', options: ['Active', 'On Leave'] }
    ],
    defaultSortKey: 'empName',
    mockData: [
      { id: 'emp-1', empName: 'Ramesh Singh', department: 'Security Force', designation: 'Head Guard', email: 'ramesh.s@school.com', status: 'Active' },
      { id: 'emp-2', empName: 'Elena Rostova', department: 'Accounts & Finance', designation: 'Chief Accountant', email: 'elena.r@school.com', status: 'Active' },
      { id: 'emp-3', empName: 'Suraj Rawat', department: 'Estate & Maintenance', designation: 'Facility Assistant', email: 'suraj.r@school.com', status: 'On Leave' }
    ]
  },

  accounts: {
    title: 'School Financial Accounts Ledger',
    icon: IoReceiptOutline,
    stats: [
      { key: 'revenue', label: 'School Income (₹)', icon: IoReceiptOutline, variant: 'success' },
      { key: 'expenses', label: 'Operational Expenses (₹)', icon: IoReceiptOutline, variant: 'warning' },
      { key: 'profit', label: 'Net Profit Margin (₹)', icon: IoReceiptOutline, variant: 'info' }
    ],
    chartType: 'area',
    chartTitle: 'Monthly Income vs Expenditure (₹)',
    chartData: [
      { name: 'Jan', target: 12000, value: 8500 }, // target = income, value = expense
      { name: 'Feb', target: 15000, value: 9200 },
      { name: 'Mar', target: 18000, value: 11000 },
      { name: 'Apr', target: 14000, value: 10500 },
      { name: 'May', target: 21000, value: 12400 }
    ],
    fields: [
      { name: 'title', label: 'Transaction Description', type: 'text', required: true },
      { name: 'type', label: 'Transaction Type', type: 'select', options: ['Income', 'Expense'], required: true },
      { name: 'amount', label: 'Total Amount (₹)', type: 'number', required: true },
      { name: 'date', label: 'Transaction Date', type: 'date', required: true },
      { name: 'category', label: 'Category Ledger', type: 'select', options: ['Fee Collection', 'Salary Payouts', 'Bills & Utility', 'Supplies Purchase'], required: true }
    ],
    columns: [
      { key: 'title', label: 'Description', sortable: true },
      { key: 'type', label: 'Type', sortable: true, badge: true },
      { key: 'amount', label: 'Amount (₹)', sortable: true, render: (val) => `₹${val}` },
      { key: 'date', label: 'Date', sortable: true },
      { key: 'category', label: 'Ledger Category', sortable: true }
    ],
    filters: [
      { label: 'Type', key: 'type', options: ['Income', 'Expense'] },
      { label: 'Category', key: 'category', options: ['Fee Collection', 'Salary Payouts', 'Bills & Utility', 'Supplies Purchase'] }
    ],
    defaultSortKey: 'date',
    mockData: [
      { id: 'acc-1', title: 'Q3 Tuition Fees Batch Collection', type: 'Income', amount: 24500, date: '2026-06-05', category: 'Fee Collection' },
      { id: 'acc-2', title: 'June Faculty Salaries Payout', type: 'Expense', amount: 15200, date: '2026-06-01', category: 'Salary Payouts' },
      { id: 'acc-3', title: 'Science Lab Glassware Purchase', type: 'Expense', amount: 840, date: '2026-06-12', category: 'Supplies Purchase' }
    ]
  },

  notices: {
    title: 'School Notice Board',
    icon: IoMegaphoneOutline,
    stats: [
      { key: 'active', label: 'Active Circulars', icon: IoMegaphoneOutline, variant: 'glass' },
      { key: 'teachers', label: 'Staff Notices', icon: IoMegaphoneOutline, variant: 'info' },
      { key: 'students', label: 'Student Notices', icon: IoMegaphoneOutline, variant: 'success' }
    ],
    chartType: 'bar',
    chartTitle: 'Notices Released by Audience',
    chartData: [
      { name: 'All', value: 12 },
      { name: 'Teachers', value: 8 },
      { name: 'Students', value: 15 },
      { name: 'Parents', value: 9 }
    ],
    fields: [
      { name: 'title', label: 'Notice Title Header', type: 'text', required: true },
      { name: 'postedDate', label: 'Posting Date', type: 'date', required: true },
      { name: 'audience', label: 'Target Audience Group', type: 'select', options: ['All Groups', 'Teachers Only', 'Students & Parents'], required: true },
      { name: 'priority', label: 'Urgency Priority', type: 'select', options: ['Normal', 'High Urgency'], required: true },
      { name: 'content', label: 'Detailed Notice Content', type: 'textarea', required: true }
    ],
    columns: [
      { key: 'title', label: 'Notice Header', sortable: true },
      { key: 'postedDate', label: 'Date Posted', sortable: true },
      { key: 'audience', label: 'Audience Group', sortable: true },
      { key: 'priority', label: 'Urgency Level', sortable: true, badge: true }
    ],
    filters: [
      { label: 'Audience', key: 'audience', options: ['All Groups', 'Teachers Only', 'Students & Parents'] },
      { label: 'Urgency', key: 'priority', options: ['Normal', 'High Urgency'] }
    ],
    defaultSortKey: 'postedDate',
    mockData: [
      { id: 'ntc-1', title: 'Summer Midterm Vacation Schedules', postedDate: '2026-06-25', audience: 'All Groups', priority: 'High Urgency', content: 'School campus will remain closed from July 15th to July 30th for summer vacation recess.' },
      { id: 'ntc-2', title: 'HOD Academic Curriculum Review Meeting', postedDate: '2026-06-24', audience: 'Teachers Only', priority: 'Normal', content: 'A curriculum audit meeting is scheduled in HOD cabin on Friday to finalize midterm logs.' },
      { id: 'ntc-3', title: 'Quarterly Physics Exam Syllabus Out', postedDate: '2026-06-22', audience: 'Students & Parents', priority: 'Normal', content: 'Physics chapter 1-4 formulas guidelines are posted in respective class dashboards.' }
    ]
  },

  settings: {
    title: 'ERP System Settings',
    icon: IoSettingsOutline,
    stats: [
      { key: 'total', label: 'Configuration keys', icon: IoSettingsOutline, variant: 'glass' },
      { key: 'active', label: 'Active Parameters', icon: IoSettingsOutline, variant: 'success' }
    ],
    fields: [
      { name: 'configKey', label: 'Setting Parameter Key', type: 'text', required: true },
      { name: 'configVal', label: 'Setting Value', type: 'text', required: true },
      { name: 'category', label: 'Category Group', type: 'select', options: ['General', 'Security', 'Database', 'Mail Server'], required: true },
      { name: 'updatedBy', label: 'Modified By Administrator', type: 'text', required: true }
    ],
    columns: [
      { key: 'configKey', label: 'Parameter Key', sortable: true },
      { key: 'configVal', label: 'Configured Value', sortable: true },
      { key: 'category', label: 'Category Group', sortable: true },
      { key: 'updatedBy', label: 'Last Modified By', sortable: true }
    ],
    filters: [
      { label: 'Category', key: 'category', options: ['General', 'Security', 'Database', 'Mail Server'] }
    ],
    defaultSortKey: 'configKey',
    mockData: [
      { id: 'cfg-1', configKey: 'School Brand Title', configVal: 'EduLink Primary School', category: 'General', updatedBy: 'Dr. Ankit Sharma' },
      { id: 'cfg-2', configKey: 'SMTP SSL Port', configVal: '465', category: 'Mail Server', updatedBy: 'Elena Rostova' },
      { id: 'cfg-3', configKey: 'DB Automatic Backup', configVal: 'Enabled (Daily at 02:00)', category: 'Database', updatedBy: 'Dr. Ankit Sharma' }
    ]
  }
};
