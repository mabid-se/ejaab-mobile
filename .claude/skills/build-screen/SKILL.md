---
name: build-screen
description: Build or change a mobile screen, form or component to our design, accessibility, translation and privacy rules. Use for all interface work.
---

# Build a screen

## Steps

1. Look for a component to reuse first.
2. Keep components for display only; logic goes in `src/hooks`.
3. Build **every state**: loading, empty, error with retry, offline, and the normal one with very long text.
4. Put all text in the translation files.
5. Check a small Android phone and an iPhone, in left-to-right and right-to-left. If you can't run a device, say so and list what the owner should check.

## Layout

- Design tokens for colours, spacing and fonts. No inline styles.
- Use start and end instead of left and right, so right-to-left works.
- Respect the notch and home bar. The keyboard must never cover the active field.
- Long lists use a virtualised list, not a scroll view.
- 200 lines at most. Split by responsibility.

## Accessibility

- Every control has a label and a role for screen readers.
- Touch targets at least 48 by 48. Text contrast at least 4.5:1.
- The layout still works with the phone's large text setting.
- Never show status by colour alone.

## Privacy

- Screens with photos or chats use screenshot protection (DEC-083).
- Blurred photos arrive **already blurred from the API**. Never download the clear photo and hide it.
- Push notifications use generic text: no names or message content (DEC-152).
- Ask for camera or notification permission only when it is needed, and explain why first.
