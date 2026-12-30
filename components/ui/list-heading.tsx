type ListHeadingProps = {
  id: string
  title: string
  count: number
  children?: React.ReactNode
}

export function ListHeading({ id, title, count, children }: ListHeadingProps) {
  return (
    <div className="mb-[1.45rem] flex flex-wrap items-center justify-between gap-4 max-[801px]:mb-[1.1rem]">
      <h2
        id={id}
        className="flex items-center gap-[.85rem] text-[clamp(1.45rem,2.3vw,2.05rem)] leading-heading font-heading tracking-heading"
      >
        {title}
        <output
          aria-live="polite"
          className="rounded-[6px] bg-muted px-[.46rem] py-[.2rem] font-mono text-[.96rem] leading-normal font-book tracking-subheading text-muted-foreground"
        >
          {count}
        </output>
      </h2>
      {children}
    </div>
  )
}
