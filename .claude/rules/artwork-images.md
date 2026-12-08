---
paths:
  - "public/art/**"
  - "ACKNOWLEDGEMENTS.md"
  - "docs/asset-sources.md"
  - "docs/met-sources.md"
  - "docs/artwork-verification.md"
  - "copy/*-artworks.yaml"
---

# Artwork images and rights

Adding or replacing an artwork image needs all of the following in the same PR:

1. **A permitted source.**
   - Met: the object page must label the image Public Domain or Open Access (CC0).
   - MoMA: allowed only under MoMA's fair use terms for non-commercial education, with the artist, source and www.moma.org cited.
   - Any other source: stop and ask the user.
2. **The exact file from the museum's image link.** Never generate, upscale, crop, recolour or substitute an image, and never use a different version of the work. For example, MoMA's *The Potato Eaters* is a lithograph, not the oil painting.
3. **A file named after the artwork ID:** `public/art/<id>.jpg`.
4. **A provenance record:** a row in `docs/asset-sources.md` (MoMA) or `docs/met-sources.md` (Met) with the record and image URLs, plus notes from visually checking the downloaded file.
5. **A credit row in `ACKNOWLEDGEMENTS.md`**, and the artwork's `rights` field in `copy/*-artworks.yaml`.
6. **Accurate `alt` text** describing only what is visible, and observation questions checked against the actual image.

Don't remove or weaken attribution. Don't change `LICENSE`, `copy/LICENSE` or the copyright holder without the user's instruction.
