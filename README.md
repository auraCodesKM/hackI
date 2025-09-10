# RationChain Frontend

RationChain — Transparent Food Distribution.

This project is the frontend for RationChain, a platform for transparent food distribution using photo and GPS proof anchored on-chain. It provides a simple, mobile-first app for Delivery Partners, Beneficiaries, and Coordinators.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with shadcn/ui
- **Mapping**: React-Leaflet & Leaflet
- **QR Scanning**: html5-qrcode
- **State Management**: React Context
- **Hosting**: Vercel

## Running Locally

Follow these steps to get the project running on your local machine.

### 1. Clone the repository

```bash
git clone <repository-url>
cd rationchain-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example environment file to a new file for your local setup.

```bash
cp .env.example .env.local
```

The default configuration runs the application in mock mode (`NEXT_PUBLIC_MOCK_MODE=true`), which uses a simulated backend. No further configuration is needed to run the demo.

### 4. Run the development server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## Demo Credentials

You can use the following email addresses on the login page to test the different user roles:

- **Coordinator**: `coordinator@test.app`
- **Delivery Partner**: `partner@test.app`
- **Beneficiary**: `beneficiary@test.app`

In mock mode, a "Switch Role" button is available in the top bar for quick testing between roles without logging out.

## Switching to a Real API

To connect the frontend to a real backend, update your `.env.local` file:

1.  Set `NEXT_PUBLIC_MOCK_MODE` to `false`.
2.  Set `NEXT_PUBLIC_API_BASE_URL` to the base URL of your backend API.

```
NEXT_PUBLIC_MOCK_MODE=false
NEXT_PUBLIC_API_BASE_URL=https://your-api.example.com
```

Your backend must implement the endpoints specified in `src/lib/api.ts`.

## Deployment

This Next.js application is optimized for deployment on [Vercel](https://vercel.com).

1.  Push your code to a Git repository (e.g., GitHub).
2.  Import the repository into Vercel.
3.  Vercel will automatically detect that this is a Next.js project.
4.  Add your environment variables (`NEXT_PUBLIC_MOCK_MODE`, `NEXT_PUBLIC_API_BASE_URL`) in the Vercel project settings.
5.  Deploy!

## Testing

Basic test stubs are provided. To run the tests:

```bash
npm test
```
*(Note: Full Jest/Testing Library configuration may be required for extensive testing.)*
