"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface NavbarNotchProps {
  depth?: number
  offsetX?: number
  className?: string
}

export function NavbarNotch({ depth = 28, offsetX = 36, className }: NavbarNotchProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setWidth(entry.contentRect.width)
      }
    })

    observer.observe(el)
    setWidth(el.offsetWidth)

    return () => observer.disconnect()
  }, [])

  const C = width / 2

  // Clip path for the triangle notch (in % so it scales)
  const triangleClipPath =
    width > 0
      ? `polygon(${((C - offsetX) / width) * 100}% 0%, 50% 100%, ${((C + offsetX) / width) * 100}% 0%)`
      : undefined

  return (
    // height:0 so it doesn't add height to the header; overflow:visible lets it hang below
    <div
      ref={containerRef}
      className={cn("w-full relative", className)}
      style={{ height: 0, overflow: "visible" }}
      aria-hidden="true"
    >
      {width > 0 && (
        <>
          {/* Backdrop-blur triangle clipped to the notch shape */}
          <div
            className="absolute left-0 top-0 w-full backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
            style={{
              height: `${depth}px`,
              clipPath: triangleClipPath,
            }}
          />

          {/* SVG stroke-only line — no fill */}
          <svg
            className="absolute left-0 top-0 pointer-events-none"
            width={width}
            height={depth}
            viewBox={`0 0 ${width} ${depth}`}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d={`M 0 0 L ${C - offsetX} 0 L ${C} ${depth} L ${C + offsetX} 0 L ${width} 0`}
              stroke="hsl(var(--border) / 0.4)"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        </>
      )}
    </div>
  )
}
