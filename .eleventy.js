module.exports = function (eleventyConfig) {
    return {
        // 入力・出力フォルダの設定
        dir: {
            input: "src",
            output: "_site",
            includes: "_includes",
            data: "_data"
        },

        // 試用するテンプレート形式
        templateFormats: ["njk", "md", "html"],

        // HTMLやMarkdownを処理するエンジン
       htmlTemplateEngine: "njk",
       markdownTemplateEngine: "njk",
    };
};