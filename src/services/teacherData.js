const DEFAULT_TEACHERS = [
  { 
    id: 'teach-1', 
    name: 'Mr. James Carter', 
    empId: 'EMP-2024-0012', 
    department: 'Mathematics', 
    designation: 'Senior Lecturer', 
    email: 'james.carter@school.com', 
    phone: '9876543210', 
    dob: '1985-04-12',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    joiningDate: '2020-08-15',
    address: 'Greenwood Apartments, Noida, India',
    salary: 4500
  },
  { 
    id: 'teach-2', 
    name: 'Dr. Sarah Jenkins', 
    empId: 'EMP-2024-0001', 
    department: 'Sciences', 
    designation: 'Principal & HOD', 
    email: 'sarah.j@school.com', 
    phone: '9812345678', 
    dob: '1978-09-22',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    joiningDate: '2015-05-10',
    address: 'Central Park South, New York, USA',
    salary: 7500
  },
  { 
    id: 'teach-3', 
    name: 'Mrs. Claire Vance', 
    empId: 'EMP-2024-0045', 
    department: 'Languages', 
    designation: 'Assistant Teacher', 
    email: 'claire.vance@school.com', 
    phone: '9922883344', 
    dob: '1990-11-05',
    status: 'On Leave',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    joiningDate: '2021-09-01',
    address: 'DLF Phase 2, Gurgaon, India',
    salary: 3200
  },
  { 
    id: 'teach-4', 
    name: 'Mr. Ryan Gosling', 
    empId: 'EMP-2024-0089', 
    department: 'Sciences', 
    designation: 'Lecturer', 
    email: 'ryan.g@school.com', 
    phone: '9788665544', 
    dob: '1988-11-12',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    joiningDate: '2023-01-10',
    address: 'Sunset Boulevard, Los Angeles, USA',
    salary: 4000
  },
  { 
    id: 'teach-5', 
    name: 'Mrs. Emily Blunt', 
    empId: 'EMP-2024-0102', 
    department: 'Humanities', 
    designation: 'Lecturer', 
    email: 'emily.b@school.com', 
    phone: '9655443322', 
    dob: '1987-02-23',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    joiningDate: '2022-06-01',
    address: 'Oxford Street, London, UK',
    salary: 4200
  }
];

const getStoredTeachers = () => {
  const data = localStorage.getItem('erp_teachers');
  if (data) return JSON.parse(data);
  localStorage.setItem('erp_teachers', JSON.stringify(DEFAULT_TEACHERS));
  return DEFAULT_TEACHERS;
};

let currentTeachers = getStoredTeachers();

export const teacherService = {
  getAll: () => {
    currentTeachers = getStoredTeachers();
    return currentTeachers;
  },

  getById: (id) => {
    currentTeachers = getStoredTeachers();
    return currentTeachers.find(t => t.id === id);
  },

  create: (teacher) => {
    // Let's load stored teachers.
    const stored = getStoredTeachers();
    const newTeacher = {
      ...teacher,
      id: `teach-${Math.random().toString(36).substr(2, 9)}`,
      joiningDate: new Date().toISOString().split('T')[0],
      avatar: teacher.avatar || `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150`,
      salary: Number(teacher.salary) || 3000
    };
    stored.push(newTeacher);
    localStorage.setItem('erp_teachers', JSON.stringify(stored));
    return newTeacher;
  },

  update: (id, updatedData) => {
    let stored = getStoredTeachers();
    stored = stored.map(t => 
      t.id === id ? { ...t, ...updatedData, salary: Number(updatedData.salary) || t.salary } : t
    );
    localStorage.setItem('erp_teachers', JSON.stringify(stored));
    return stored.find(t => t.id === id);
  },

  delete: (id) => {
    let stored = getStoredTeachers();
    stored = stored.filter(t => t.id !== id);
    localStorage.setItem('erp_teachers', JSON.stringify(stored));
    return true;
  },

  deleteBulk: (ids) => {
    let stored = getStoredTeachers();
    stored = stored.filter(t => !ids.includes(t.id));
    localStorage.setItem('erp_teachers', JSON.stringify(stored));
    return true;
  }
};
