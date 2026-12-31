import type { CollectionConfig } from 'payload';

const ALLOWED_UPLOAD_MIME_TYPES = [
    'image/png',
    'image/jpeg',
    'image/gif',
    'image/webp',
    'image/avif',
    'image/svg+xml',
    'video/mp4',
    'video/webm',
];

const UPLOAD_GUIDANCE =
    "PNG, JPEG, GIF, WebP, AVIF, SVG, MP4, or WebM. Export screen recordings as MP4: they're a fraction of a GIF's size and start playing right away.";

const MEDIA_CACHE_CONTROL = 'public, max-age=86400, s-maxage=31536000';

export const Media: CollectionConfig = {
    slug: 'media',
    admin: {
        description: UPLOAD_GUIDANCE,
    },
    upload: {
        mimeTypes: ALLOWED_UPLOAD_MIME_TYPES,
        modifyResponseHeaders: cacheMediaFile,
    },
    access: {
        read: () => true,
    },
    fields: [
        {
            name: 'alt',
            type: 'text',
        },
    ],
};

function cacheMediaFile({ headers }: { headers: Headers }): Headers {
    headers.set('Cache-Control', MEDIA_CACHE_CONTROL);

    return headers;
}
