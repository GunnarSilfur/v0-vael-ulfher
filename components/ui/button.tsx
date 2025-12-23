import type * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import styles from "./button.module.css"

interface ButtonProps extends React.ComponentProps<"button"> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon" | "icon-sm" | "icon-lg"
  asChild?: boolean
}

function Button({ className, variant = "default", size = "default", asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button"

  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ")

  return <Comp data-slot="button" className={classes} {...props} />
}

export { Button }
