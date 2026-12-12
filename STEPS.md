# Qurtuba Institute - Implementation Steps

## Status

- [x] Step 1: Project plan and architecture foundation
- [x] Step 2: Application scaffold
- [x] Step 3: Shared design system and multilingual shell
- [x] Step 4: Public website
- [x] Step 5: Supabase data and security foundation
- [x] Step 6: Authentication, roles, and dashboards
- [x] Step 7: Content management system
- [x] Step 8: Lectures and playlists
- [x] Step 9: Digital library and articles
- [x] Step 10: Courses and learning progress
- [x] Step 11: Questions and answers
- [x] Step 12: Quotes and notifications
- [x] Step 13: Institutional and community management
- [x] Step 14: Search, analytics, and administration
- [~] Step 15: Testing, accessibility, security, and deployment

## Environment prerequisite

All application code is implemented. Supabase migration execution remains external:

- A Supabase project URL and anon key are required in `.env.local`.
- Apply migrations `001` through `004` in numeric order.
- Configure `http://localhost:3000/auth/callback` as an auth redirect.

## Step 1 - Project plan and architecture foundation

1. Convert the requirements in `PROJECT.md` into implementation milestones.
2. Finalize the framework, data, authentication, storage, localization, and security approach in `ARCHITECTURE.md`.
3. Establish repository conventions and environment configuration.
4. Verify the baseline before feature development.

## Step 2 - Application scaffold

1. Create a Next.js TypeScript App Router application.
2. Configure ESLint, Tailwind CSS, npm scripts, and path aliases.
3. Add environment variable templates and Supabase client placeholders.
4. Add reusable route layout, error, loading, and not-found states.
5. Run the baseline build and lint checks.

## Step 3 - Shared design system and multilingual shell

1. Define colors, typography, spacing, radii, and elevation.
2. Add Urdu, Arabic, and English fonts and RTL-aware styles.
3. Build buttons, cards, badges, inputs, dialogs, tabs, tables, and alerts.
4. Implement header, language switcher, search entry, account menu, and responsive footer.
5. Build the localized route shell and direction switching.
6. Create reusable page hero, breadcrumb, content list, and empty-state components.

## Step 4 - Public website

1. Implement the localized homepage.
2. Add navigation and pages for Learn, Education, Community, and About Us.
3. Build School, Madrassa, programs, admissions, faculty, and calendar pages.
4. Build Social Services, projects, activities, events, locations, and contact pages.
5. Add location/contact data and image-ready content placeholders.
6. Verify responsive layouts and public navigation.

## Step 5 - Supabase data and security foundation

1. Create core database migrations for profiles and roles.
2. Add localized content records and separate translation records.
3. Add categories, tags, taxonomy links, media, and publishing status.
4. Configure Supabase Auth and protected server/client access patterns.
5. Implement RLS policies for public, registered, enrolled, and restricted content.
6. Configure private and public storage buckets plus upload validation.
7. Add audit logging and sensitive-action restrictions.

## Step 6 - Authentication, roles, and dashboards

1. Implement sign-up, sign-in, password reset, and session handling.
2. Support multiple roles per user and role-based route guards.
3. Build profile and notification preferences.
4. Implement the student dashboard.
5. Add enrolled courses, progress, recently viewed content, bookmarks, questions, and notifications.

## Step 7 - Content management system

1. Create the admin shell and role-guarded navigation.
2. Build content dashboards and overview analytics.
3. Implement category, tag, speaker, author, and media management.
4. Add translation management linked to original content records.
5. Implement Draft -> In Review -> Approved -> Published -> Archived workflows.
6. Add scheduled publishing and review/approval audit trails.
7. Prevent content creators from obtaining publishing permissions automatically.

## Step 8 - Lectures and playlists

1. Create lecture data models, media metadata, and upload flows.
2. Build lecture list, filters, details, and related-content views.
3. Build audio player resume, seek, speed, and download behavior.
4. Build video player resume, captions, quality, and fullscreen behavior.
5. Add ordered playlists shared by reusable lecture records.
6. Build playlist details and series navigation.

## Step 9 - Digital library and articles

1. Build book and PDF data models.
2. Implement category, language, author, and title discovery.
3. Add PDF viewing and download permission checks.
4. Build article and research publishing models.
5. Add references, author information, related resources, and bookmarks.

## Step 10 - Courses and learning progress

1. Build courses, modules, lessons, and reading materials.
2. Support public, registration-based, and restricted course access.
3. Implement enrollment and enrollment authorization.
4. Add quizzes and lesson completion.
5. Track course progress, recently viewed content, and completion status.
6. Build continue-learning and course detail experiences.

## Step 11 - Questions and answers

1. Implement public question search and published answer views.
2. Add registered-user question submission and status tracking.
3. Implement Pending -> Under Review -> Assigned -> Answered -> Published moderation.
4. Support scholar assignment, drafts, references, approval, and notification.
5. Clearly mark unreviewed submissions as not official guidance.

## Step 12 - Quotes and notifications

1. Build multilingual quote records and attribution fields.
2. Add source/reference validation and shareable content.
3. Implement in-app notifications.
4. Connect notifications to submissions, reviews, publication, and account activity.

## Step 13 - Institutional and community management

1. Add campuses, departments, programs, staff, and locations.
2. Implement institutional events and academic calendars.
3. Add announcements and community activities.
4. Build social services and projects as separate content types.
5. Add project progress updates, outcomes, and galleries.

## Step 14 - Search, analytics, and administration

1. Add unified PostgreSQL full-text search across public content types.
2. Support language, category, format, author, date, and access filters.
3. Build admin overview, activity, and analytics.
4. Add users, students, instructors, scholars, staff, roles, and policies.
5. Add complete audit-log review and configuration pages.

## Step 15 - Testing, accessibility, security, and deployment

1. Add unit and integration tests for authentication, RLS, workflows, and content access.
2. Add end-to-end tests for public, student, editor, reviewer, and admin journeys.
3. Test Urdu and Arabic RTL layouts and English LTR layouts.
4. Verify keyboard navigation, labels, contrast, focus, media captions, and responsive behavior.
5. Validate storage types, file limits, private media, secrets, and administrative restrictions.
6. Add deployment-agnostic environment variable documentation and production configuration.
7. Complete a production build and staged release verification.
