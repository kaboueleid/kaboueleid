import { galleryItems } from "@/app/gallery/items";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Image from "next/image";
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
            className="inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
            href="/gallery"
          >
            <span
              aria-hidden="true"
              className="h-4 w-4 bg-current"
              style={{
                maskImage: "url(/icons/arrow_left.svg)",
                maskPosition: "center",
                maskRepeat: "no-repeat",
                maskSize: "contain",
                WebkitMaskImage: "url(/icons/arrow_left.svg)",
                WebkitMaskPosition: "center",
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskSize: "contain",
              }}
            />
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

  const details = [
    item.dateTime ? { icon: "/icons/calendar.svg", label: item.dateTime } : null,
    item.location ? { icon: "/icons/location.svg", label: item.location } : null,
    item.camera ? { icon: "/icons/camera.svg", label: item.camera } : null,
  ].filter((detail): detail is { icon: string; label: string } => detail !== null);

  return (
    <div className="flex flex-1 flex-col px-6 pt-12 pb-16">
      <Link
        className="inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
        href="/gallery"
      >
        <span
          className="h-4 w-4 bg-current"
          aria-hidden="true"
          style={{
            maskImage: "url(/icons/arrow_left.svg)",
            maskPosition: "center",
            maskRepeat: "no-repeat",
            maskSize: "contain",
            WebkitMaskImage: "url(/icons/arrow_left.svg)",
            WebkitMaskPosition: "center",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskSize: "contain",
          }}
        />
        Back to gallery
      </Link>

      <div className="mt-4 flex flex-1 flex-col items-center">
        <Image
          className="max-h-[72vh] max-w-full rounded-xl object-contain"
          style={{ width: "auto", height: "auto" }}
          src={item.src}
          alt={item.title ?? "Photo"}
          loading="eager"
          sizes="100vw"
          width={0}
          height={0}
          unoptimized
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
                {details.map((detail) => (
                  <p key={detail.label} className="flex items-center gap-2">
                    <Image
                      src={detail.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 shrink-0"
                    />
                    <span>{detail.label}</span>
                  </p>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
