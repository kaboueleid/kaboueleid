import { galleryItems } from "@/app/gallery/items";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";

type GalleryPhotoProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  if (galleryItems.length === 0) {
    return [{ id: "1" }];
  }

  return galleryItems.map((_, index) => ({ id: String(index + 1) }));
}

export default function GalleryPhoto(props: GalleryPhotoProps) {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 flex-col px-6 pt-12 pb-16">
          <Link
            className="text-sm text-neutral-400 transition-colors hover:text-white"
            href="/gallery"
          >
            Back to gallery
          </Link>
        </div>
      }
    >
      <GalleryPhotoContent params={props.params} />
    </Suspense>
  );
}

async function GalleryPhotoContent(props: GalleryPhotoProps) {
  const { id } = await props.params;
  const index = /^\d+$/.test(id) ? Number(id) - 1 : -1;
  const item = index >= 0 ? galleryItems[index] : undefined;

  if (!item) {
    notFound();
  }

  const details = [item.dateTime, item.location, item.camera].filter(
    (value): value is string => Boolean(value),
  );

  return (
    <div className="flex flex-1 flex-col px-6 pt-12 pb-16">
      <Link
        className="text-sm text-neutral-400 transition-colors hover:text-white"
        href="/gallery"
      >
        Back to gallery
      </Link>

      <div className="mt-8 flex flex-1 flex-col items-center justify-center">
        <img
          className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain"
          decoding="async"
          src={item.src}
          alt={item.title ?? "Photo"}
        />

        {(item.title || details.length > 0) && (
          <div className="mt-5 w-full max-w-3xl text-left">
            {item.title && (
              <h1 className="font-serif text-3xl font-bold tracking-tight">
                {item.title}
              </h1>
            )}

            {details.length > 0 && (
              <div className={`text-sm text-neutral-400 ${item.title ? "mt-2" : ""}`}>
                {details.map((detail, index) => (
                  <p key={`${detail}-${index}`}>{detail}</p>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
