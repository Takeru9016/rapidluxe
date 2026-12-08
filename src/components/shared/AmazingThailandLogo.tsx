import Image from "next/image";
import { cn } from "@/lib/utils";

const SIZE_CLASS = {
  sm: "w-[76px] p-1",
  md: "w-[104px] p-1.5",
  lg: "w-[168px] p-2.5",
} as const;

interface AmazingThailandLogoProps {
  size?: keyof typeof SIZE_CLASS;
  className?: string;
}

export function AmazingThailandLogo({
  size = "md",
  className,
}: AmazingThailandLogoProps) {
  return (
    <span
      className={cn(
        "inline-block shrink-0 rounded-lg bg-[#FFFFFF] shadow-sm shadow-black/20",
        SIZE_CLASS[size],
        className,
      )}
    >
      <Image
        src="/brand/amazing-thailand.png"
        alt="Amazing Thailand"
        width={722}
        height={402}
        className="h-auto w-full"
      />
    </span>
  );
}

export const AMAZING_THAILAND_TRADEMARK_NOTICE =
  "Amazing Thailand and its logo are trademarks of the Tourism Authority of Thailand.";
