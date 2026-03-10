import { BulkUploadDropzone } from "../../components/dashboard/BulkUploadDropzone";
import { ProjectGrid } from "../../components/dashboard/ProjectGrid";
import { StatsGrid } from "../../components/dashboard/StatsGrid";
import { UpgradeBanner } from "../../components/dashboard/UpgradeBanner";
import { MainLayout } from "../../layouts/MainLayout";

export default function DashboardPage() {
  return (
    <MainLayout>
      <StatsGrid />
      <BulkUploadDropzone />
      <ProjectGrid />
      <UpgradeBanner />
    </MainLayout>
  );
}
