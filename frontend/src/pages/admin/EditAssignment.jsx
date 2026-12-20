import { useNavigate, useParams } from "react-router";
import { createAssignment, getAssignment, updateAssignment } from "../../api/assignments.js";
import { listGroups } from "../../api/groups.js";
import AssignmentForm from "../../components/assignments/AssignmentForm.jsx";
import ErrorMessage from "../../components/ui/ErrorMessage.jsx";
import { useLoad } from "../../hooks/useLoad.js";

// Used for both creating and editing. There is no id in the URL for a new assignment.
export default function EditAssignment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useLoad(() => Promise.all([listGroups(), id && getAssignment(id)]));

  if (loading) return <p className="text-muted">Loading...</p>;
  if (error) return <ErrorMessage message={error} />;

  const [groups, assignment] = data;

  async function save(values) {
    await (id ? updateAssignment(id, values) : createAssignment(values));
    navigate("/admin/assignments");
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-4xl leading-tight font-extrabold tracking-tight">{id ? "Edit assignment" : "New assignment"}</h1>
      <AssignmentForm assignment={assignment} groups={groups} onSave={save} />
    </div>
  );
}
