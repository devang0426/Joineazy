import { Navigate, Route, Routes } from "react-router";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import Analytics from "./pages/admin/Analytics.jsx";
import AssignmentTracking from "./pages/admin/AssignmentTracking.jsx";
import EditAssignment from "./pages/admin/EditAssignment.jsx";
import ManageAssignments from "./pages/admin/ManageAssignments.jsx";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import AssignmentDetails from "./pages/student/AssignmentDetails.jsx";
import CourseDetails from "./pages/student/CourseDetails.jsx";
import Courses from "./pages/student/Courses.jsx";
import MyGroup from "./pages/student/MyGroup.jsx";

const homePages = { student: "/courses", professor: "/admin/assignments" };

export default function App() {
  const { user, loading } = useAuth();

  if (loading) return <p className="p-8 text-center text-muted">Loading...</p>;

  const home = <Navigate to={user ? homePages[user.role] : "/"} replace />;

  return (
    <Routes>
      <Route path="/" element={user ? home : <Landing />} />
      <Route path="/login" element={user ? home : <Login />} />
      <Route path="/register" element={user ? home : <Register />} />

      <Route element={<ProtectedRoute role="student" />}>
        <Route element={<Layout />}>
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/courses/:id/group" element={<MyGroup />} />
          <Route path="/assignments/:id" element={<AssignmentDetails />} />
          {/* Addresses from Round 1, before courses existed */}
          <Route path="/assignments" element={<Navigate to="/courses" replace />} />
          <Route path="/group" element={<Navigate to="/courses" replace />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute role="professor" />}>
        <Route element={<Layout />}>
          <Route path="/admin/assignments" element={<ManageAssignments />} />
          <Route path="/admin/assignments/new" element={<EditAssignment />} />
          <Route path="/admin/assignments/:id" element={<AssignmentTracking />} />
          <Route path="/admin/assignments/:id/edit" element={<EditAssignment />} />
          <Route path="/admin/analytics" element={<Analytics />} />
        </Route>
      </Route>

      <Route path="*" element={home} />
    </Routes>
  );
}
