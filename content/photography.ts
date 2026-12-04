// Photography gallery.
// To add a photo: put the image in /public/photos and add an entry below.
// width/height should match the image's real pixel size (used for layout).
// The placeholder .svg files can be deleted once you add real photos.

export type Photo = {
  src: string;
  alt: string; // describe the photo for screen readers
  caption?: string;
  location?: string;
  width: number;
  height: number;
};

export const photos: Photo[] = [
  { src: "/photos/placeholder-01.svg", alt: "Placeholder: mountain ridge at dawn", caption: "First light", location: "Somewhere high", width: 1200, height: 1500 },
  { src: "/photos/placeholder-02.svg", alt: "Placeholder: quiet city street", caption: "Morning walk", location: "Old town", width: 1500, height: 1000 },
  { src: "/photos/placeholder-03.svg", alt: "Placeholder: coastline under clouds", caption: "Grey sea", location: "The coast", width: 1200, height: 1200 },
  { src: "/photos/placeholder-04.svg", alt: "Placeholder: desk with notebook and coffee", caption: "Studio", location: "Home", width: 1200, height: 1600 },
  { src: "/photos/placeholder-05.svg", alt: "Placeholder: long road through fields", caption: "Onward", location: "Countryside", width: 1600, height: 1000 },
  { src: "/photos/placeholder-06.svg", alt: "Placeholder: window light on a wall", caption: "Afternoon", location: "Home", width: 1200, height: 1500 },
];
