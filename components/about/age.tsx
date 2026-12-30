"use client";

import { useClientValue } from "@/hooks/use-client-value";
import { getAge } from "@/lib/age";
import { whoAmIData } from "@/lib/constants";

const getCurrentAge = () => getAge(whoAmIData.bio.birthDate);

export function Age({ buildAge }: { buildAge: number }) {
  return useClientValue(getCurrentAge, buildAge);
}
