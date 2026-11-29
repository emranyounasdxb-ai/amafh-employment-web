# Legacy WordPress media

Imported from https://amafhemployment.ae/ on 29 November 2026.

## Images for the new website

`originals/` contains the source files for all 90 images listed in the WordPress
Media Library: 55 PNG, 34 JPEG, and 1 WebP. Original filenames and the WordPress
year/month folder structure are preserved.

- `wordpress-media-library.json`: WordPress media metadata, including alt text,
  dimensions, and generated image sizes.
- `download-report.json`: local file paths, source URLs, byte sizes, SHA-256
  hashes, and backup verification results.

## Full uploads backup

The complete cPanel uploads archive and its extracted contents are stored locally
at:

```text
backups/wordpress/2026-11-29/
  amafh-uploads-2026-11-29.zip
  archive.sha256
  uploads/
```

The full archive contains 4,287 files, including uploaded images, thumbnails,
optimized copies, Elementor assets, template kit files, and other plugin files.
The ZIP passed its CRC integrity check, and all 90 library image source files
were found in the archive.

`backups/` is excluded from Git. The reusable original images and their inventory
are kept under `media/`.

This is a media backup. It does not include the WordPress database, themes, or
plugins installed outside the uploads folder.
