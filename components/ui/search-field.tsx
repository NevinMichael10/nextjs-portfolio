"use client"

import { SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type SearchFieldProps = Omit<React.ComponentProps<"input">, "type"> & { label: string }

export function SearchField({ label, className, ...props }: SearchFieldProps) {
  return (
    <label
      className={cn(
        "relative flex h-[2.65rem] items-center rounded-control border bg-panel focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-ring max-[801px]:h-[2.8rem]",
        className
      )}
    >
      <SearchIcon aria-hidden="true" className="pointer-events-none absolute left-[.85rem] size-[1.04rem] stroke-[1.7] text-copy" />
      <input
        type="search"
        autoComplete="off"
        aria-label={label}
        placeholder={label}
        className="h-full w-[14.7rem] min-w-0 appearance-none bg-transparent pr-[.9rem] pl-10 text-[.92rem] outline-none placeholder:text-muted-foreground max-[801px]:w-full max-[801px]:text-base"
        {...props}
      />
    </label>
  )
}
