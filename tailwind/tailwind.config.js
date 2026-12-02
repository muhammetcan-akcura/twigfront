// Builds the site's Tailwind CSS once, instead of compiling it in every visitor's browser (cdn.tailwindcss.com).
// Same Tailwind version and default settings as the Play CDN the site used, so the output matches it.
//
// Rebuild after adding new Tailwind classes to a .twig file (run from the project folder):
//   npx tailwindcss@3.4.17 -c tailwind/tailwind.config.js -i tailwind/input.css -o netlify-deploy/tw.css --minify
// Then upload netlify-deploy to Netlify and raise TW_VER in html/layout.twig.
module.exports = {
    content: [
        './html/**/*.twig',
        './netlify-deploy/script.js',
        './netlify-deploy/css/*.css',
        './tailwind/extra-classes.html',
    ],
    theme: { extend: {} },
    plugins: [],
};
