# Diart marketing website

The single marketing website lives in `dist/index.html`. The branding project remains separate in `designos-brand`.

Run from this directory:

```sh
python3 -m http.server 8766 --directory dist
```

Open http://localhost:8766/. `version-1.html` remains as a compatibility URL for existing review links. Versions two and three and the comparison switcher have been removed.

For a separate Vercel project connected to this repository, set Root Directory to `designos-marketing/dist`, Framework Preset to Other, and use no build command. This directory contains the ready-to-serve static website.

## Content and integration boundaries

The product story is based on the supplied business/marketing design brief. Campaign images and website previews are illustrative. Generation, uploads, authentication, checkout, handoff export, and email delivery are not connected. Controls disclose these boundaries. Pricing is a draft, and role-based quotes are explicitly labeled illustrative rather than presented as customer endorsements.

## Reference direction

The supplied references were used as layout/motion inspiration, with original DIART copy and assets:

- https://lunera.framer.ai/ — tier hierarchy and pricing composition.
- https://sarofinance.framer.website/ — asymmetric feature grids, live UI fragments, product-story pacing.
- https://21st.dev/ — interactive component and folder presentation direction.
- Additional supplied mood references: https://thrum.framer.website/, https://remembers.framer.website/, https://euphoria-template.framer.website/. These were not reliably accessible in the research tool.

## Verification

- JavaScript syntax check: `node --check dist/app.js` passed.
- Browser inspected all three desktop hero treatments.
- Browser checked each concept at 390px width: document width equals viewport width, no horizontal page overflow.
- Verified yearly pricing changes $12/$24 to $9/$18 monthly equivalents and updates disclosure.
- Verified folder modal opens/closes, artifact tab selected state, FAQ expansion.
- No broken images on inspected version 1/2 pages; no browser console errors in the inspected workspace page.
- Local review only; not pushed or deployed.

## Campaign Studio revision

Replaced the post-hero intro band with a full-viewport dark creative corridor based on the supplied Endless component reference. The animation loops autonomously; native scrolling advances depth, fades the central prompt, and blooms into the next feature section. Reduced motion uses a static alternative. All presentation frame rotations were removed across the concepts. Five finished raster campaigns replace photo-plus-HTML-text campaign previews; see `GRAPHICS-PROMPTS.md` for the generation prompt set and asset paths.

Revision verification: inspected the updated hero and looping corridor in-browser; checked scroll progress at the corridor exit and the overlapping feature entrance; checked 390px mobile rendering (390px document width, no broken images). Browser console reported no errors. Both JavaScript files pass `node --check`.

## UI generation positioning

The primary product story is now generating UI images for dashboards, mobile apps, ecommerce, and websites, then using those images plus assets/colors/type as a reference for an AI builder. Added five raster examples, a UI showcase, full-size image dialogs/download links, and UI-first hero demos. All five existing campaign graphics remain in the corridor and gallery. The website example was revised to a familiar SaaS page (Orbit) with a hero, product preview, and next feature section; the earlier architecture asset is retained but no longer used. Exact generation prompts are saved in `UI-IMAGE-PROMPTS.json` and `UI-WEBSITE-REVISION.json`.

Verified desktop hero and image dialog, product navigation, mixed corridor with every existing campaign, mobile image dialog, and 390px widths across all three concepts. No duplicate IDs or broken loaded images in inspected pages; no console errors. JavaScript syntax checks pass. UI image downloads are local source assets; generation/account/checkout backends remain unconnected.

## Centered hero product demo

The first concept now has centered copy above a warm framed, looping product animation. See `HERO-STORYBOARD.md` for timing, implementation, asset provenance, and verification. The previous dashboard catalog section is removed; a concise workflow explanation takes its place.

The Campaign Studio hero now uses a continuous 46-second walkthrough with equal connected grids (six UI screens, nine campaigns), named collaboration cursors, camera focus, and a dark artifact scene. See HERO-STORYBOARD.md and HERO-EXPANSION-PROMPTS.json. Review locally before publishing.
