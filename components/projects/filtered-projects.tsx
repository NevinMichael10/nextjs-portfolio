"use client";

import { useState } from "react";
import { ListHeading } from "@/components/ui/list-heading";
import { SearchField } from "@/components/ui/search-field";
import { projects } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ProjectGallery, ProjectRow } from "./project-cards";

const FEATURED_COUNT = 3;

const FilteredProjects = () => {
  const [searchValue, setSearchValue] = useState("");

  const term = searchValue.trim().toLowerCase();
  const searching = term !== "";

  const rows = searching
    ? projects.filter((project) =>
      [project.name, project.description, project.detailedDescription, ...project.techstack].some((text) =>
        text.toLowerCase().includes(term),
      ),
    )
    : projects.slice(FEATURED_COUNT);

  return (
    <>
      {!searching && <ProjectGallery projects={projects.slice(0, FEATURED_COUNT)} />}

      <section
        aria-labelledby="project-list"
        className={cn("[&>a:last-of-type]:border-b", !searching && "mt-[clamp(2.5rem,5vw,5rem)]")}
      >
        <ListHeading id="project-list" title={searching ? "Search results" : "Other projects"} count={rows.length}>
          <SearchField
            label="Search projects"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            className="max-[561px]:w-full"
          />
        </ListHeading>

        {rows.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
        {rows.length === 0 && (
          <p className="border-y py-12 text-center text-copy">
            No projects found.{" "}
            <button
              type="button"
              className="ml-2 text-foreground underline underline-offset-4"
              onClick={() => setSearchValue("")}
            >
              Clear search
            </button>
          </p>
        )}
      </section>
    </>
  );
};

export default FilteredProjects;
