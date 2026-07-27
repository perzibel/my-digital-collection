# 🎮 My Digital Collection — 3D Virtual Game Bookcase

> **Bringing back the joy of physical game shelves in the digital era.**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.x-61dafb.svg)
![Vite](https://img.shields.io/badge/Vite-8.x-646cff.svg)
![Cyberpunk Aesthetic](https://img.shields.io/badge/Design-Cyberpunk%20Neon-ff007f.svg)

---

## 💡 About The Project

We live in a new era of digital-only consoles, discless gaming, and massive Steam & PlayStation libraries. While digital downloads offer instant access, gamers lost something special: **the pride of displaying physical game cases on a room bookcase.**

**My Digital Collection** bridges that gap. It is an interactive, highly customizable 3D virtual bookcase designed for modern gamers to showcase, organize, and inspect their entire digital game library as realistic physical 3D collector cases.

---

## ✨ Key Features

### 📦 Authentic 3D Physical Game Cases
- **Slender Physical Spines**: 18px Blu-ray & Switch-style spines with vertical typography, publisher logos, and rating stars.
- **Platform Header Caps**: Authentic color banners matching **PS5** (Sony Blue), **PS4**, **Steam / PC**, **Nintendo Switch** (Red), and **Xbox** (Emerald Green).
- **Picture Ledge Front Covers**: High-resolution 600x900 official box art display.
- **Platinum Trophy Seals**: Highlight 100% completed & mastered games with glowing gold trophy badges.

### 🔄 360° Interactive 3D Case Inspector
- Click any game case to open the **3D Stage Inspector**.
- Inspect all 4 physical sides in real-time 3D (`0°` Front Cover, `90°` Right Spine, `180°` Back Specifications & UPC Barcode, `270°` Left Spine).
- Track logged playtimes, star ratings, game status (*Playing*, *Completed*, *Mastered*, *Backlog*), and personal collector notes.

### 🏷️ Customizable Shelves & Canopy
- **Rename Shelves Inline**: Click the ✏️ pencil icon on any shelf header to give it a custom name (e.g. *"PS5 Exclusives"*, *"Mastered Platinums"*, *"Backlog Priority"*).
- **Expandable Shelves**: Add dynamic shelf floors (`+ Add New Shelf Floor`) or remove unused ones.
- **Top Canopy Name Plate**: Personalize your top canopy plate (e.g. `"DOR SEGAL'S DIGITAL VAULT"`) via the **Settings ⚙️** tab.

### 🪟 Glass Cabinet Doors & Ambient RGB Lighting
- Toggle **Glossy Glass Cabinet Doors** (`Glass: ON / OFF`) complete with reflections, chrome handles, and metal hinges.
- Customize **LED RGB Shelf Light Strips** with an interactive color picker.
- Switch between 5 luxury shelf cabinet themes (*Cyberpunk Neon Glass*, *Luxury Dark Oak*, *Retro Mahogany*, *Industrial Steel*, *Minimalist Birch White*).

### 🛡️ Account Vault & Web Cover Art Search
- **Games Vault Catalog**: Browse and organize stored game libraries across PlayStation and Steam.
- **Search Web Cover Art**: Retrieve official high-resolution vertical box art for any game title & platform using open game databases.
- **CORS-Free Import**: Easily paste or import game lists into physical cases.

---

## 🛠️ Technology Stack

- **Core**: React 18, Vite 8
- **Styling**: Vanilla CSS3 3D Transforms (`perspective`, `rotateY`, `translateZ`, Glassmorphism, Neon Light Trails)
- **Icons**: Lucide React
- **Effects**: Canvas Confetti
- **Version Control**: Git & GitHub

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16 or higher) installed.

### Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/perzibel/my-digital-collection.git
   cd my-digital-collection
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Launch Local Development Server**:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

---

## 📂 Project Structure

```text
my-digital-collection/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AddGameModal.jsx       # Custom game creation with Web Box Art Search
│   │   ├── Bookcase.jsx           # Main 3D Cabinet & Canopy renderer
│   │   ├── ControlsHeader.jsx     # Top controls toolbar & filter pills
│   │   ├── Game3DInspector.jsx    # Interactive 360° 3D box inspection stage
│   │   ├── GamesVaultModal.jsx    # Stored games catalog manager
│   │   ├── GlassDoorsOverlay.jsx  # Glossy glass doors overlay
│   │   ├── PhysicalGameCase.jsx   # 3D physical case (Spine / Front / Back)
│   │   ├── PlatformConnectModal.jsx# Account connection & quick import
│   │   ├── SettingsModal.jsx      # Vault title, shelf count & theme controls
│   │   └── Shelf.jsx              # Individual shelf floor with inline renaming
│   ├── data/
│   │   ├── defaultGames.js        # Default collection catalog
│   │   └── platformSpecs.js       # Platform tokens & shelf theme definitions
│   ├── utils/
│   │   ├── officialPsnApi.js      # PlayStation catalog resolver
│   │   ├── psnCoverResolver.js    # Cover art fallback resolver
│   │   └── storage.js             # LocalStorage persistence manager
│   ├── App.jsx                    # Root application component
│   ├── index.css                  # Cyberpunk gaming design system & 3D CSS
│   └── main.jsx                   # Application entrypoint
├── index.html
├── package.json
└── README.md
```

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Made with ⚡ for gamers who still love their physical game collection.
</p>
