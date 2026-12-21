import Link from "next/link";

type TopbarButtonProps = {
  href: string;
  label: string;
};

export function TopbarButton(props: TopbarButtonProps) {
  return (
    <Link href={props.href} className="transition-colors hover:text-neutral-200">
      {props.label}
    </Link>
  );
}
