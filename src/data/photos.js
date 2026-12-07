// ============================================================================
// OUR 20 MEMORIES (POLAROID GALLERY & GRAND FINALE PHOTO)
//
// HOW TO ADD YOUR REAL PHOTOS:
// 1. Place your ~20 photos inside: src/assets/images/
// 2. Name them photo1.jpg, photo2.jpg ... up to photo20.jpg (or .png / .webp)
// 3. Name your best photo together for the finale: finale.jpg (optional; falls back to photo1)
// ============================================================================

const imageModules = import.meta.glob(
  "../assets/images/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}",
  { eager: true, import: "default" }
);

const getPhotoByBaseName = (baseName) => {
  const matchedKey = Object.keys(imageModules).find((path) => {
    const fileName = path.split("/").pop().split(".")[0].toLowerCase();
    return fileName === baseName.toLowerCase();
  });
  return matchedKey ? imageModules[matchedKey] : null;
};

const tiltAngles = [
  -3.5, 2.8, -2.2, 3.6, -1.8,
  2.4, -3.2, 1.9, -2.6, 3.1,
  -2.9, 2.2, -3.4, 1.7, -2.1,
  3.3, -2.5, 2.9, -1.6, 3.0,
];

const customCaptions = [
  "Two idiots who somehow became family.",
  "Proof that the best friendships don't need a filter.",
  "Always better when we're together.",
  "Different moods, same unbreakable bond.",
  "From college strangers to my forever person 🧿",
  "No matter how much we fight, this never changes.",
  "One of those days I'll never forget.",
  "My safe place in human form.",
  "Countless arguments, zero regrets.",
  "You make even ordinary days worth remembering.",
  "Through every low and every laugh.",
  "Forever grateful our paths crossed.",
  "Two brains, zero maturity, endless loyalty.",
  "The brother I got to choose for myself.",
  "Still my favorite person to irritate.",
  "Side by side through everything life throws at us.",
  "Some bonds just feel like home.",
  "Here's to every memory we haven't even made yet.",
  "Never leaving, no matter how annoying you get 💗",
  "Happy Birthday, Lovey—thank you for existing 🧿",
];

export const MEMORIES_PHOTOS = Array.from({ length: 20 }, (_, index) => {
  const num = index + 1;
  const fileKey = `photo${num}`;
  return {
    id: num,
    fileKey,
    src: getPhotoByBaseName(fileKey),
    caption: customCaptions[index] || `Memory #${String(num).padStart(2, "0")}`,
    rotation: tiltAngles[index % tiltAngles.length],
  };
});

export const FINALE_PHOTO = {
  src: getPhotoByBaseName("finale") || getPhotoByBaseName("photo1"),
  caption: "Ankit & Aaryan • Through every fight and every year 💗🧿",
};