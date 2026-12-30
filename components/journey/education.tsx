import { education } from "@/lib/constants";
import JourneyList from "./journey-list";

const Education = () => (
  <JourneyList
    title="Education"
    items={education.map((item) => ({
      id: item.id,
      title: item.course,
      place: item.institution,
      period: item.period,
      details: item.description ? [item.description] : undefined,
    }))}
  />
);

export default Education;
