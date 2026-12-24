# Kalen Benakafil Design Brief

## 1. Purpose

This document defines the visual and interaction direction for the public and
staff-facing Next.js frontend. It is a design brief, not a request to replace
the existing information architecture or change application behavior.

The result must feel like a community organization rooted in Gondar, Ethiopia:
warm, grounded, local, clear, and trustworthy. It must not resemble a technology
startup, a generic NGO template, or a marketing template.

## 2. Experience Goals

The primary visitor tasks are:

1. Understand what Kalen Benakafil does.
2. Volunteer.
3. Attend an event.
4. Contact the organization.

These actions must be easy to find on mobile and desktop. The home page should
communicate the organization quickly rather than beginning with decorative
content or invented claims.

Design for:

- Phones at 360px wide and above.
- Slow or intermittent connections.
- English and Amharic.
- Light and dark appearance.
- Visitors who may use a keyboard, screen reader, zoom, or reduced-motion setting.

## 3. Art Direction

Use a "Gondar stone" visual language:

- Lime plaster, pale stone, basalt, terracotta, and highland green.
- Quiet surfaces and thin dividers.
- Real local photography when available.
- Practical hierarchy with left-aligned text.
- Straightforward card and form layouts.
- Almost no shadows and no ornamental complexity.

The design should feel like a real organization, not a campaign pitch. Prefer
plain, specific, human language and factual content.

### Do

- Use local, relevant images that support a real program or community moment.
- Use one clear primary action per major section.
- Preserve strong text contrast and generous readability.
- Keep repeated layouts consistent and recognizable.
- Reserve bright yellow for rare, meaningful emphasis.

### Do not

- Use gradients.
- Use glowing circles or blur effects.
- Use glass or frosted surfaces.
- Use uppercase labels with tracked letter spacing.
- Add `01`, `02`, `03`, or other decorative sequence markers.
- Invent statistics, testimonials, awards, partners, or milestones.
- Use stock-photo-style people or staged fake content.
- Add card hover lift.
- Fade or reveal every section on page load or scroll.
- Replace real content with placeholder marketing copy.

## 4. Color Tokens

Colors must be defined through the existing Tailwind v4 `@theme` and semantic
custom-property system. Do not introduce hardcoded one-off colors in components
without a token.

### Light theme

| Role | Token | Hex |
|---|---|---|
| Lime plaster background | `lime-plaster` / background | `#F4F3EF` |
| Surface | `surface` | `#FFFFFF` |
| Basalt text | `text` | `#262422` |
| Castle stone accent | `stone` | `#7A5640` |
| Highland green action | `primary` | `#1E5B43` |
| Adey yellow highlight | `highlight` | `#F0B323` |
| Muted text | `muted` | `#625C55` |
| Borders | `border` | `#D9D4CB` |
| Danger | `danger` | `#A3332D` |

Adey yellow is a highlight, not a default button or background. Dark text must be
used on its light surface.

### Dark theme

| Role | Hex |
|---|---|
| Background | `#171513` |
| Surface | `#221F1C` |
| Text | `#F1EFEA` |
| Muted text | `#BDB6AD` |
| Borders | `#3D3833` |
| Green / primary action | `#8FC7A6` |
| Stone accent | `#D1A98A` |
| Adey yellow highlight | `#F0B323` |
| Danger | `#FF9A8B` |

In dark mode, primary buttons use the basalt `#262422` text on the light green
`#8FC7A6` surface.

## 5. Typography

Use a bilingual font pairing:

- Headings: Noto Serif plus Noto Serif Ethiopic.
- Body and UI: Noto Sans plus Noto Sans Ethiopic.

Load the fonts with `next/font` so that fonts are self-hosted. Keep the existing
Next.js/localized application structure and only add the font configuration
needed for this system.

Typography requirements:

- Body text is at least 16px.
- Amharic text uses a taller line height.
- Amharic text has no letter-spacing.
- Heading hierarchy remains clear without oversized or dramatic display text.
- Amharic text must not be squeezed, translated with English punctuation assumptions,
  or styled using English-only tracking.
