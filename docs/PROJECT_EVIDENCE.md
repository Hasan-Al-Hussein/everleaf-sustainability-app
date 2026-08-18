# Project evidence and scope

## Provenance

Everleaf was developed by Team GreenVision for the Smart Mobile Application Contest at Khalifa University from 2 July 2025 to 10 September 2025.

The repository was reconstructed from the final application source plus the presentation materials used to demonstrate the project. The original working folder was preserved. This public release uses a clean tracked snapshot and a curated evidence set.

## Included evidence

- [Contest poster](presentation/everleaf-poster.pdf)
- [Presentation script](presentation/presentation-script.pdf)
- Authentic final application screenshots in `docs/screenshots/`
- Source code for the Expo client and Express chat service

## Evidence-backed capabilities

| Capability | Evidence in repository | Current boundary |
| --- | --- | --- |
| Daily eco challenges | Home screen and `app/(tabs)/index.tsx` | Local challenge rotation |
| Photo-based completion | Expo Image Picker integration | Image selection is not automated proof verification |
| Points, streaks, levels, badges | `contexts/GameContext.tsx` | In-memory prototype state |
| Categories and challenge ideas | Explore and category routes | Static content catalog |
| Environmental news | News screen and `services/newsService.ts` | Curated 2025 article snapshot, not a live news API |
| Donation pathways | Donate screen | External links; Everleaf does not process funds |
| Eco Friend | Client and Express service | Requires a separately hosted server and OpenAI key |

## Deliberate exclusions

- The Canva edit link, because it exposes an editable workspace rather than a public artifact
- Raw development attachments and historical error screenshots
- Local Replit and Expo caches
- Any claim that the prototype has measured environmental outcomes
- Any claim that photographs are verified automatically

## Team attribution

- Omar Yousef
- Hasan Al Hussein
- Yazan Khouli

Individual role assignments are not stated because the supplied project evidence identifies the contributors as one team without a reliable role breakdown.
