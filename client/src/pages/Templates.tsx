import Card from "../components/Card";

export default function Templates() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold tracking-tight mb-2">Templates & Forms</h2>
      <p className="text-muted-foreground mb-8 max-w-2xl text-lg">
        All operational templates, forms, letters, and checklists.
      </p>

      <div className="flex gap-6 flex-wrap">
        <Card title="Letters" description="Salary cert, employment letters, NOCs." />
        <Card title="Forms" description="Leave forms, reimbursements, requests." />
        <Card title="Checklists" description="Onboarding, offboarding, clearance." />
        <Card title="Employee Packs" description="Onboarding kits, policy bundles." />
      </div>
    </div>
  );
}
