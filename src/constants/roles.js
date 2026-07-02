export const ROLES = {
  ADMIN: 'Admin',
  PRINCIPAL: 'Principal',
  VICE_PRINCIPAL: 'Vice Principal',
  TEACHER: 'Teacher',
  STUDENT: 'Student',
  PARENT: 'Parent',
  RECEPTIONIST: 'Receptionist',
  HR: 'HR',
  ACCOUNTANT: 'Accountant',
  LIBRARIAN: 'Librarian',
  TRANSPORT_MANAGER: 'Transport Manager',
  HOSTEL_MANAGER: 'Hostel Manager',
  STAFF: 'Staff'
};

export const MOCK_USERS = [
  { id: '1', name: 'Dr. Ankit Sharma', email: 'admin@school.com', role: ROLES.ADMIN, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
  { id: '2', name: 'Dr. Sarah Jenkins', email: 'principal@school.com', role: ROLES.PRINCIPAL, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150' },
  { id: '3', name: 'Mr. James Carter', email: 'teacher@school.com', role: ROLES.TEACHER, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
  { id: '4', name: 'Aryan Sharma', email: 'student@school.com', role: ROLES.STUDENT, avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150' },
  { id: '5', name: 'Rajesh Sharma', email: 'parent@school.com', role: ROLES.PARENT, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
  { id: '6', name: 'Elena Rostova', email: 'accountant@school.com', role: ROLES.ACCOUNTANT, avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150' }
];
