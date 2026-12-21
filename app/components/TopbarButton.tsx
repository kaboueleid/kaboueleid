"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

type TopbarButtonProps = {
  href: string;
  label: string;
};

export function TopbarButton(props: TopbarButtonProps) {
  const pathname = usePathname();
  const isActive =
    props.href === "/"
      ? pathname === "/"
      : pathname === props.href || pathname.startsWith(props.href + "/");

  return (
    <Link
      href={props.href}
      aria-current={isActive ? "page" : undefined}
      className={`transition-colors ${isActive ? "text-white" : "hover:text-neutral-200"}`}
    >
      {props.label}
    </Link>
  );
}
