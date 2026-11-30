import { HtmlBasePlugin } from "@11ty/eleventy";

const esPublicacion = process.env.ELEVENTY_RUN_MODE === "build";

// Convierte el texto plano de los archivos editables en el HTML de la maqueta:
//   *palabras*      → cursiva
//   salto de línea  → salto de línea
function marca(texto = "") {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*([^*]+)\*/g, "<i>$1</i>")
    .replace(/\r?\n/g, " <br/>"); // el espacio evita que se peguen las palabras si el salto se oculta
}

// Texto plano sin las marcas (para títulos de pestaña y buscadores).
function plano(texto = "") {
  return String(texto).replace(/\*/g, "").replace(/\s*\r?\n\s*/g, " ").trim();
}

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

  // Cambia en cada publicación, para que los navegadores no usen estilos viejos.
  eleventyConfig.addGlobalData("version", String(Date.now()));

  eleventyConfig.addFilter("marca", marca);
  eleventyConfig.addFilter("plano", plano);
  eleventyConfig.addFilter("parrafos", (texto = "") =>
    String(texto)
      .split(/\r?\n\s*\r?\n/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p>${marca(p)}</p>`)
      .join("")
  );
  eleventyConfig.addFilter("fecha", (d) =>
    d
      ? new Date(d).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
      : ""
  );
  eleventyConfig.addFilter("mesAnio", (d) =>
    d ? new Date(d).toLocaleDateString("es-ES", { month: "long", year: "numeric", timeZone: "UTC" }).replace(" de ", " ") : ""
  );
  eleventyConfig.addFilter("conAnio", (t = "") => String(t).replace("{año}", String(new Date().getFullYear())));
  eleventyConfig.addFilter("fechaISO", (d) => (d ? new Date(d).toISOString().slice(0, 10) : ""));
  eleventyConfig.addFilter("absoluta", (ruta, base) => (base ? base.replace(/\/$/, "") + ruta : ruta));

  // Publicaciones del Cuaderno abierto, de la más nueva a la más vieja.
  // Los borradores se ven en la vista previa local, pero no se publican.
  eleventyConfig.addCollection("cuaderno", (api) =>
    api
      .getFilteredByGlob("src/cuaderno-abierto/*.md")
      .filter((p) => !(esPublicacion && p.data.borrador))
      .sort((a, b) => b.date - a.date)
  );

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
