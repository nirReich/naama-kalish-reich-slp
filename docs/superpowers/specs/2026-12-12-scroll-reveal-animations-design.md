# Homepage Entrance and Scroll Reveal Design

## Intent

Add gentle entrance motion to the bilingual speech-language therapy homepage so the page feels polished and welcoming while keeping its existing content, layout, and navigation intact.

## Selected approach

Use CSS Modules for visual transitions and the native `IntersectionObserver` API to reveal content as it enters the viewport. This avoids adding an animation dependency and fits the existing component architecture.

## Behavior

- On initial render, animate the hero copy and image into place with a short fade and upward movement, using a small stagger between the copy and visual.
- As the visitor scrolls, reveal the main content sections and service cards once when they enter the viewport.
- Keep revealed content visible when the visitor scrolls back up.
- Respect `prefers-reduced-motion`: render all content immediately without transitions or transforms.
- Keep all animation decorative; content remains in the document and available to assistive technology.

## Scope and constraints

- Preserve Hebrew and English content, RTL/LTR behavior, responsive layouts, and existing section links.
- Use the current CSS Module styling approach and a small reusable reveal primitive.
- Do not add an animation package or change copy or layout.
- The reference site could not be inspected for exact motion timings through available browser tools, so the implementation will use restrained fades and short vertical movement consistent with the current visual design.

## Other approach considered

Framer Motion would provide more detailed orchestration but adds a dependency and runtime weight for the limited effects requested. The user selected the CSS and IntersectionObserver approach.
