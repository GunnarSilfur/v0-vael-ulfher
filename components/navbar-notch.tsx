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

  const d = [
    `M 0 0`,
    `L ${C - offsetX} 0`,
    `L ${C} ${depth}`,
    `L ${C + offsetX} 0`,
    `L ${width} 0`,
  ].join(" ")

  return (
    <div ref={containerRef} className={className} style={{ width: "100%", lineHeight: 0 }} aria-hidden="true">
      {width > 0 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d={d}
            stroke="var(--border)"
            strokeWidth="1"
            fill="var(--background)"
          />
        </svg>
      )}
    </div>
  )
}
