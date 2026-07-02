import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { ROLES } from '../../constants/roles';
import AdminDashboard from './AdminDashboard';
import TeacherDashboard from './TeacherDashboard';
import StudentDashboard from './StudentDashboard';
import ParentDashboard from './ParentDashboard';
import { Loader } from '../../components/ui/Loader';

export default function Dashboard() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader size="md" />
      </div>
    );
  }

  if (!user) return null;

  // Mount specific dashboard layout depending on role
  switch (user.role) {
    case ROLES.ADMIN:
    case ROLES.PRINCIPAL:
    case ROLES.VICE_PRINCIPAL:
      return <AdminDashboard />;
      
    case ROLES.TEACHER:
      return <TeacherDashboard />;
      
    case ROLES.STUDENT:
      return <StudentDashboard />;
      
    case ROLES.PARENT:
      return <ParentDashboard />;
      
    // Fallback dashboards for auxiliary staff roles
    case ROLES.ACCOUNTANT:
    case ROLES.HR:
    case ROLES.LIBRARIAN:
    case ROLES.TRANSPORT_MANAGER:
    case ROLES.HOSTEL_MANAGER:
    case ROLES.RECEPTIONIST:
    case ROLES.STAFF:
      // Auxiliary staff see the Admin Analytics board but with restricted permissions on edits
      return <AdminDashboard />;
      
    default:
      return <AdminDashboard />;
  }
}
