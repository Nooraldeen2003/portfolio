---
title: PetSense
summary: An integrated pet care application combining care routines, community features and emotion-analysis support.
order: 2
draft: false
role: Team Leader · Backend & Database Design
category: Graduation project
year: "2026"
stack: [Flutter, Dart, ASP.NET Core, C#, SQL Server, EF Core, FastAPI]
architecture:
  - title: Android application
    detail: Flutter / Dart user interface
  - title: REST API
    detail: ASP.NET Core (.NET 8) and application business logic
  - title: Data & integrations
    detail: SQL Server / EF Core, external APIs and emotion-analysis service
links:
  - label: View PetSense on GitHub
    href: https://github.com/Nooraldeen2003/PetSense_Graduation
---

## Project Overview

PetSense was developed as a software engineering graduation project. It brings daily pet care, reminders, pet-related community features and emotion-analysis support into one mobile application for cat and dog owners.

## Problem & Solution

Pet owners may need several tools for care routines, adoption, lost pets and nearby services. PetSense combines these functions and offers supportive information through a unified application.

## My Role & Contributions

I led the project team and contributed to requirements and system analysis, database design, backend business logic, implementation and system testing. I coordinated work across iterative sprints and helped align the different parts of the system.

## System Architecture

The Flutter client communicates with an ASP.NET Core Web API. SQL Server provides relational storage through the data-access layer. A separate FastAPI-based analysis service supports emotion-analysis functionality, and external APIs provide mapping and related content. The diagram above shows the high-level architecture rather than an exhaustive runtime topology.

## Data Design & Privacy

Relational data design supports the application workflows. Internal schemas, implementation details and private repositories are intentionally excluded from this public case study.

## Business Logic & Core Features

- Account registration, authentication and profile management.
- Care tasks, reminders, vaccination records and notifications.
- Adoption and lost-pet community features.
- Nearby pet services and search.
- Image-based emotion analysis with contextual care advice and related videos.

Image analysis is an assistive feature rather than a veterinary diagnosis.

## Technology Stack

Flutter and Dart support the Android client; ASP.NET Core Web API (.NET 8), C#, EF Core and SQL Server support backend and persistence. The analysis component uses YOLO and an emotion classifier through FastAPI. Google Maps/Places, authentication and video integrations complement the core application.

## Development Process

The project followed Agile Scrumban across six sprints from March to June 2026. Work included requirements, analysis, design, implementation and testing within the team's iterative process.

## Challenges & Decisions

The system required coordination between mobile, backend, database and analysis components. The separation of the REST API, relational data model and analysis service made the responsibilities of each component clearer.

## Results & Achievements

The team delivered PetSense as its graduation project. My contributions covered team leadership, database design and core backend logic. No unverified accuracy, performance or adoption metrics are claimed.

## Project Gallery & Links

Selected interface screenshots illustrate the product experience. Internal documentation and source code are not published here.
