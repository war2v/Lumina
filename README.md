# Lumina

Lumina is a real-time presentation workspace that lets presenters share resources and control the audience’s view during a talk. Attendees can follow along from their own devices and take notes.

## What to try

- Create a presentation and upload supporting files.
- Link resources to a presentation and reorder slides by dragging their handles.
- Open the presenter view and share the audience link or QR code.
- Follow slide changes from a second browser window.
- See live viewer presence and recorded viewers in the presenter’s analytics card.

## Technology

- **Next.js App Router and React** for server-rendered pages and interactive client components.
- **Supabase** for authentication, Postgres, file storage and Realtime subscriptions and presence.
- **TypeScript, Zod and React Hook Form** for application types and form validation.
- **Tailwind CSS, Radix UI and Lucide** for the interface.
- **TipTap** for rich-text editing and **dnd-kit** for slide ordering.

## Architecture

Server components load presentations and their associated resources. Client components manage navigation, slide selection and drag-and-drop ordering. Presenter actions update Supabase, and audience views subscribe to changes in the current resource. Viewer presence feeds the analytics card, while visit records are stored in Postgres.

The resource ordering migration lives in `supabase/migrations`. Application code is organized under `src/app` for routes, `src/components` for UI, `src/hooks` for client state and subscriptions, and `src/lib` for data access and actions.

## Run locally

Use Node.js 22.19 or newer and npm.

```bash
npm ci
```

Create `.env.local` with your Supabase project values.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_DOMAIN=http://localhost:3000/
NEXT_PUBLIC_SUPABASE_PRESENTATION_RESOURCES_URL=your_resource_bucket_url_with_trailing_slash
NEXT_PUBLIC_SUPABASE_PROFILE_PICTURE_URL=your_profile_picture_bucket_url_with_trailing_slash
```

The app expects the existing Lumina tables and storage buckets in Supabase. The included migration adds resource ordering to an existing schema and does not create the full database from scratch.

Apply `supabase/migrations/202612240001_resource_sort_order.sql` to the target database before using slide ordering. Then start the app.

```bash
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Release preparation

See [the release checklist](docs/RELEASE.md) for deployment, a two-browser demo walkthrough and a suggested portfolio presentation. A hosted demo URL and screenshots can be added here once available.
