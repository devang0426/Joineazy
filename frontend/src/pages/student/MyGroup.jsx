import { getMyGroup } from "../../api/groups.js";
import CreateGroup from "../../components/groups/CreateGroup.jsx";
import GroupDetails from "../../components/groups/GroupDetails.jsx";
import ErrorMessage from "../../components/ui/ErrorMessage.jsx";
import { useLoad } from "../../hooks/useLoad.js";

export default function MyGroup() {
  const { data: group, setData: setGroup, loading, error } = useLoad(getMyGroup);

  if (loading) return <p className="text-muted">Loading...</p>;
  if (error) return <ErrorMessage message={error} />;

  return group ? (
    <GroupDetails group={group} onChange={setGroup} />
  ) : (
    <CreateGroup onCreated={setGroup} />
  );
}
