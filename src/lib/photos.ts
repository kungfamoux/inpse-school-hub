const files = import.meta.glob<string>("../assets/photos/*.webp", {
  eager: true,
  import: "default",
});

const variants = new Map<string, Array<{ width: number; url: string }>>();
for (const [path, url] of Object.entries(files)) {
  const match = /\/([^/]+)-(\d+)\.webp$/.exec(path);
  const name = match?.[1];
  if (!name) continue;
  const list = variants.get(name) ?? [];
  list.push({ width: Number(match[2]), url });
  variants.set(name, list);
}
for (const list of variants.values()) list.sort((a, b) => a.width - b.width);

export type PhotoName =
  | "assembly"
  | "classroom-reading"
  | "library-shelves"
  | "library-study"
  | "nursery-building"
  | "nursery-class"
  | "nursery-reader"
  | "primary-4-class"
  | "school-outdoor"
  | "staff-obi-adaobi"
  | "staff-ogbonna"
  | "staff-okoil-bridget"
  | "staff-otubelu-j"
  | "stem-lab"
  | "student-reading"
  | "students-with-book"
  | "wall-drawings";

export function photoSources(name: PhotoName) {
  const list = variants.get(name) ?? [];
  return {
    src: (list[1] ?? list[0])?.url ?? "",
    srcSet: list.map(({ url, width }) => `${url} ${width}w`).join(", "),
  };
}
