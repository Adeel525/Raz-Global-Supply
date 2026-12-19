import Image from "next/image"
import type { SiteImageAsset } from "@/config/site-images"

type SiteImageProps = {
  image: SiteImageAsset
  sizes: string
  className?: string
  positionClass?: string
  priority?: boolean
  quality?: number
  fill?: boolean
  fit?: "cover" | "contain" | "none"
}

export function SiteImage({ image, sizes, className, positionClass, priority = false, quality = 85, fill = false, fit = "cover" }: SiteImageProps) {
  const fitClass = fit === "cover" ? "object-cover" : fit === "contain" ? "object-contain" : "object-none"
  const shared = {
    src: image.src,
    alt: image.alt,
    sizes,
    priority,
    quality,
    className: [fitClass, positionClass, className].filter(Boolean).join(" "),
    style: positionClass ? undefined : { objectPosition: image.objectPosition },
  }
  if (fill) {
    return <Image {...shared} alt={image.alt} fill />
  }
  return <Image {...shared} alt={image.alt} width={image.width} height={image.height} />
}
