import { ashLogo } from "../../config/brand.config";

export default function AppLogo({ width = 72, className, alt = "ASH" }) {
  return (
    <img
      src={ashLogo}
      alt={alt}
      width={width}
      height={width / 2}
      className={className}
    />
  );
}
