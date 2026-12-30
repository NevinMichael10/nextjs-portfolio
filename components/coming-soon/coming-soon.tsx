import StatusPage from "@/components/layout/status-page";
import { comingSoon } from "@/lib/constants";

const ComingSoon = () => {
  return <StatusPage title={comingSoon.title} description={comingSoon.description} readout="SOON" />;
};

export default ComingSoon;
