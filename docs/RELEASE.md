# Portfolio release checklist

## Prepare the demo

1. Use a dedicated Supabase project with the Lumina schema and the presentation-resources bucket. Apply the ordering migration from the repository to the target database. The repository currently contains only the ordering migration, so a new project also needs the base schema from the existing Lumina project.
2. Configure the environment values listed in the README for the hosting environment. Set `NEXT_PUBLIC_DOMAIN` to the deployed origin with a trailing slash so generated links and QR codes use the right address.
3. Deploy the Next.js application to your chosen host. Run the build and checks locally first.
4. Create a sample presentation using material you can share publicly. Add a few slides and a PDF, and prepare an attendee link.
5. Test the deployed app in two browser sessions. Create and link a resource, reorder slides, reload the presenter view, follow slide changes as an attendee, and check the live viewer count. Verify the note editor’s save and reload behavior before featuring it in the demo.

## Capture the story

- Capture the presenter workspace, the attendee view and the analytics card using sample data.
- Record a short walkthrough showing resource upload, slide reordering and live synchronization in two windows.
- Add the deployed URL, screenshots and walkthrough to the README when they are ready.

## Portfolio summary

Lumina is a full-stack presentation workspace built with Next.js, React, TypeScript and Supabase. It combines resource management, live slide synchronization, drag-and-drop ordering and viewer presence in a responsive presenter interface.

For a résumé, describe the engineering work you personally completed and add measured outcomes only when you have evidence.
