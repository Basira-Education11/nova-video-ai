# NOVA PLAY

A bilingual, mobile-first streaming and learning platform prototype.

## Current prototype
- Home catalogue with films, series, animation and educational courses
- Shorts discovery area
- Arabic / English interface switch
- Search and category navigation
- Save-to-list interactions
- Responsive mobile and desktop layout
- Detail preview modal

## Important
This first delivery is a front-end prototype with sample catalogue data. It does not host or stream films yet, and it does not process subscriptions or advertising. Before launch, connect a dedicated backend, secure media storage/CDN, creator/admin upload workflow, moderation, privacy controls and lawful monetization. Publish only original or properly licensed videos.

## Run
```bash
cd nova-play
npm install
npm run dev
```

## Deploy
Set the hosting project's root directory to `nova-play`. Build command: `npm run build`. Output directory: `dist`.

## Planned next phase
Supabase Auth + catalogue database + admin upload metadata, then media delivery through a dedicated video host/CDN. Do not upload large video files to Postgres.
