import { 
  IoGridOutline, 
  IoPersonAddOutline, 
  IoPeopleOutline, 
  IoSchoolOutline, 
  IoCalendarOutline, 
  IoTimeOutline, 
  IoReaderOutline, 
  IoCardOutline, 
  IoLibraryOutline, 
  IoBusOutline, 
  IoBusinessOutline, 
  IoLayersOutline, 
  IoBriefcaseOutline, 
  IoReceiptOutline, 
  IoSettingsOutline,
  IoMegaphoneOutline,
  IoMailOutline,
  IoChatbubblesOutline,
  IoShieldCheckmarkOutline
} from 'react-icons/io5';
import { ROLES } from './roles';

export const SIDEBAR_ITEMS = [
  {
    title: 'Dashboard',
    path: '/dashboard',
    icon: IoGridOutline,
    roles: Object.values(ROLES) // All roles
  },
  {
    title: 'Admissions',
    path: '/admissions',
    icon: IoPersonAddOutline,
    roles: [ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.VICE_PRINCIPAL, ROLES.RECEPTIONIST]
  },
  {
    title: 'Students',
    path: '/students',
    icon: IoPeopleOutline,
    roles: [ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.VICE_PRINCIPAL, ROLES.TEACHER, ROLES.PARENT]
  },
  {
    title: 'Teachers',
    path: '/teachers',
    icon: IoSchoolOutline,
    roles: [ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.VICE_PRINCIPAL, ROLES.HR]
  },
  {
    title: 'Attendance',
    path: '/attendance',
    icon: IoCalendarOutline,
    roles: [ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.TEACHER, ROLES.STUDENT, ROLES.PARENT]
  },
  {
    title: 'Timetable',
    path: '/timetable',
    icon: IoTimeOutline,
    roles: [ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.TEACHER, ROLES.STUDENT, ROLES.PARENT]
  },
  {
    title: 'Homework',
    path: '/homework',
    icon: IoReaderOutline,
    roles: [ROLES.ADMIN, ROLES.TEACHER, ROLES.STUDENT, ROLES.PARENT]
  },
  {
    title: 'Fee Management',
    path: '/fees',
    icon: IoCardOutline,
    roles: [ROLES.ADMIN, ROLES.ACCOUNTANT, ROLES.PARENT]
  },
  {
    title: 'Library',
    path: '/library',
    icon: IoLibraryOutline,
    roles: [ROLES.ADMIN, ROLES.LIBRARIAN, ROLES.TEACHER, ROLES.STUDENT]
  },
  {
    title: 'Transport',
    path: '/transport',
    icon: IoBusOutline,
    roles: [ROLES.ADMIN, ROLES.TRANSPORT_MANAGER, ROLES.STUDENT, ROLES.PARENT]
  },
  {
    title: 'Hostel',
    path: '/hostel',
    icon: IoBusinessOutline,
    roles: [ROLES.ADMIN, ROLES.HOSTEL_MANAGER, ROLES.STUDENT]
  },
  {
    title: 'Inventory',
    path: '/inventory',
    icon: IoLayersOutline,
    roles: [ROLES.ADMIN, ROLES.ACCOUNTANT, ROLES.STAFF]
  },
  {
    title: 'HR & Employees',
    path: '/hr',
    icon: IoBriefcaseOutline,
    roles: [ROLES.ADMIN, ROLES.PRINCIPAL, ROLES.HR]
  },
  {
    title: 'Accounts',
    path: '/accounts',
    icon: IoReceiptOutline,
    roles: [ROLES.ADMIN, ROLES.ACCOUNTANT]
  },
  {
    title: 'Notice Board',
    path: '/notices',
    icon: IoMegaphoneOutline,
    roles: Object.values(ROLES)
  },
  {
    title: 'Settings',
    path: '/settings',
    icon: IoSettingsOutline,
    roles: [ROLES.ADMIN]
  }
];
