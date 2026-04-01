"use client"

import { useEffect, useRef, useState } from "react"

interface NavbarNotchProps {
  depth?: number
  offsetX?: number
  className?: string
}

export function NavbarNotch({ depth = 32, offsetX = 32, className }: NavbarNotchProps) {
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

  const height = depth + 4
  const C = width / 2

  // Triangle clip path for the center notch (only the inverted triangle)
  const triangleClipPath =
    width > 0
      ? `polygon(
          ${((C - offsetX) / width) * 100}% 0%,
          50% ${(depth / height) * 100}%,
          ${((C + offsetX) / width) * 100}% 0%
        )`
      : undefined

  const svgPath =
    width > 0
      ? [
          `M 0 0`,
          `L ${C - offsetX} 0`,
          `L ${C} ${depth}`,
          `L ${C + offsetX} 0`,
          `L ${width} 0`,
          `L ${width} ${height}`,
          `L 0 ${height}`,
          `Z`,
        ].join(" ")
      : ""

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: "100%", height: `${height}px`, position: "relative", lineHeight: 0 }}
      aria-hidden="true"
    >
      {width > 0 && (
        <>
          {/* Backdrop blur layer clipped to triangle notch */}
          <div
            className="absolute inset-0 backdrop-blur supports-[backdrop-filter]:bg-background/60"
            style={{ clipPath: triangleClipPath }}
          />

          {/* SVG border stroke */}
          <svg
            className="absolute inset-0"
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            {/* Stroke-only path for the border */}
            <path
              d={[
                `M 0 0`,
                `L ${C - offsetX} 0`,
                `L ${C} ${depth}`,
                `L ${C + offsetX} 0`,
                `L ${width} 0`,
              ].join(" ")}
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
