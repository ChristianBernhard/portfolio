# Image asset conventions

- `photos/` contains reusable documentary photography shared across pages.
- `speaking/gallery/` contains original event photos used by the Speaking page.
- `speaking/thumbnails/` contains designed 16:9 stage artwork used by the flagship carousel and related CANCOM chapters.
- `logos/` contains imported brand marks used through Next.js.
- Route-specific images that only belong to one article or speaking entry stay beside that route.
- Public assets that must be addressed by URL live in `public/` and use lowercase kebab-case names.

Use descriptive lowercase kebab-case filenames. Avoid sequence names such as `image-2.jpg` and keep an original photo separate from a designed thumbnail when both are used.
