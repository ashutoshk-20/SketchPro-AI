<div align="center">
  <img width="1200" height="475" alt="SketchPro AI Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
  
  # 🎨 SketchPro AI
  **Mastering Google AI Studio & Google Cloud Deployment**
  
  [![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Gemini](https://img.shields.io/badge/Gemini_2.5_Flash-8E75B2?style=for-the-badge&logo=google-gemini&logoColor=white)](https://ai.google.dev/)
  [![Google Cloud](https://img.shields.io/badge/Google_Cloud-4285F4?style=for-the-badge&logo=google-cloud&logoColor=white)](https://cloud.google.com/)

  <p align="center">
    Transforming rough sketches into studio-quality artwork using Gemini's multimodal power.
    <br />
    <a href="https://ai.studio/apps/drive/1b7ATDt8Ewt8DKJbXufo8ZhmN6qU3_oFb"><strong>View in AI Studio »</strong></a>
  </p>
</div>

---

## 🚀 Project Vision
**SketchPro AI** is a specialized application built to demonstrate the seamless integration between **Google AI Studio** and **Google Cloud**. It serves as a blueprint for developers to build, test, and deploy high-performance Generative AI applications using the Gemini model family.

## ✨ Core Features
*   **AI Sketch Transformation**: Convert simple line drawings into highly detailed artistic masterpieces.
*   **Dynamic Artistic Styles**: Choose between Graphite Pencil, Architectural Blueprint, Charcoal Portrait, Minimalist Line Art, and Pen & Ink.
*   **Interactive Canvas**: A custom-built drawing interface with adjustable brush settings.
*   **Session Persistence**: Local storage integration to keep your gallery synced across sessions.
*   **Developer Sandbox**: A dedicated *System Lab* for testing API responsiveness and performance.

## 🛠️ Technology Stack
*   **Framework**: [React 19](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
*   **Build Tool**: [Vite](https://vitejs.dev/)
*   **AI Engine**: [Google Generative AI SDK](https://www.npmjs.com/package/@google/genai) (Gemini 2.5 Flash)
*   **Styling**: Vanilla CSS with modern flex/grid layouts.

## ⚙️ Getting Started

### 1. Prerequisites
*   [Node.js](https://nodejs.org/) (Latest LTS recommended)
*   A Gemini API Key from [Google AI Studio](https://aistudio.google.com/)

### 2. Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd sketchproAI

# Install dependencies
npm install
```

### 3. Configuration
Create a `.env.local` file in the root directory and add your API key:
```env
GEMINI_API_KEY=your_api_key_here
```

### 4. Run Locally
```bash
npm run dev
```

## ☁️ Google Cloud Deployment
This project is architected for easy deployment to Google Cloud Platform (GCP).

### **Firebase Hosting (Quickest)**
Perfect for static React applications:
1. `npm run build`
2. `firebase deploy`

### **Cloud Run (Recommended)**
For production-grade scalability:
1. Build the container image using Cloud Build.
2. Deploy to Cloud Run to leverage GCP's global infrastructure.
3. Use **Secret Manager** to securely manage your `GEMINI_API_KEY`.

## 🧬 How it Works: AI Studio Integration
SketchPro AI leverages the multimodal capabilities of `gemini-2.5-flash-image`. When you export a sketch:
1. The canvas data is converted to a Base64 string.
2. It's sent to Gemini along with a specialized "Professional Artistic" prompt.
3. The model interprets the line work and returns a high-fidelity image component.

---

<p align="center">
  Built with ❤️ to explore the future of AI-assisted creativity.
</p>
