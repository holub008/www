module.exports = function (eleventyConfig) {
  // Legacy pages and assets are copied verbatim, never treated as templates.
  eleventyConfig.addPassthroughCopy({ public: "." });
  eleventyConfig.addPassthroughCopy({ "content/assets": "assets" });

  return {
    dir: { input: "content", output: "dist" },
    templateFormats: ["md", "njk"],
    markdownTemplateEngine: false,
    htmlTemplateEngine: false,
  };
};
