import { galleryItems } from "@/app/gallery/items";
import Image from "next/image";
import Link from "next/link";

export default function Gallery() {
  return (
    <div className="flex flex-1 flex-col px-6 pt-12 pb-16">
      <h1 className="text-left font-serif text-4xl font-bold tracking-tight">Gallery</h1>
      <p className="mt-2 text-neutral-300">Some photographs of mine</p>

      {galleryItems.length === 0 ? (
        <div className="flex flex-1 items-center justify-center">
          <p className="text-center text-neutral-300">Check back later!</p>
        </div>
      ) : (
        <div className="mt-10 columns-1 gap-4 sm:columns-2">
          {galleryItems.map((item, index) => (
            <Link
              className="mb-4 inline-block w-full break-inside-avoid overflow-hidden rounded-xl bg-white/5 align-top focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label={item.title ? `Open "${item.title}"` : "Open photo"}
              key={`${item.src}-${index}`}
              href={`/gallery/${index + 1}`}
            >
              <Image
                src={item.src}
                alt={item.title ?? "Photo"}
                width={0}
                height={0}
                sizes="(min-width: 640px) 50vw, 100vw"
                className="block h-auto w-full"
                style={{ width: "100%", height: "auto" }}
                unoptimized
              />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
