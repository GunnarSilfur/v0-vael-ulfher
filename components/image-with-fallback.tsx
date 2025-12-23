"use client"

import { useState } from "react"
import { VikingImagePlaceholder } from "./viking-image-placeholder"

interface ImageWithFallbackProps {
  src: string
  alt: string
  fallbackSrc?: string
  className?: string
  width?: number
  height?: number
  fill?: boolean
  priority?: boolean
  sizes?: string
  quality?: number
}

export function ImageWithFallback({
  src,
  alt,
  fallbackSrc = "/viking-nordic-medieval.jpg",
  className = "",
  width,
  height,
  fill,
  priority,
  sizes,
  quality,
}: ImageWithFallbackProps) {
  const [imgSrc, setImgSrc] = useState(src)
  const [error, setError] = useState(false)
  const [showSvgPlaceholder, setShowSvgPlaceholder] = useState(false)

  const handleError = () => {
    console.log("[v0] Image failed to load:", src)
    if (!error) {
      setError(true)
      if (imgSrc === fallbackSrc) {
        setShowSvgPlaceholder(true)
      } else {
        setImgSrc(fallbackSrc)
      }
    }
  }

  if (showSvgPlaceholder) {
    return (
      <div className={`${className} flex items-center justify-center bg-[#1a1a1a]`}>
        <VikingImagePlaceholder className="w-full h-full" />
      </div>
    )
  }

  if (fill) {
    return (
      <img
        src={imgSrc || "/placeholder.svg"}
        alt={alt}
        className={className}
        onError={handleError}
        style={{ objectFit: "cover", width: "100%", height: "100%" }}
      />
    )
  }

  return (
    <img
      src={imgSrc || "/placeholder.svg"}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={handleError}
    />
  )
}
