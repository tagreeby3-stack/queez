# Project Blueprint

## Overview

This is a quiz application built with Next.js, Prisma, and Tailwind CSS. It allows users to create and manage quiz questions. The application is connected to a PostgreSQL database on Supabase.

## Features & Design

### Core Functionality

*   **Add Questions:** Users can add new questions to the database via a form.
*   **View Questions:** All existing questions are displayed in a list on the main page.
*   **Server Actions:** The form submission is handled by a Next.js Server Action, which directly communicates with the database.
*   **Database:** The application uses a PostgreSQL database hosted on Supabase, managed with the Prisma ORM.

### Styling & UI

*   **Framework:** The user interface is built with React and Next.js.
*   **Styling:** Tailwind CSS is used for styling, providing a modern and responsive design.
*   **Layout:** The layout is a two-column design. The left column contains the form for adding questions, and the right column displays the list of existing questions.
*   **Theme:** The application uses a dark theme with purple and blue accents.

## Current Change: Initial Setup

*   **Goal:** Set up the initial project structure, database connection, and basic UI.
*   **Steps Completed:**
    1.  Initialized a Next.js project.
    2.  Configured the environment by adding `openssl` to `.idx/dev.nix` to resolve Prisma compatibility issues.
    3.  Set up the Prisma schema for `Question` and `QuizAttempt` models.
    4.  Successfully pushed the schema to the Supabase database.
    5.  Created a shared Prisma Client instance.
    6.  Built the main page with a form to add questions and a list to view them.
    7.  Configured Tailwind CSS for styling.
