type ExternalLinkProps = React.ComponentProps<"a"> & { href: string }

/** Opens in a new tab without handing the new page a reference to this one. */
export function ExternalLink({ children, ...props }: ExternalLinkProps) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  )
}
