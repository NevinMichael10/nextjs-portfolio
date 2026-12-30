import Link from "next/link";
import { HouseIcon } from "lucide-react";
import { primaryActionStyle } from "@/lib/styles";

const GoToHomepage = () => {
  return (
    <Link href="/" className={primaryActionStyle}>
      <HouseIcon aria-hidden="true" />
      Go to Homepage
    </Link>
  );
};

export default GoToHomepage;
