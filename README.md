<p align="center">
  <img src="docs/visuals/readme-hero.svg" alt="Everleaf sustainability app by Team GreenVision" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/Hasan-Al-Hussein/everleaf-sustainability-app/actions/workflows/ci.yml"><img alt="Quality checks" src="https://github.com/Hasan-Al-Hussein/everleaf-sustainability-app/actions/workflows/ci.yml/badge.svg" /></a>
  <img alt="Expo 54" src="https://img.shields.io/badge/Expo-54-000020?logo=expo&logoColor=white" />
  <img alt="React Native 0.81" src="https://img.shields.io/badge/React_Native-0.81-61DAFB?logo=react&logoColor=06131f" />
  <img alt="TypeScript 5.9" src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white" />
  <img alt="Node.js 20 or newer" src="https://img.shields.io/badge/Node.js-20%2B-339933?logo=nodedotjs&logoColor=white" />
  <img alt="Portfolio prototype" src="https://img.shields.io/badge/status-portfolio_prototype-71c562" />
</p>

<p align="center">
  <strong>A cross-platform sustainability engagement app that turns everyday choices into visible progress.</strong><br />
  Daily eco challenges, gamified learning, curated environmental content, donation pathways, and a server-backed AI companion.
</p>

<p align="center">
  <a href="#product-experience">Product</a> ·
  <a href="#technical-architecture">Architecture</a> ·
  <a href="#run-it-locally">Setup</a> ·
  <a href="#project-evidence">Evidence</a>
</p>

## Project at a glance

| | |
| --- | --- |
| **Team** | GreenVision: Omar Yousef, Hasan Al Hussein, Yazan Khouli |
| **Project period** | 2 July 2025 - 10 September 2025 |
| **Context** | Smart Mobile Application Contest, Khalifa University |
| **Client** | Expo Router, React Native, TypeScript |
| **Service** | Express with a server-side OpenAI integration |
| **Purpose** | Make sustainable action approachable, repeatable, and rewarding |

Everleaf connects awareness with action. Users receive practical challenges, submit a photo from the camera or gallery, earn progress, explore sustainability categories, read environmental content, follow trusted donation links, and ask Eco Friend for guidance.

## Product experience

<table>
  <tr>
    <td align="center" width="33%"><img src="docs/screenshots/home.jpg" alt="Everleaf home screen showing a daily eco challenge" width="255" /></td>
    <td align="center" width="33%"><img src="docs/screenshots/challenge.jpg" alt="Everleaf challenge completion flow" width="255" /></td>
    <td align="center" width="33%"><img src="docs/screenshots/categories.jpg" alt="Everleaf sustainability category explorer" width="255" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Daily action</strong><br />A focused challenge with points and photo evidence.</td>
    <td align="center"><strong>Positive reinforcement</strong><br />Completion feedback keeps the interaction lightweight.</td>
    <td align="center"><strong>Structured discovery</strong><br />Seven themes organize practical sustainability ideas.</td>
  </tr>
</table>

### Core capability map

| Surface | What it demonstrates | Implementation |
| --- | --- | --- |
| Daily challenge | Action prompt, points, camera and gallery flow | Expo Image Picker and challenge rotation |
| Progress system | Points, streaks, levels, badges, leaderboard | Typed React Context state |
| Explore | Transportation, waste, energy, plants, water, food, and conservation | Expo Router category routes |
| Eco News | Filtered environmental reading experience | Curated article snapshot with external links |
| Donations | Clear routes to environmental organizations | External-link handoff, no payment processing |
| Eco Friend | Contextual sustainability guidance | Express API and OpenAI, with offline client fallbacks |

<p align="center">
  <img src="docs/visuals/feature-loop.svg" alt="Everleaf engagement loop from discover to act to reflect and continue" width="100%" />
</p>

## Eco Friend AI assistant

Eco Friend is a context-aware sustainability assistant built into the app. The React Native client sends a bounded user message and a limited conversation history to an Express REST API. The service validates the request, applies a sustainability-focused system prompt, calls the OpenAI API, and returns a compact response contract to the client.

The integration was designed around a clear security boundary: the OpenAI API key and model configuration remain server-side, request origins can be restricted, JSON payloads are capped at 16 KB, and the client provides useful offline fallbacks when the service is unavailable. This demonstrates practical AI product integration rather than exposing a model key directly from a mobile or browser bundle.

