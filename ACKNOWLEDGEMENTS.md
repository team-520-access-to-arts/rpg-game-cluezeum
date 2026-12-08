# Acknowledgements and image rights

Cluezeum is an independent, non-commercial educational project. It is not affiliated with or endorsed by The Museum of Modern Art or The Metropolitan Museum of Art.

This project's code is under the [MIT License](LICENSE). Its original game writing in `copy/` is under [CC BY-NC 4.0](copy/LICENSE). **Neither license covers the artwork images in `public/art/`.** The rights below apply to them instead. If you reuse this project, check the rights for each image yourself.

## The Van Gogh Chapter: The Museum of Modern Art, New York

All five works are by Vincent van Gogh (1853–1890). The original works are in the public domain.

The image files are reproductions downloaded from MoMA's online collection. MoMA keeps its rights in them and does not release them under an open license. MoMA's [website terms](https://www.moma.org/about/about-this-site) allow fair use, which "includes the use of protected materials for noncommercial educational purposes, such as teaching, scholarship, research, criticism, commentary, and news reporting". For such uses, users "are welcome to [download files] without MoMA's express permission". This project uses the images on that basis, and cites the artist, the source and www.moma.org as the terms ask.

The images are not covered by this project's licenses. Anyone reusing them must keep to fair use under MoMA's terms. Any other use, including commercial use, needs a license: MoMA directs requests to Art Resource (North America) and Scala Archives (elsewhere), via its [image permissions page](https://www.moma.org/explore/collection/image_permissions).

| Image file | Work | Medium | Credit line | Collection record |
| --- | --- | --- | --- | --- |
| `starry.jpg` | *The Starry Night*, June 1889 | Oil on canvas | Acquired through the Lillie P. Bliss Bequest (by exchange) | [79802](https://www.moma.org/collection/works/79802) |
| `olive.jpg` | *The Olive Trees*, June–July 1889 | Oil on canvas | Mrs. John Hay Whitney Bequest | [80013](https://www.moma.org/collection/works/80013) |
| `roulin.jpg` | *Portrait of Joseph Roulin*, early 1889 | Oil on canvas | Acquired by exchange, 1989 (full credit in the MoMA record) | [79105](https://www.moma.org/collection/works/79105) |
| `potato.jpg` | *The Potato Eaters*, 1885 | Lithograph | Gift of Mr. and Mrs. A. A. Rosen | [64997](https://www.moma.org/collection/works/64997) |
| `gachet.jpg` | *Portrait of Dr. Gachet (Man with a Pipe)*, 1890 | Etching | Gift of Abby Aldrich Rockefeller | [71621](https://www.moma.org/collection/works/71621) |

Images: Vincent van Gogh, courtesy of The Museum of Modern Art, New York, http://www.moma.org.

## The Sky Archive: The Metropolitan Museum of Art, New York

All seven works are in the public domain. Each object page labels its image Public Domain, and the images are released under the Met's [Open Access policy](https://www.metmuseum.org/perspectives/open-access-at-the-met) as [CC0](https://creativecommons.org/publicdomain/zero/1.0/). No permission is needed. The credit below is a courtesy.

| Image file | Work | Medium | Credit line | Collection record |
| --- | --- | --- | --- | --- |
| `met-dawn.jpg` | Joseph Michael Gandy, *Landscape with rising sun, December 1, 1828, 8:30 a.m.*, 1828 | Watercolor over graphite | Harry G. Sperling Fund, 2005 · 2006.46 | [370637](https://www.metmuseum.org/art/collection/search/370637) |
| `met-sunset.jpg` | Eugène Delacroix, *Sunset*, ca. 1850 | Pastel on blue laid paper | Gift from the Karen B. Cohen Collection of Eugène Delacroix, in honor of Philippe de Montebello, 2014 · 2014.732.4 | [342992](https://www.metmuseum.org/art/collection/search/342992) |
| `met-paris.jpg` | Charles Marville, *[Cloud Study, Paris]*, 1856–1857 | Albumen silver print from glass negative | Purchase, The Horace W. Goldsmith Foundation Gift, through Joyce and Robert Menschel, 1987 · 1987.1094 | [265131](https://www.metmuseum.org/art/collection/search/265131) |
| `met-sea.jpg` | Gustave Le Gray, *Mediterranean Sea - Sète*, 1857 | Albumen silver print from two glass negatives | Gilman Collection, Purchase, Robert Rosenkranz Gift, 2005 · 2005.100.48 | [283124](https://www.metmuseum.org/art/collection/search/283124) |
| `met-gouache.jpg` | Jervis McEntee, *Cloud Study (recto, from sketchbook)*, 1869 | White gouache on blue paper | Morris K. Jesup Fund, 1982 · 1982.217.4b | [15505](https://www.metmuseum.org/art/collection/search/15505) |
| `met-clouds.jpg` | John Singer Sargent, *Clouds*, 1897 | Watercolor on white wove paper | Gift of Mrs. Francis Ormond, 1950 · 50.130.30 | [12062](https://www.metmuseum.org/art/collection/search/12062) |
| `met-sketch.jpg` | William Trost Richards, *Sketch of Clouds and Sea (from Sketchbook VII)*, 1886 | Graphite on off-white wove paper | Purchase, Gifts in memory of Stephen D. Rubin, 1992 · 1992.2.1rr recto | [15382](https://www.metmuseum.org/art/collection/search/15382) |

Images courtesy of The Metropolitan Museum of Art, New York.

## Museum text

Artwork introductions paraphrase the linked museum records. Titles, dates, media and credit lines follow those records. How each was checked is recorded in [docs/asset-sources.md](docs/asset-sources.md) and [docs/met-sources.md](docs/met-sources.md).

## Software and fonts

| Component | Use | License |
| --- | --- | --- |
| [React](https://react.dev) and React DOM | Interface | MIT |
| [Lucide](https://lucide.dev) (`lucide-react`) | Icons | ISC |
| DM Sans, DM Mono, Libre Caslon Display | Typefaces, loaded from Google Fonts, not bundled | SIL Open Font License 1.1 |

Build and test tools (Vite, TypeScript, Vitest, Playwright, `yaml`) are used only during development. They are not shipped with the app.

## Keeping this file accurate

When you add or replace an image, add a row here and set the artwork's `rights` field in `copy/`. The app shows that field in its credits list. Record where the image came from in the matching `docs/` file.
