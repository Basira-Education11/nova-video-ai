# NOVA video engine integration plan

## Current state
- React + Vite client application.
- Provider selection UI for PixVerse, Kling, Runway, and Luma.
- No provider API is currently connected; selecting a provider does not generate a video.
- No API keys are stored in this repository.

## Target architecture
1. Browser sends prompt, selected provider, duration, aspect ratio, and optional uploaded asset reference to a same-origin server endpoint.
2. Server validates the request, enforces per-user quotas, and reads provider credentials from server-side environment variables.
3. A provider adapter translates the normalized NOVA request into the provider-specific API request.
4. Server returns a provider job ID; client polls a normalized status endpoint.
5. Completed output is stored in object storage and attached to the user's project.

## Provider adapter contract
Each adapter should implement:
- `validate(input)`
- `createJob(input, credentials)`
- `getJob(jobId, credentials)`
- `normalizeStatus(providerResponse)`

Normalized statuses: `queued`, `processing`, `completed`, `failed`.

## Cost and safety controls
- Start with one provider adapter in a limited private test.
- Do not promise unlimited free generation. Provider APIs may require prepaid credits or paid plans.
- Add request limits, maximum duration, file-size checks, timeouts, and usage logging before public launch.
- Keep all provider secrets server-side. Never use `VITE_*` variables for secret keys.
- Do not silently fall back to a different paid provider if the selected provider fails.

## Recommended implementation order
1. Confirm the target provider account and current API access/credits.
2. Implement one server-side adapter and a secure job endpoint.
3. Test text-to-video, then image-to-video.
4. Add a second adapter behind the same interface.
5. Add authentication, quotas, storage, and billing only after real generation is reliable.

## Environment variables (server only)
Use provider-specific server environment variables, for example `PIXVERSE_API_KEY`. Add actual values only in the hosting provider's encrypted environment settings, never in source files or chat.