- Long organization names and labels must wrap without overlap.

The text alignment is left-aligned for both languages. Do not use centered body
copy, except for a genuinely appropriate small status or dialog state.

## 6. Shape and Depth

Use only these shape rules:

| Element | Radius |
|---|---|
| Buttons | 6px |
| Inputs | 6px |
| Cards | 10px |
| Home hero arch | Signature arch only |
| Event/news feature-image arch | Signature arch only |

Everything else stays simple. Do not round every section or introduce new
decorative shapes.

Use thin borders and low-key separation. Almost no shadow is allowed. If a shadow
is necessary for a dropdown or modal, keep it restrained and only where elevation
communicates a real layer.

## 7. Signature Arch

A semicircular arch inspired by Gondar castle windows may appear only around:

- The home hero image.
- Featured event images.
- Featured news images.

No other component, avatar, icon container, card, control, or decorative section
should use the arch. The normal shape rules remain in effect elsewhere.

The arch must not:

- Clip text or essential controls.
- Reduce image legibility or create text contrast problems.
- Use a different or invented architecture motif.
- Become a repeated decoration throughout the site.

On narrow screens, preserve a useful image aspect ratio and avoid cropping names,
dates, people, or important image content unnecessarily.

## 8. Components

Use the existing shared UI primitives and patterns. Do not add UI libraries.

### Buttons

- 44px minimum touch height.
- 6px radius.
- Clear visible keyboard focus.
- One clear primary style and one secondary style.
- Primary action: highland green in light mode.
- Dark-mode primary: basalt text on light green.
- Destructive actions use the danger token and a confirmation pattern.

Button labels should be concise and task-oriented, such as "Volunteer",
"View events", or "Contact us". Avoid vague or purely decorative calls to action.

### Inputs and forms

- 6px radius.
- At least 44px touch height.
- Persistent visible labels.
- Visible validation states using the danger token.
- Helpful errors next to the field, not only in a toast.
- Bilingual fields keep both translations visible and directly editable.
- Amharic fields use the Amharic font and taller text line heights.

### Cards

- 10px radius.
- Thin border.
- No hover lift.
- Restrained image ratio.
- Left-aligned title and supporting text.
- Use Adey yellow only as a rare highlight or status, not as a default card color.

### Dialogs and menus

- Preserve the existing keyboard-trapping and Escape-dismiss behavior.
- Provide visible focus states.
- Discard confirmation must remain accessible.
- Keep mobile menus and drawers within the 360px layout and avoid horizontal
  overflow.

## 9. Home Page Pattern

The home page should answer "What do you do here?" before presenting secondary
content.

A recommended page flow is:

1. Localized header and language/theme controls.
2. Hero with the organization purpose and the strongest primary action.
3. The signature arch only on the hero image.
4. A short explanation of the organization and its work.
5. Upcoming events.
6. Latest news.
7. Volunteer and contact pathways.
8. Localized footer.

Do not add invented metrics or claims around the hero. Keep the static hero
available if the optional carousel or API content is unavailable.

## 10. Event and News Patterns

Featured event and news images may use the signature arch. Standard cards remain
simple rectangular or 10px-radius surfaces.

Feature cards should include:

- A clear title.
- A concise summary.
- Relevant date or location when applicable.
- An obvious text link or action.

Do not imply that an event or post is available for signup or reading if it is
not. Preserve API fallback behavior and missing-translation notes.

## 11. Navigation

Navigation must remain understandable in both languages and both themes.

- Public navigation collapses to a mobile menu on small screens.
- Controls remain at least 44px tall.
- Language switching preserves the current route and selected content locale.
- Theme selection preserves `data-theme` behavior and the persisted preference.
- The active destination should be clear without relying on color alone.
- Skip navigation, labels, aria attributes, and existing routes must remain intact.

The dashboard may continue to use its icon navigation and small-screen bottom
navigation pattern. It must not hide essential labels or create viewport overflow.

