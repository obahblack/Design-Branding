# Hero walkthrough — current review

Centered heading: “Your next UI. Picture it. Then build it.”

The full loop takes approximately 18 seconds. Prompt, UI exploration, and campaign scenes run at 2.6× timeline speed; artifact construction runs at 1.9×. Overview is the selected UI screen. Selection cursor travel takes roughly 0.25 seconds. UI and campaign zoom holds are shortened, with 0.85-second camera transitions.

The dark artifact canvas contains three side-by-side live HTML storefront pages: homepage, collection, and product details. A coordinated fictional sneaker shop includes four product photographs, names, prices, collection categories, color options, size choices, shipping information, and an add-to-bag control. Pages build in phases and keep their dimensions during camera zoom.

Generated product photography: dist/assets/storefront-sneakers.png. This is a four-product photography atlas rendered in 11 placements. Created using the built-in image_gen tool; exact prompt saved in STOREFRONT-PHOTOGRAPHY-PROMPT.txt. Existing assets preserved.

Validation: JavaScript syntax passed. Browser visual review confirmed the three storefront pages with merchandise photography and structured product details. Six product cards and eleven photo placements verified; browser console reported no errors. Playback restarted for review. No GitHub push or deployment performed.

The opening frame is now centered at a compact 680 × 350 px on desktop (300 px tall on mobile), then expands smoothly to the full product stage as the prompt is sent. Playback waits for the frame to enter view (12% visibility) or pointer/focus interaction, continues after the pointer leaves, and suspends offscreen. Explicit pause remains respected. Reduced motion keeps a static product view. Browser verification confirmed compact 680 × 350 and expanded 1184 × 705 dimensions with no console errors.

Continuous-view looping: once the expanded frame is at least 60% visible it stays expanded across the loop, with the prompt centered inside. Dropping below that visibility clears the size latch, allowing the compact opening on partial-view loops. The ending now returns to the prompt immediately after the storefront close-up, with a short crossfade. UI, refinement, campaign, and artifact chats each show timed upward-flowing work steps and a final output summary; no loaders added. Browser screenshot confirmed the new feedback panel; no console errors.
