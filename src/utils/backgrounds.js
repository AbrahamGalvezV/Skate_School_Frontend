const bundledImages = import.meta.glob("../assets/img/*.{jpg,jpeg,png,gif,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

const imagesByName = Object.fromEntries(
  Object.entries(bundledImages).map(([path, url]) => [path.split("/").pop(), url])
);

export const resolveBackground = (background) => {
  if (!background) return "";
  const path = typeof background === "object" ? background.background : background;
  if (!path) return "";
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  return imagesByName[path.split("/").pop()] || path;
};
