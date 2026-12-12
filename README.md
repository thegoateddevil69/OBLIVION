This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Deployment

Import this project as a Next.js application in Vercel. Set these variables in the project settings for each environment that needs accounts.

- NEXT_PUBLIC_FIREBASE_API_KEY
- NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
- NEXT_PUBLIC_FIREBASE_PROJECT_ID
- NEXT_PUBLIC_FIREBASE_APP_ID

Enable Email/Password in Firebase Authentication and add the deployment domain to the Firebase authorized domains. The root route serves the landing page, /account handles sign-in or sign-up, and /dashboard opens the existing workspace after sign-in.

## DEVFORSURE 

### Local chat attachments

Text files are read in the browser. Images, Word documents (.docx), and audio/video clips are processed on the local Next.js server. Set up its Python environment after installing npm dependencies:

    python -m venv node_modules/.media-python
    node_modules/.media-python/Scripts/python.exe -m pip install -r scripts/media-requirements.txt

On macOS/Linux use bin/python in place of Scripts/python.exe. Alternatively set OBLIVION_MEDIA_PYTHON to an environment with those dependencies installed. The first transcription downloads the multilingual Whisper tiny model into the project cache. Clips can be up to three minutes and 25 MB. Video analysis uses three sampled frames and a speech transcript.
