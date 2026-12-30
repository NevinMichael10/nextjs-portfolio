import { experiences } from "@/lib/constants";
import JourneyList from "./journey-list";

const Experience = () => (
  <JourneyList
    title="Experience"
    items={experiences.map((item) => ({
      id: item.id,
      title: item.title,
      place: item.organization,
      period: item.date,
      details: item.description,
    }))}
  />
);

export default Experience;
