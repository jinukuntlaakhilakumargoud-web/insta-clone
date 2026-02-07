# InstaGen AI 📸✨

Welcome to **InstaGen AI**! This is a feature-rich clone of Instagram that integrates powerful Generative AI features using Google's Gemini models.

Experience a familiar social feed while unlocking creative superpowers: generate unique images from text prompts and let AI craft the perfect captions for your posts! 🎨✍️

## 🌟 Features

*   **✨ AI Image Generation**: Describe any scene, and our integration with `gemini-2.5-flash-image` will create it for you instantly.
*   **🪄 Smart Captioning**: Upload an image or use a generated one, and let `gemini-3-flash-preview` analyze it to write engaging captions with relevant emojis and hashtags.
*   **📱 Responsive Interface**: A fully responsive design that mimics the native Instagram experience on both Desktop and Mobile.
*   **❤️ Interactive Feed**: Browse stories, like posts, save content, and view comments in a smooth, dark-themed UI.

## 🛠️ Technology Stack

*   **React 19**: For a fast and modern user interface.
*   **TypeScript**: Ensuring type safety and code reliability.
*   **Tailwind CSS**: For sleek, utility-first styling.
*   **Google Gemini API**: Powering the generative AI features (`@google/genai`).
*   **Lucide React**: Beautiful, consistent iconography.

## 🤖 AI Usage Guide

### Generating Images
1.  Tap the **Create** button (Sidebar on Desktop, Bottom bar on Mobile).
2.  Select the **AI Gen** tab.
3.  Enter a prompt (e.g., *"A neon cyberpunk city at rainy night"*).
4.  Click **Generate Image** and wait for the result!

### Generating Captions
1.  After selecting or generating an image, click **Next**.
2.  Tap the **AI Caption** button (Magic Wand icon) inside the caption box.
3.  The AI will analyze the visual content and fill in a creative caption for you.

## ⚙️ Configuration

This project requires a valid **Google Gemini API Key** to function.

1.  Obtain an API key from [Google AI Studio](https://aistudio.google.com/).
2.  The application expects the key to be available in the environment as `process.env.API_KEY`.

## 📂 Project Structure

*   `components/`: Reusable UI components (Post, Sidebar, CreateModal, etc.).
*   `services/`: Gemini API integration logic.
*   `types.ts`: TypeScript interfaces for Users, Posts, and Stories.
*   `constants.ts`: Mock data for initial feed population.

---

*Clone, Create, and Inspire with InstaGen AI.* 🚀