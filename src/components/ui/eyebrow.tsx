import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

/** Small uppercase section label, e.g. "WHAT WE DO". 12/22 Regular, 14/24 Medium on desktop. */
export function Eyebrow({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return <p className={cn("text-2xs font-regular lg:text-xs lg:font-medium", className)} {...props} />;
}
