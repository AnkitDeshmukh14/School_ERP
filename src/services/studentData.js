import { MOCK_USERS } from '../constants/roles';

const DEFAULT_STUDENTS = [
  { 
    id: 'stud-1', 
    name: 'Aryan Sharma', 
    rollNo: '10A01', 
    grade: 'Grade 10-A', 
    parentName: 'Rajesh Sharma', 
    email: 'aryan.sharma@school.com', 
    phone: '9876543210', 
    dob: '2010-05-14',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    joiningDate: '2022-09-01',
    address: 'Sector 62, Noida, UP, India'
  },
  { 
    id: 'stud-2', 
    name: 'Emily Watson', 
    rollNo: '10A02', 
    grade: 'Grade 10-A', 
    parentName: 'David Watson', 
    email: 'emily.watson@school.com', 
    phone: '9812345678', 
    dob: '2010-08-22',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    joiningDate: '2022-09-01',
    address: 'Park Avenue, New York, USA'
  },
  { 
    id: 'stud-3', 
    name: 'Kabir Mehta', 
    rollNo: '11B04', 
    grade: 'Grade 11-B', 
    parentName: 'Sanjay Mehta', 
    email: 'kabir.mehta@school.com', 
    phone: '9922883344', 
    dob: '2009-03-05',
    status: 'Suspended',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    joiningDate: '2023-09-01',
    address: 'DLF Phase 3, Gurgaon, India'
  },
  { 
    id: 'stud-4', 
    name: 'Chloe Jenkins', 
    rollNo: '09C12', 
    grade: 'Grade 9-C', 
    parentName: 'Sarah Jenkins', 
    email: 'chloe.j@school.com', 
    phone: '9788665544', 
    dob: '2011-11-30',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
    joiningDate: '2024-09-01',
    address: 'Colaba Causeway, Mumbai, India'
  },
  { 
    id: 'stud-5', 
    name: 'Lucas Dupont', 
    rollNo: '12A09', 
    grade: 'Grade 12-A', 
    parentName: 'Marc Dupont', 
    email: 'lucas.d@school.com', 
    phone: '9655443322', 
    dob: '2008-01-15',
    status: 'Graduated',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    joiningDate: '2021-09-01',
    address: 'Rue de la Paix, Paris, France'
  },
  { 
    id: 'stud-6', 
    name: 'Ananya Roy', 
    rollNo: '10B15', 
    grade: 'Grade 10-B', 
    parentName: 'Pradip Roy', 
    email: 'ananya.roy@school.com', 
    phone: '9544332211', 
    dob: '2010-04-25',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
    joiningDate: '2022-09-01',
    address: 'Salt Lake Sector 5, Kolkata, India'
  }
];

// Load initial state
const getStoredStudents = () => {
  const data = localStorage.getItem('erp_students');
  if (data) return JSON.parse(data);
  localStorage.setItem('erp_students', JSON.stringify(DEFAULT_STUDENTS));
  return DEFAULT_STUDENTS;
};

let currentStudents = getStoredStudents();

export const studentService = {
  getAll: () => {
    currentStudents = getStoredStudents();
    return currentStudents;
  },

  getById: (id) => {
    currentStudents = getStoredStudents();
    return currentStudents.find(s => s.id === id);
  },

  create: (student) => {
    currentStudents = getStoredStudents();
    const newStudent = {
      ...student,
      id: `stud-${Math.random().toString(36).substr(2, 9)}`,
      joiningDate: new Date().toISOString().split('T')[0],
      avatar: student.avatar || `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150`
    };
    currentStudents.push(newStudent);
    localStorage.setItem('erp_students', JSON.stringify(currentStudents));
    return newStudent;
  },

  update: (id, updatedData) => {
    currentStudents = getStoredStudents();
    currentStudents = currentStudents.map(s => 
      s.id === id ? { ...s, ...updatedData } : s
    );
    localStorage.setItem('erp_students', JSON.stringify(currentStudents));
    return currentStudents.find(s => s.id === id);
  },

  delete: (id) => {
    currentStudents = getStoredStudents();
    currentStudents = currentStudents.filter(s => s.id !== id);
    localStorage.setItem('erp_students', JSON.stringify(currentStudents));
    return true;
  },

  deleteBulk: (ids) => {
    currentStudents = getStoredStudents();
    currentStudents = currentStudents.filter(s => !ids.includes(s.id));
    localStorage.setItem('erp_students', JSON.stringify(currentStudents));
    return true;
  }
};
