const site = require('./build/constants');

/**
 * Build / deploy settings for the shared `website-deploy` tool (global command, not a dependency).
 * siteUrl, homes, sitemap(), pages(), IndexNow key… are derived from the site constants.
 */
module.exports = {
    build: {
        site,
        siteName: 'Spinner Wheel Names',
        screenshotFallback: 'img/screenshots/1.webp',
        noFallbackPaths: ['geo.compare_col_b']
    },
    // og:image size the pages declare (SHARED_SITE_META): `preview` shoots exactly this size.
    preview: {
        width: Number(site.SHARED_SITE_META.og_image_width),
        height: Number(site.SHARED_SITE_META.og_image_height)
    }
};
