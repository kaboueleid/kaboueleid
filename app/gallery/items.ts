export type GalleryItem = {
  src: string;
  title?: string;
  camera?: string;
  location?: string;
  dateTime?: string;
};

export const galleryItems: GalleryItem[] = [
  {
    src: "/gallery/2021-07-20.jpeg",
    camera: "OnePlus 5T",
    dateTime: "20 July 2021",
    location: "Shkodër, Albania",
  },
  {
    src: "/gallery/2022-08-04.jpeg",
    camera: "iPhone 13 mini",
    dateTime: "4 August 2022",
    location: "Antalya, Türkiye",
  },
  {
    src: "/gallery/2022-08-09.jpeg",
    camera: "iPhone 13 mini",
    dateTime: "9 August 2022",
    location: "Türkiye",
  },
  {
    src: "/gallery/2023-07-01.jpeg",
    camera: "iPhone 13 mini",
    dateTime: "1 July 2023",
    location: "United Arab Emirates",
  },
  {
    src: "/gallery/2026-06-30.jpeg",
    camera: "iPhone 17",
    dateTime: "30 June 2026",
    location: "Marsa Matruh, Egypt",
  },
];
