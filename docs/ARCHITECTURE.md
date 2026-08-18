# Everleaf architecture

## System boundary

Everleaf is an Expo and React Native client with a small Express service for Eco Friend. The mobile client owns navigation, interface state, challenge presentation, photo selection, badges, leaderboards, curated news, and donation links. The server owns the OpenAI credential and model request.

![Everleaf technical architecture](visuals/architecture.svg)

## Runtime flow

1. Expo Router maps the tab and category routes to React Native screens.
2. `GameContext` coordinates profile, points, badges, leaderboard state, and the daily challenge index.
3. Expo Image Picker provides camera and gallery selection for challenge evidence.
4. The news and donation surfaces present curated external resources and open source pages through platform linking.
5. Eco Friend sends a bounded message and up to ten prior turns to the Express API.
6. The Express service validates input, applies the sustainability system prompt, and calls OpenAI with a server-only credential.

## Trust boundary

Only `EXPO_PUBLIC_API_BASE_URL` belongs in the client bundle. `OPENAI_API_KEY`, `OPENAI_MODEL`, and the production origin allowlist belong on the server. This design keeps provider credentials out of browser and mobile artifacts.

## Prototype data model

The current contest build uses React Context and in-memory seed data. It demonstrates the interaction design, but it does not provide accounts, durable storage, cross-device synchronization, verified impact measurement, or automated image validation.

## Production evolution

A production version should add authenticated user accounts, durable challenge and progress storage, a content-management workflow, server-side donation link governance, abuse controls, observability, and an explicit consent and retention policy for user-submitted photographs.
