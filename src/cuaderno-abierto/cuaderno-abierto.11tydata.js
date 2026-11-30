// Ajustes comunes a todas las publicaciones del Cuaderno abierto.
// La dirección de cada texto sale del nombre del archivo (sin la fecha).
// Las marcadas como borrador no se publican.
export default {
  layout: "articulo.njk",
  eleventyComputed: {
    seo: (data) =>
      data.page.inputPath.endsWith(".md")
        ? { titulo: data.title, descripcion: data.resumen, imagen: data.imagen }
        : data.seo,
    permalink: (data) => {
      if (!data.page.inputPath.endsWith(".md")) return data.permalink;
      if (data.borrador && process.env.ELEVENTY_RUN_MODE === "build") return false;
      return "/cuaderno-abierto/" + data.page.fileSlug + "/";
    },
  },
};
