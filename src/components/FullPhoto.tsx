import Image from "next/image";
import { assetPath } from "@/lib/assetPath";
import { photoDimensions } from "@/lib/photo-dimensions";

type Props = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  enlarged?: boolean;
};

export function FullPhoto({ src, alt, sizes, priority, className = "", enlarged = false }: Props) {
  const { width, height } = photoDimensions[src];
  return <Image
    src={assetPath(src)}
    alt={alt}
    width={width}
    height={height}
    sizes={sizes}
    priority={priority}
    className={`block ${className}`}
    style={enlarged ? { width: "auto", height: "auto", maxWidth: "100%", maxHeight: "100%" } : { width: "100%", height: "auto" }}
  />;
}
