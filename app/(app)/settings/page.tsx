import { BillingSection } from "../../components/settings/BillingSection";
import { ProfileSection } from "../../components/settings/ProfileSection";
import { SecuritySection } from "../../components/settings/SecuritySection";
import { MainLayout } from "../../layouts/MainLayout";

export default function SettingsPage() {
  return (
    <MainLayout>
      <ProfileSection />
      <BillingSection />
      <SecuritySection />
    </MainLayout>
  );
}
