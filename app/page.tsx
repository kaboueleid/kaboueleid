import { LinkPill } from "@/app/components/LinkPill";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col px-6 pt-16">
      <h1 className="text-left font-serif text-4xl font-bold tracking-tight">
        Kareem Aboueleid
      </h1>
      <div className="mt-4 flex items-center gap-3">
        <LinkPill
          href="https://github.com/kaboueleid"
          label="GitHub"
          icon="/icons/github.svg"
        />
        <LinkPill
          href="mailto:kareem@aboueleid.net"
          label="Email"
          icon="/icons/mail.svg"
        />
      </div>
    </div>
  );
}
