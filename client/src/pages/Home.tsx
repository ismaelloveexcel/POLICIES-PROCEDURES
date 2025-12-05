import Card from "../components/Card";

export default function Home() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold tracking-tight mb-2">HR Governance Base</h2>
      <p className="text-muted-foreground mb-8 max-w-2xl text-lg">
        Centralized repository for HR policies, procedures, templates, and workflows.
        This platform is being structured and expanded in phases.
      </p>

      <div className="flex gap-6 flex-wrap">
        <Card title="Foundations" description="Structure, grading, governance, DAM, job families." />
        <Card title="Employee Lifecycle" description="Recruitment to offboarding — all policies & SOPs." />
        <Card title="Templates & Forms" description="Letters, forms, checklists, packs." />
        <Card title="Workflow" description="Approval journey for policies and SOPs." />
      </div>
    </div>
  );
}
