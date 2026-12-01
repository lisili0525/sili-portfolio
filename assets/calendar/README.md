# Life calendar illustrations

## Active panoramic artwork

The six `*-wide-v1.png` files replace the square atlas tiles in the live calendar. Each is a newly generated standalone panoramic illustration (1942 × 809, approximately 2.4:1), composed for the actual calendar illustration slot. `Calendar.jsx` renders native images with the same 2.4:1 slot and `object-fit: cover`; no nonuniform scaling. Exact prompts, reference, original generated paths, and repository destinations are recorded in `wide-v1-provenance.json`. The built-in imagegen tool generated them; the PNGs are copied unchanged. The old atlas is retained as history and no longer rendered or published.

## Historical atlas

`chapters-v1.png` is an original six-tile illustration atlas generated with the built-in imagegen tool on November 27, 2026. It is decorative concept-based artwork, not a documentary depiction of the owner's schools, lab, or workplace.

Reference: `concepts/calendar-flip-concept-v1.png`, approved by the owner before implementation.

Generation prompt: Create a production illustration atlas for the approved warm hand-drawn wall-calendar concept. A strict edge-to-edge 3-column, 2-row grid, six equally sized illustrations, no gutters, borders, typography, calendar hardware, signage, logos, or watermark. Warm ochre/sage/soft blue palette, brown ink outlines, broad painted colors, cozy cartoon rendering. Top row: leafy New Jersey secondary-school neighborhood; Penn State-inspired green campus with a columned building; Madison lakeshore path with distant capitol dome. Bottom row: symbolic biomedical research desk with computer, notebook and microscope; graduation cap and books by the Madison lakeshore; Shenzhen-inspired camera testing desk and urban skyline. Use the concept only for illustration style, and keep the atlas geometry flat and regular.

Generated original: `/Users/lisili/.codex/generated_images/01a21ee8-d443-74d3-89c1-b14c20f24854/exec-144d9c42-16d3-4d8b-8c9f-b9a1b30d55fd.png`. Copied unchanged into the repository. CSS selects each sixth of the atlas. Biographical copy is real HTML from `src/data/calendar.js`, never generated text embedded in the artwork.
