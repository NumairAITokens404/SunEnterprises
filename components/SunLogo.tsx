import Image from "next/image";
import { cn } from "@/lib/utils";

type SunLogoProps = {
  className?: string;
  compact?: boolean;
  inverse?: boolean;
};

export default function SunLogo({ className, compact = false, inverse = false }: SunLogoProps) {
  return (
    <span className={cn("sun-logo", compact && "sun-logo--compact", inverse && "sun-logo--inverse", className)}>
      <Image
        className="sun-logo__image"
        src="/sun-enterprises-logo.png"
        alt="Sun Enterprises"
        width={300}
        height={200}
        priority
      />
    </span>
  );
}