## 12. Accessibility

Accessibility is a required acceptance condition.

- Meet WCAG AA text and UI contrast in light and dark themes.
- Keep visible keyboard focus for links, buttons, inputs, dialogs, menus, and
  custom controls.
- Maintain 44px minimum touch targets.
- Use semantic HTML and existing accessible names.
- Do not communicate state through color alone.
- Provide text alternatives for meaningful images.
- Mark decorative images appropriately.
- Preserve route, API, auth, role, `data-theme`, ARIA, ID, and test CSS contracts.
- Respect `prefers-reduced-motion`; do not use motion that cannot be disabled.
- Refrain from scroll reveals, parallax, looping motion, and unnecessary animation.
- The interface must remain usable at 360px with no horizontal page overflow.

## 13. Motion

Motion must be limited and useful.

- Use it for necessary state transitions or carousel behavior.
- Respect reduced motion.
- Do not add fade-ins to every section.
- Do not add card hover lift.
- Do not introduce entrance animation for below-the-fold content.
- If the home carousel is used, maintain controls for previous, next, pause, and
  resume and honor the existing reduced-motion behavior.

## 14. Localization

The site uses English and Amharic with localized routes.

- Add all new UI text to `front-end/messages/en.json`.
- Add the matching text to `front-end/messages/am.json`.
- Add all drafted Amharic text to `docs/i18n-review.md` marked for native review.
- Keep admin-editable text working through `block()` /
  `getSiteBlockText` and site settings.
- Preserve the existing fallback behavior for missing translations.
- Amharic dates use the existing Ethiopian calendar locale behavior.
- Use no mocked or fabricated organization text: content must come from existing
  site settings, blocks, API data, or explicitly supplied source copy.

Do not introduce a separate localization system or replace the existing
next-intl structure.

## 15. Performance and Slow Connections

The design should remain usable on slow mobile connections.

- Prioritize server-rendered text and the static hero.
- Reserve intrinsic image dimensions.
- Use responsive image variants.
- Lazy-load below-the-fold images.
- Avoid oversized hero media.
- Do not add third-party scripts or fonts.
- Do not add UI libraries.
- Keep CSS small and semantic.
- Avoid repeated or unnecessary API requests.
- Preserve cache and ISR behavior for public content.

## 16. Implementation Guardrails

When this brief is implemented:

- Reuse existing components and route names.
- Keep CSS classes used by end-to-end tests unchanged unless tests are deliberately
  migrated with the implementation.
- Keep existing IDs, ARIA labels, API calls, authentication, roles, and locale
  behavior unchanged.
- Keep public and staff content editable through the existing services.
- Do not introduce any new package dependency.
- Do not move trust-sensitive values into client input.
- Do not hardcode secrets or environment-specific configuration.

## 17. Acceptance Checklist

The visual implementation is complete when:

- [ ] The home page quickly explains the organization and offers volunteer,
      event, and contact pathways.
- [ ] The light and dark palettes match the specified values and remain AA
      contrast compliant.
- [ ] Noto Serif and Noto Sans families load through `next/font` with Ethiopic
      fallbacks.
- [ ] Amharic copy has taller line height and no letter spacing.
- [ ] The semicircular signature arch appears only on the home hero and
      event/news feature images.
- [ ] Cards use 10px radius, controls use 6px radius, and borders/shadows remain
      restrained.
- [ ] No gradient, glass effect, glow, decorative sequence, stock image, fake
      statistic, lift-on-hover, or broad section fade is introduced.
- [ ] English and Amharic routes work at 360px with no overflow.
- [ ] Keyboard focus is visible and all interactive targets are at least 44px.
- [ ] Reduced motion is respected.
- [ ] Existing routes, API calls, auth, roles, `data-theme`, ARIA labels, IDs,
      and test CSS names remain compatible.
- [ ] Admin-editable text continues to use existing blocks and site settings.
- [ ] New UI copy exists in both language catalogs and is recorded for native
      Amharic review.
