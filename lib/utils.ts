import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      "font-weight": ["book", "emphasis", "heading"],
      text: ["caption", "detail", "compact", "body", "control"],
      tracking: ["control", "interface", "label", "subheading", "heading", "display"],
      leading: ["display", "heading", "control", "compact", "copy", "reading"],
      radius: ["control", "panel", "dialog"],
      shadow: ["key", "float", "modal"],
      ease: ["detent"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
