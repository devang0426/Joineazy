import { Navigate, Route, Routes } from "react-router";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Welcome from "./components/Welcome.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import Landing from "./pages/Landing.jsx";
import Analytics from "./pages/professor/Analytics.jsx";
import AssignmentTracking from "./pages/professor/AssignmentTracking.jsx";
import CourseOverview from "./pages/professor/CourseOverview.jsx";
import Dashboard from "./pages/professor/Dashboard.jsx";
import EditAssignment from "./pages/professor/EditAssignment.jsx";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import AssignmentDetails from "./pages/student/AssignmentDetails.jsx";
import CourseDetails from "./pages/student/CourseDetails.jsx";
import Courses from "./pages/student/Courses.jsx";
import MyGroup from "./pages/student/MyGroup.jsx";

const homePages = { student: "/courses", professor: "/professor" };

export default function App() {
  const { user, loading, greeting } = useAuth();

  if (loading) return <p className="p-8 text-center text-muted">Loading...</p>;
  if (greeting) return <Welcome message={greeting} />;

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
          <Route path="/professor" element={<Dashboard />} />
          <Route path="/professor/courses/:id" element={<CourseOverview />} />
          <Route path="/professor/courses/:courseId/assignments/new" element={<EditAssignment />} />
          <Route path="/professor/assignments/:id" element={<AssignmentTracking />} />
          <Route path="/professor/assignments/:id/edit" element={<EditAssignment />} />
          <Route path="/professor/analytics" element={<Analytics />} />
          {/* Addresses from Round 1 */}
          <Route path="/admin/*" element={<Navigate to="/professor" replace />} />
        </Route>
      </Route>

      <Route path="*" element={home} />
    </Routes>
  );
}