## Technical architecture

<p align="center">
  <img src="docs/visuals/architecture.svg" alt="Everleaf client and server architecture with a protected API key boundary" width="100%" />
</p>

The client is deliberately separated from the model provider. It knows only `EXPO_PUBLIC_API_BASE_URL`; the Express service owns `OPENAI_API_KEY`, validates message size and history, restricts request origins when configured, and returns a small response contract. Provider credentials never belong in a browser or mobile bundle.

The daily challenge sequence also uses the full challenge collection instead of a hard-coded rotation length. CI verifies TypeScript, ESLint, and a static Expo web export on every push and pull request.

Read the deeper [architecture notes](docs/ARCHITECTURE.md).

## Engineering decisions

- **Cross-platform first:** one Expo codebase supports Android, iOS, and web development.
- **Typed navigation and state:** TypeScript and Expo Router keep screens and data flow explicit.
- **Hardware-aware interaction:** camera and gallery access connect digital rewards to real-world action.
- **Small trust boundary:** only the server handles the OpenAI credential.
- **Failure-aware chat:** the interface retains helpful offline responses when the service is unavailable.
- **Evidence over claims:** the README distinguishes implemented interaction from future production work.

## Prototype boundaries

Everleaf is a contest prototype, not a deployed impact-measurement platform.

- Progress, badges, and leaderboard data are currently stored in memory.
- Selected photos are challenge evidence in the interface; they are not automatically verified.
- News content is a curated 2025 snapshot, not a live newsroom API.
- Donation buttons open third-party pages; Everleaf does not collect or transfer money.
- Eco Friend requires a separately running API service and an OpenAI project key.

These boundaries are documented so reviewers can evaluate the work accurately and see the clearest production roadmap.

## Run it locally

### Prerequisites

- Node.js 20 or newer
- npm
- Expo Go or an Android/iOS simulator for native testing
- An OpenAI API key only if Eco Friend is required

### Install and configure

```powershell
git clone https://github.com/Hasan-Al-Hussein/everleaf-sustainability-app.git
Set-Location everleaf-sustainability-app
npm ci
Copy-Item .env.example .env
```

Set `OPENAI_API_KEY` in `.env`. Keep the key on the server. For a physical device, replace `localhost` in `EXPO_PUBLIC_API_BASE_URL` with the development machine's reachable LAN address.

### Start the chat service

```powershell
npm run server
```

### Start the Expo client

```powershell
npm run start
```

Useful validation commands:

```powershell
npm run check
npm run build:web
```

## Repository map

```text
everleaf-sustainability-app/
├── app/                   Expo Router screens and routes
├── assets/                Application icons and static media
├── components/            Reusable React Native interface components
├── constants/             Theme and color tokens
├── contexts/              Progress, badges, profile, and challenge state
├── docs/                  Architecture, screenshots, poster, and evidence
├── hooks/                 Theme and platform hooks
├── server/                Protected Eco Friend API boundary
├── services/              Curated environmental content service
└── .github/workflows/     Automated quality checks
```

## Project evidence

<p align="center">
  <a href="docs/presentation/everleaf-poster.pdf">
    <img src="docs/presentation/everleaf-poster-preview.jpg" alt="Everleaf contest poster presented by Team GreenVision" width="560" />
  </a>
</p>

The repository includes the [contest poster](docs/presentation/everleaf-poster.pdf), [presentation script](docs/presentation/presentation-script.pdf), and an explicit [evidence and scope record](docs/PROJECT_EVIDENCE.md). The Canva edit URL is intentionally not published because an editable workspace link is not a safe public artifact.

## Team GreenVision

- **Omar Yousef**
- **Hasan Al Hussein**
- **Yazan Khouli**

The source evidence identifies the three contributors as Team GreenVision. This repository does not invent individual role assignments that were not reliably documented.

## Technical references

- [Expo Router introduction](https://docs.expo.dev/router/introduction/)
- [Expo Image Picker documentation](https://docs.expo.dev/versions/latest/sdk/imagepicker/)
- [OpenAI API key safety guidance](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety)
- [OpenAI GPT-4o mini model reference](https://developers.openai.com/api/docs/models/gpt-4o-mini)

## Rights and responsible use

No open-source license is granted by this repository. See [NOTICE.md](NOTICE.md) for authorship, third-party content, and reuse terms. Do not commit `.env` files, credentials, private user photographs, or production data.
