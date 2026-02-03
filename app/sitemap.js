export default function sitemap() {
  const baseUrl = "https://www.takkinship.com";
  const routes = ["", "/work", "/about", "/contact"];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
