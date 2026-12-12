import { brand } from "@/lib/brand";

export default function BrandLogo({ mark = "wordmark", tone = "onLight", size, label, className = "" }) {
  const asset = brand.assets[mark][tone];
  const alt = label === undefined ? asset.label : label;

  return (
    <img
      src={asset.src}
      alt={alt}
      width={asset.width}
      height={asset.height}
      style={size ? { height: size, width: "auto" } : { width: "auto" }}
      className={`w-auto max-w-full ${className}`}
    />
  );
}
