import Card from "../components/Card";

export default function Lifecycle() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold tracking-tight mb-2">Employee Lifecycle</h2>
      <p className="text-muted-foreground mb-8 max-w-2xl text-lg">
        Policies and procedures arranged by employee journey.
      </p>

      <div className="flex gap-6 flex-wrap">
        <Card title="Recruitment" description="Policies, forms, TA workflows." />
        <Card title="Onboarding" description="Checklists, welcome pack, probation." />
        <Card title="Employee Operations" description="Payroll, leaves, claims, HR letters, benefits." />
        <Card title="Performance & Growth" description="Evaluations, promotions, training." />
        <Card title="Employee Relations" description="Disciplinary & grievance procedures." />
        <Card title="Offboarding" description="Resignation, clearance, settlement, exit process." />
      </div>
    </div>
  );
}
