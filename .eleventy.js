module.exports = function (eleventyConfig) {
    // 静的ファイルをそのまま出力フォルダへコピー
    eleventyConfig.addPassthroughCopy("src/css");
    eleventyConfig.addPassthroughCopy("src/images");
    eleventyConfig.addPassthroughCopy("src/js");
    
    return {
        // 入力・出力フォルダの設定
        dir: {
            input: "src",
            output: "_site",
            includes: "_includes",
            data: "_data"
        },

        // 使用するテンプレート形式
        templateFormats: ["njk", "md", "html"],

        // HTMLやMarkdownを処理するエンジン
       htmlTemplateEngine: "njk",
       markdownTemplateEngine: "njk",
    };
};