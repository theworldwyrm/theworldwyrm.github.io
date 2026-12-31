// ============================================================
//  YOUR PHOTOS — this is the only file you need to edit.
//
//  To add a photo:
//    1. Upload the image into the "photos" folder of the repo.
//    2. Add a line below, like:
//         { src: "photos/sunset.jpg", title: "Sunset", category: "Landscape" },
//
//  "category" builds the filter buttons automatically.
//  Photos in the "Editorial" category show up as magazine covers.
//  Optional extras on a line:
//    hero: true    the big photo at the top of the page
//    feature: true the second photo at the top
//    about: true   the photo next to the About text
//    wide: true    a landscape photo (takes a wide spot in the grid)
// ============================================================

const SITE = {
  name: "Anthony Otoide",
  tagline: "Photography",
  about:
    "I'm a photographer drawn to light, place and the quiet moments in between. " +
    "This is a selection of my recent work. For collaborations or bookings, get in touch.",
  email: "otoideant1@gmail.com",
  instagram: "visuals_byanthony",
};

const PHOTOS = [
  { src: "photos/golden-hour.jpg", title: "Golden Hour", category: "Portrait", hero: true, wide: true },
  { src: "photos/cover-the-graduate.jpg", title: "The Graduate (Cover)", category: "Editorial" },
  { src: "photos/cover-birthday-glow.jpg", title: "Birthday Glow (Cover)", category: "Editorial" },
  { src: "photos/red-top.jpg", title: "In Red", category: "Portrait" },
  { src: "photos/the-speaker.jpg", title: "The Speaker", category: "Events" },
  { src: "photos/neon.jpg", title: "Neon", category: "Portrait" },
  { src: "photos/three.jpg", title: "Three", category: "Street" },
  { src: "photos/white-wall.jpg", title: "White Wall", category: "Portrait", wide: true },
  { src: "photos/heart.jpg", title: "Heart", category: "Events" },
  { src: "photos/suited.jpg", title: "Suited", category: "Portrait" },
  { src: "photos/in-the-park.jpg", title: "In the Park", category: "Street", wide: true },
  { src: "photos/bandana.jpg", title: "Bandana", category: "Portrait" },
];
