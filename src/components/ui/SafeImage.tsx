import Image, { type ImageProps } from "next/image"
import { isOptimizableImage } from "@/lib/image-hosts"

/**
 * Les utilisateurs peuvent coller l'URL d'une image hébergée n'importe où. Seuls les hôtes
 * connus passent par l'optimiseur Next.js ; les autres sont chargés directement par le
 * navigateur, pour que /_next/image ne serve pas de proxy ouvert.
 */
export default function SafeImage({ sizes, alt, ...props }: ImageProps) {
  const unoptimized = typeof props.src === "string" && !isOptimizableImage(props.src)
  return (
    <Image
      {...props}
      alt={alt}
      sizes={sizes ?? (props.fill ? "(max-width: 768px) 100vw, 50vw" : undefined)}
      unoptimized={unoptimized}
    />
  )
}
