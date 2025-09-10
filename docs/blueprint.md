# **App Name**: RationChain Mobile

## Core Features:

- Landing Page: Provides a simple landing page with feature highlights and a clear call to action for signing in.
- Role-Based Mock Authentication: Simulates Google Sign-In with role mapping for Coordinator, Delivery Partner, and Beneficiary, facilitating easy testing in mock mode.
- Delivery Partner Upload: Enables Delivery Partners to upload receipts with QR scanning, camera capture, and GPS data, then simulates on-chain anchoring and transaction hash generation using generative AI to fill in any details which could not be retrieved during the process.
- Beneficiary Receipt Confirmation and Dispute Reporting: Allows Beneficiaries to view receipt details, confirm receipt, and report issues, with a dispute submission flow, providing photo evidence if available, as a tool.
- Coordinator Map Dashboard: Presents a map view with color-coded pins representing receipt status, along with KPI cards for deliveries, flagged receipts, and dealer trust scores. Each pin can trigger a tool displaying full details with dispute-solving action options.
- Mock API with Simulated Delays: Implements a Mock API that mimics real-world delays for upload and anchoring, complete with sample receipts and a toggle for switching to a real API implementation.
- Dealer List Management: Displays a dealer list for the coordinator, providing the ability to approve or revoke dealers (mock functionality) and computes each dealer's 'trust score'.

## Style Guidelines:

- Primary color: Forest Green (#4CAF50), evoking trustworthiness and sustainability, complementing the app's mission.
- Background color: Light Mint Green (#E8F5E9), creating a soft, clean interface.
- Accent color: Golden Yellow (#FFC107), drawing attention to key interactive elements such as buttons and notifications.
- Body text: 'PT Sans', a modern sans-serif typeface offering legibility and a touch of warmth. Use also for headlines where a serif feel is not necessary.
- Headline Font: 'Alegreya', a contemporary serif with a formal and intellectual feel.
- Simple, consistent icons for navigation and key actions, using the Material Design icon set for clarity.
- Mobile-first, Uber-like bottom navigation with full-screen maps and action cards.