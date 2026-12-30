"use client"

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

import { cn } from "@/lib/utils"

function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogTitle({ ...props }: DialogPrimitive.Title.Props) {
  return <DialogPrimitive.Title data-slot="dialog-title" {...props} />
}

function DialogContent({ className, children, ...props }: DialogPrimitive.Popup.Props & { className?: string }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop
        data-slot="dialog-overlay"
        className="fixed inset-0 isolate z-50 bg-[#11111560] backdrop-blur-[5px] motion-safe:data-open:animate-[surface-fade_var(--control)_ease-out] motion-safe:data-closed:animate-[surface-fade_var(--control)_ease-out_reverse_forwards]"
      />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(
          "fixed inset-0 z-50 m-auto h-fit max-h-[92dvh] w-[min(92vw,33rem)] overflow-y-auto overscroll-contain",
          "rounded-dialog border bg-background text-base text-foreground shadow-modal outline-none",
          "motion-safe:data-open:animate-[surface-in_var(--popup)_var(--ease-detent)] motion-safe:data-closed:animate-[surface-out_var(--control)_ease-in_forwards]",
          className
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  )
}

export { Dialog, DialogTrigger, DialogClose, DialogTitle, DialogContent }
