import { Card } from "../ui/Card";

const features = ["Bulk upload", "AI auto-sequencing", "One-click publish"];

export function FeaturesGrid() {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {features.map((feature) => (
        <Card key={feature}>{feature}</Card>
      ))}
    </section>
  );
}
