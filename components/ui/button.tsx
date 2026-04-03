"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Cut size in px — how deep the diagonal corner cut is
const CUT = 6

function ButtonSvgBorder({
  variant,
  width,
  height,
}: {
  variant: string
  width: number
  height: number
}) {
  if (width === 0 || height === 0) return null

  // Scale the SVG pattern to fit the button dimensions
  // Original pattern: roughly 27x8 bounding box
  const scaleX = width / 27
  const scaleY = height / 8
  
  // Use the smaller scale to maintain proportions
  const scale = Math.min(scaleX, scaleY)
  
  // Center the pattern within the button if needed
  const offsetX = (width - 27 * scale) / 2
  const offsetY = (height - 8 * scale) / 2

  const isDestructive = variant === "destructive"
  const isGhost = variant === "ghost"
  const isSecondary = variant === "secondary"

  const strokeColor = isDestructive
    ? "oklch(0.5 0.2 25)"
    : isSecondary
      ? "oklch(0.45 0.06 140)"
      : isGhost
        ? "oklch(0.35 0.015 50)"
        : "oklch(0.65 0.08 85)" // primary / default / outline → accent gold

  const strokeOpacity = isGhost ? "0.4" : "1"

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      <g transform={`translate(${offsetX}, ${offsetY}) scale(${scale})`}>
        {/* Outermost line - full hexagon shape */}
        <path
          d="M 4 0 L 22 0 L 26 4 L 22 8 L 4 8 L 0 4 L 4 0"
          stroke={strokeColor}
          strokeOpacity={strokeOpacity}
          strokeWidth="0.75"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Middle line - creates depth */}
        <path
          d="M -1 4 L 2 1 L 24 1 L 27 4 L 24 7 L 2 7 L -1 4"
          stroke={strokeColor}
          strokeOpacity={isGhost ? "0.2" : "0.45"}
          strokeWidth="0.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Inner line - finest detail */}
        <path
          d="M 0 4 L 3 1 L 23 1 L 26 4 L 23 7 L 3 7 L 0 4"
          stroke={strokeColor}
          strokeOpacity={isGhost ? "0.15" : "0.3"}
          strokeWidth="0.4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border-0 bg-background hover:bg-accent/10 hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent/10 hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 px-4",
        lg: "h-11 px-8",
        icon: "h-10 w-10",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const innerRef = React.useRef<HTMLButtonElement | null>(null)
    const [dims, setDims] = React.useState({ w: 0, h: 0 })

    // Combine refs
    const setRef = React.useCallback(
      (node: HTMLButtonElement | null) => {
        innerRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref],
    )

    React.useLayoutEffect(() => {
      const el = innerRef.current
      if (!el) return
      const ro = new ResizeObserver(() => {
        setDims({ w: Math.round(el.offsetWidth), h: Math.round(el.offsetHeight) })
      })
      ro.observe(el)
      return () => ro.disconnect()
    }, [])

    const resolvedVariant = variant ?? "default"
    const showBorder = resolvedVariant !== "link"

    // When asChild is true, we need to wrap content differently
    // Slot expects a single child, so we wrap in a span container
    if (asChild) {
      return (
        <Slot
          data-slot="button"
          className={cn(buttonVariants({ variant, size, className }))}
          ref={setRef}
          {...props}
        >
          {children}
        </Slot>
      )
    }

    return (
      <button
        data-slot="button"
        className={cn(buttonVariants({ variant, size, className }))}
        ref={setRef}
        {...props}
      >
        {showBorder && <ButtonSvgBorder variant={resolvedVariant} width={dims.w} height={dims.h} />}
        {children}
      </button>
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }
