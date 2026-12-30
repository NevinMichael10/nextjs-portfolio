import MainLayout from "@/components/layout/main-layout";
import StatusPage from "@/components/layout/status-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404",
};

const NotFound = () => {
  return (
    <MainLayout>
      <StatusPage
        title="Page not found"
        description="This address doesn't match any page. It may have moved, or the link may be mistyped."
        readout="404"
      />
    </MainLayout>
  );
};

export default NotFound;
