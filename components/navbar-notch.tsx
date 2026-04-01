"use client"

import { useEffect, useRef, useState } from "react"

interface NavbarNotchProps {
  depth?: number
  offsetX?: number
}

export function NavbarNotch({ depth = 28, offsetX = 36 }: NavbarNotchProps) {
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
  const h = depth

  // The full path: flat left → down to tip → flat right → close across top
  const pathD = width > 0
    ? `M 0 0 L ${C - offsetX} 0 L ${C} ${h} L ${C + offsetX} 0 L ${width} 0 Z`
    : ""

  // Clip path for the triangle area only (used by the blur overlay)
  const triangleClip = width > 0
    ? `polygon(${C - offsetX}px 0px, ${C}px ${h}px, ${C + offsetX}px 0px)`
    : undefined

  return (
    <div
      ref={containerRef}
      className="w-full relative"
      style={{ height: `${depth}px` }}
      aria-hidden="true"
    >
      {width > 0 && (
        <>
          {/* Layer 1: SVG fill matches header background to cover underlying content */}
          <svg
            className="absolute inset-0 pointer-events-none"
            width={width}
            height={h}
            viewBox={`0 0 ${width} ${h}`}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Fill the flat sides (left and right rectangles, excluding the triangle) */}
            <path
              d={pathD}
              fill="oklch(0.18 0.012 60 / 0.95)"
              stroke="none"
            />
            {/* Stroke-only line on top */}
            <path
              d={`M 0 0 L ${C - offsetX} 0 L ${C} ${h} L ${C + offsetX} 0 L ${width} 0`}
              fill="none"
              stroke="oklch(0.35 0.015 50)"
              strokeWidth="1"
            />
          </svg>

          {/* Layer 2: backdrop-blur clipped to the triangle notch only */}
          <div
            className="absolute inset-0 backdrop-blur-md bg-background/60"
            style={{ clipPath: triangleClip }}
          />
        </>
      )}
    </div>
  )
}
