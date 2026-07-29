# 📱 My Digital Collection — Native Android & iOS 3D Virtual Game Bookcase

> **Bringing back the joy of physical game shelves in the digital era — right on your phone.**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React Native Web](https://img.shields.io/badge/Capacitor-iOS%20%7C%20Android-1192d4.svg)
![React](https://img.shields.io/badge/React-19.x-61dafb.svg)
![Vite](https://img.shields.io/badge/Vite-8.x-646cff.svg)
![Cyberpunk Aesthetic](https://img.shields.io/badge/Design-Cyberpunk%20Neon-ff007f.svg)

---

## 💡 About The Mobile App

**My Digital Collection** is a 100% offline, local-first **Android** and **iOS** mobile application designed for modern gamers to showcase, organize, and inspect their entire digital game library as realistic physical 3D collector cases.

### 📱 100% Local Phone Storage (No Server Needed)
- **Zero Cloud Dependencies**: All games, playtimes, ratings, trophy statuses, and shelf titles are saved strictly on your mobile device (`localStorage` / device Capacitor preferences).
- **Offline First**: Works anywhere without needing an external backend server.

---

## ✨ Key Features

### 📦 Authentic 3D Physical Game Cases
- **Slender Physical Spines**: 18px Blu-ray & Switch-style spines with vertical typography, publisher logos, and rating stars.
- **Platform Banners**: Authentic color banners matching **PS5** (Sony Blue), **PS4**, **Steam / PC**, **Nintendo Switch** (Red), and **Xbox** (Emerald Green).
- **Picture Ledge Front Covers**: High-resolution 600x900 official box art display.
- **Platinum Trophy Seals**: Highlight 100% completed & mastered games with glowing gold trophy badges.

### 🔄 360° Interactive 3D Case Inspector
- Tap any game case on your screen to open the **3D Stage Inspector**.
- Inspect all 4 physical sides in real-time 3D (`0°` Front Cover, `90°` Right Spine, `180°` Back Specifications & UPC Barcode, `270°` Left Spine).
- Track logged playtimes, star ratings, game status (*Playing*, *Completed*, *Mastered*, *Backlog*), and personal collector notes.

### 🏷️ Customizable Shelves & Canopy
- **Rename Shelves Inline**: Tap the ✏️ pencil icon on any shelf header to give it a custom name (e.g. *"PS5 Exclusives"*, *"Mastered Platinums"*, *"Backlog Priority"*).
- **Expandable Shelves**: Add dynamic shelf floors (`+ Add New Shelf Floor`) or remove unused ones.
- **Top Canopy Name Plate**: Personalize your top canopy plate via the **Settings ⚙️** tab.

### 🪟 Glass Cabinet Doors & Ambient RGB Lighting
- Toggle **Glossy Glass Cabinet Doors** (`Glass: ON / OFF`) complete with reflections, chrome handles, and metal hinges.
- Customize **LED RGB Shelf Light Strips** with an interactive color picker.
- Switch between 5 luxury shelf cabinet themes (*Cyberpunk Neon Glass*, *Luxury Dark Oak*, *Retro Mahogany*, *Industrial Steel*, *Minimalist Birch White*).

---

## 🛠️ Mobile Setup & Build Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- For Android: [Android Studio](https://developer.android.com/studio) & Android SDK
- For iOS (macOS required): [Xcode](https://developer.apple.com/xcode/) & CocoaPods

### 1. Clone & Install
```bash
git clone https://github.com/perzibel/my-digital-collection.git
cd my-digital-collection
npm install
```

### 2. Mobile Commands

| Platform | Command | Description |
| :--- | :--- | :--- |
| **Android** | `npm run build:android` | Build production bundle & sync to native Android project |
| **Android** | `npm run open:android` | Open native Android project in **Android Studio** |
| **iOS** | `npm run build:ios` | Build production bundle & sync to native iOS project |
| **iOS** | `npm run open:ios` | Open native iOS project in **Xcode** |
| **Dev Web** | `npm run dev` | Launch local browser dev server (`http://localhost:5173`) |

---

## 📂 Mobile Project Structure

```text
my-digital-collection/
├── android/                   # Native Android Studio Project
│   ├── app/src/main/
│   │   ├── AndroidManifest.xml
│   │   └── assets/public/
│   └── build.gradle
├── ios/                       # Native iOS Xcode Project
│   └── App/
│       ├── App.xcodeproj/
│       └── App/
├── capacitor.config.json      # Native Mobile App Configuration
├── src/
│   ├── components/            # React 3D & UI Components
│   ├── data/                  # Game Catalog & Platform Specs
│   ├── utils/                 # Storage & Box Art Resolvers
│   ├── App.jsx
│   └── index.css              # Cyberpunk 3D CSS & Mobile Touch Rules
├── package.json
└── README.md
```

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Made with ⚡ for mobile gamers who love their physical game collection.
</p>
