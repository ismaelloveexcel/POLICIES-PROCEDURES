import Card from "../components/Card";

export default function Foundations() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold tracking-tight mb-2">Foundations</h2>
      <p className="text-muted-foreground mb-8 max-w-2xl text-lg">
        Core frameworks that define the HR structure.
      </p>

      <div className="flex gap-6 flex-wrap">
        <Card title="Organisational Structure" description="Hierarchy, chart, reporting lines." />
        <Card title="Workforce Grading & Compensation" description="Grades, salary bands, job families." />
        <Card title="Decision Authority Matrix" description="Approval levels across functions." />
        <Card title="HR Governance Framework" description="Definitions, policy ownership, review cycles." />
      </div>
    </div>
  );
}
