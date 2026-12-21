import Image from "next/image";

type LinkPillProps = {
  href?: string;
  label: string;
  icon: string;
  className?: string;
};

export function LinkPill(props: LinkPillProps) {
  const className =
    `inline-flex select-none items-center gap-2 rounded-lg bg-black/20 px-2.5 py-1.5 text-sm text-white/90 backdrop-blur-2xl ${props.className ?? ""}`.trim();

  const content = (
    <>
      <Image
        src={props.icon}
        alt={props.label}
        draggable={false}
        loading="eager"
        width={20}
        height={20}
        className="h-5 w-5"
      />
      <span>{props.label}</span>
    </>
  );

  if (props.href) {
    return (
      <a
        href={props.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return <span className={className}>{content}</span>;
}
