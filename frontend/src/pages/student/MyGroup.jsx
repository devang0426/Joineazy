import { useEffect, useState } from "react";
import { getMyGroup } from "../../api/groups.js";
import CreateGroup from "../../components/groups/CreateGroup.jsx";
import GroupDetails from "../../components/groups/GroupDetails.jsx";
import ErrorMessage from "../../components/ui/ErrorMessage.jsx";

export default function MyGroup() {
  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyGroup()
      .then(setGroup)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-muted">Loading...</p>;
  if (error) return <ErrorMessage message={error} />;

  return group ? (
    <GroupDetails group={group} onChange={setGroup} />
  ) : (
    <CreateGroup onCreated={setGroup} />
  );
}
