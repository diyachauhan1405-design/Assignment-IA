# 🍞 Cornerstone Sourdough & Bakes — Next.js Landing Page

> A high-fidelity, responsive landing page for a 7-year-old neighbourhood artisanal bakery expanding into a second location and B2B wholesale restaurant supply. Built with **Next.js 15 App Router**, **TypeScript**, **React 19**, and **Vanilla CSS**.

---

## 🚀 How to Run Locally

### Prerequisites
- Node.js 18.0 or higher
- npm 9.0 or higher

### Installation & Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/<YOUR-USERNAME>/<YOUR-REPO-NAME>.git
   cd assignment
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```

4. **Open Application**:
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## 👥 Adding GitHub Collaborators

To invite the review team as collaborators on your GitHub repository:

1. Open your repository on **GitHub.com**.
2. Go to **Settings** $\rightarrow$ **Collaborators**.
3. Click **Add people**.
4. Enter and invite:
   - `IAKevinMenpara`
   - `kaushal-iA`
5. Select role **Write** or **Admin** and send invitations.

---

## 🌐 Live Deployment Instructions

### Option 1: GitHub Pages (Configured & Ready)
This project is pre-configured with static export (`output: 'export'`) and the `gh-pages` package.

```bash
# Build static export and deploy to gh-pages branch automatically
npm run deploy
```
Your live link will be available at:
`https://<YOUR-USERNAME>.github.io/<YOUR-REPO-NAME>/`

### Option 2: Vercel One-Click Deploy
1. Import the GitHub repository into [Vercel](https://vercel.com).
2. Keep default settings (`Framework Preset: Next.js`).
3. Click **Deploy**.

---

## 🛠️ Stack & Technical Architecture

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Custom CSS Design System (`src/app/globals.css`)
- **Typography**: Google Fonts (*Fraunces* + *Plus Jakarta Sans*) via `next/font/google`
- **State Management**: Typed React Context (`BakeryContext.tsx`) for Cart Drawer, Modal, and Toast state
- **Images**: `next/image` optimized with responsive `sizes` and priority loading

---

## 🎨 Design Rationale

For a complete breakdown of brand interpretation, typography, color palette, interactive design decisions, and AI tools used, see [DESIGN_RATIONALE.md](./DESIGN_RATIONALE.md).

### Summary of Brand Resolution:
- **Neighbourhood Warmth (B2C)**: Expressed through warm terracotta palette, natural textures, interactive **Quick Reserve Cart Drawer**, and a **Live Oven Schedule Countdown**.
- **Wholesale Confidence (B2B)**: Expressed through a dark espresso B2B section, interactive **Sourdough Craft Spec Studio** (custom crumb/scoring/ferment parameters), **6:00 AM Delivery Route Lookup**, and a dynamic **Wholesale Estimator**.
