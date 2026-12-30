import type { PhotoName } from "@/lib/photos";

export type GalleryCategory = "academics" | "campus" | "activities";

export interface GalleryItem {
  id: number;
  photo: PhotoName;
  title: string;
  description: string;
  category: GalleryCategory;
  featured?: boolean;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    photo: "nursery-reader",
    title: "Nursery Student Reading",
    description:
      "A young learner from our Nursery section is pictured engrossed in a book, showing the early love of reading we nurture from the very first years.",
    category: "academics",
  },
  {
    id: 2,
    photo: "nursery-building",
    title: "Nursery Building",
    description:
      "A view of our Nursery building, designed to be warm, safe, and stimulating for our youngest pupils as they begin their educational journey.",
    category: "campus",
  },
  {
    id: 3,
    photo: "stem-lab",
    title: "STEM & Robotics Lab",
    description:
      "Our newly built STEM/Robotics laboratory, equipped with modern tools and resources to inspire innovation, critical thinking, and hands-on learning.",
    category: "academics",
  },
  {
    id: 4,
    photo: "students-with-book",
    title: "Library & Reading",
    description:
      "Students using the library, surrounded by books and learning resources that support research, imagination, and a lifelong passion for reading.",
    category: "academics",
  },
  {
    id: 5,
    photo: "school-outdoor",
    title: "Outdoor View & Inspiration",
    description:
      "An outdoor view of our school building featuring inspirational wall murals: “Your future is created by what you do today, not tomorrow” and “Reading will take you everywhere!”",
    category: "campus",
    featured: true,
  },
  {
    id: 6,
    photo: "assembly",
    title: "Morning Assembly",
    description:
      "Morning assembly filled with energy! Students gathered in the courtyard clapping along as their teacher leads the morning routine, building community and discipline.",
    category: "activities",
  },
  {
    id: 7,
    photo: "primary-4-class",
    title: "Primary 4 Class",
    description: "Building a strong foundation for the future, one lesson at a time.",
    category: "academics",
  },
  {
    id: 8,
    photo: "wall-drawings",
    title: "Drawings on the School Wall",
    description:
      "Creative artwork displayed on the school walls, adding color, inspiration, and a sense of pride to our campus environment.",
    category: "campus",
  },
];

/** Photos in the chosen category ("all" or an unknown one shows every category) that match the search. */
export function filterGallery(items: GalleryItem[], category: string, query: string) {
  const known = items.some((item) => item.category === category);
  const text = query.trim().toLowerCase();
  return items.filter(
    (item) =>
      (!known || item.category === category) &&
      (item.title.toLowerCase().includes(text) || item.description.toLowerCase().includes(text)),
  );
}
