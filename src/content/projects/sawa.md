---
title: SAWA
summary: A social travel platform connecting travelers with companions and local service providers.
order: 1
draft: false
role: Co-Founder · Software Engineering
category: Social travel platform
year: "2026"
stack: [React, TypeScript, Node.js, Express, PostgreSQL, Supabase, Tailwind CSS, Vite, Vercel]
architecture:
  - title: Web application
    detail: Traveler discovery, social interactions and provider workflows
  - title: Application API
    detail: Node.js / Express business logic and access control
  - title: Data & services
    detail: Supabase / PostgreSQL, authentication and media
links:
  - label: Visit SAWA
    href: https://sawatravel.app/
---

## Project Overview

SAWA brings travel discovery, shared journeys and local services into one product. The initial focus is Jordan, connecting travelers with guides, drivers and local hosts while helping travelers find companions with shared interests.

## Problem & Solution

Travel planning is fragmented across social discovery, booking and transportation services. SAWA's approach is to combine destination discovery, social connections and service requests in one experience, with distinct traveler and provider workflows.

## My Role & Contributions

As a co-founder, I contributed to product definition, requirements analysis, platform development, business logic and database design. I also worked on the Lean Canvas, feasibility planning and the team's pitch. These contributions span the engineering and business sides of the product.

## System Architecture

The architecture separates the web experience from application services and persistent data. The API handles business operations, while the data layer supports user relationships, social activity and service workflows. The diagram above is a high-level product architecture, not a deployment or security audit.

## Data Design & Privacy

Relational data design supports the application workflows. Internal schemas, implementation details and private repositories are intentionally excluded from this public case study.

## Business Logic & Core Features

- Travelers discover destinations and other travelers, follow accounts, and interact with posts.
- Verified providers are intended to publish paid services; travelers can share free companion posts.
- Journey groups and messaging support coordination.
- Group booking is part of the product design.

The booking and payment rules describe product design; they are not a claim that every payment feature is live.

## Technology Stack

Node.js and Express support the application backend. PostgreSQL and Supabase support the data layer; Vercel hosts the web frontend. Payment and mapping integrations are part of the product roadmap and need release-specific verification.

## Development Process

The team refined the product through the Ma’an Entrepreneurship Hackathon, iteration on the platform, and business-model development. The work combined requirements, prototyping, implementation and feedback.

## Challenges & Decisions

Separating traveler interactions from provider transactions was central to the domain model. Shared bookings require careful coordination. The design keeps social discovery distinct from transactional workflow rather than treating all posts as paid listings.

## Results & Achievements

SAWA placed third at the Ma’an Entrepreneurship Hackathon in October 2026. A public web platform was established at sawatravel.app. User counts, booking conversion and production reliability metrics are not published here.

## Project Gallery & Links

Selected interface screenshots illustrate the product experience. Internal documentation and source code are not published here.
