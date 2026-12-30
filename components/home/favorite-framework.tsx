import { SiNextdotjs } from "@icons-pack/react-simple-icons";
import { HeartIcon } from "lucide-react";
import { CaseCell } from "./case-cell";

const FavoriteFramework = () => {
  return (
    <CaseCell title="Fav. framework" icon={HeartIcon}>
      <p className="flex min-h-20 grow items-center gap-3.5 text-[clamp(1.6rem,2.5vw,2.15rem)] leading-[1.15] font-heading tracking-heading">
        <SiNextdotjs aria-hidden="true" className="size-12 shrink-0" />
        Next.js
      </p>
    </CaseCell>
  );
};

export default FavoriteFramework;
