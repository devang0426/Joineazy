import Card from "../ui/Card.jsx";

export default function StatCard({ label, value }) {
  return (
    <Card>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-2xl font-semibold">{value}</dd>
    </Card>
  );
}
