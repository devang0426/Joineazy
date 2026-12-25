import { User, Users } from "lucide-react";
import Tag from "../ui/Tag.jsx";

export default function TypeTag({ type }) {
  return type === "group" ? <Tag icon={Users}>Group</Tag> : <Tag icon={User}>Individual</Tag>;
}
