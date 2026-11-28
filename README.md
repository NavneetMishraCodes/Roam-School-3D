# Doon Public School - 3D Campus Explorer

A first-person 3D exploration game of Doon Public School, Dilawarpur Mohammadi Kheri, built with HTML, CSS, JavaScript, Three.js, and Node.js.

## 🎮 Features

- **Free-roam exploration** - Walk around the entire school campus in first-person
- **3D campus buildings** - Main Building, Science Lab, Computer Lab, Library, Auditorium, Playground
- **Interactive hotspots** - Press **E** near buildings to view details and descriptions
- **HUD elements** - Compass, minimap, crosshair, and on-screen controls
- **Jump & sprint** - Space to jump, Shift to run faster
- **Node.js backend** - Express server with API endpoints for school data

## 🕹️ Controls

| Key | Action |
|-----|--------|
| W, A, S, D | Move around |
| Mouse | Look around |
| SPACE | Jump |
| SHIFT | Run |
| E | Interact / View building info |
| ESC | Release mouse cursor |

## 🚀 Quick Start

### Option 1: Open directly in browser (no installation)

Simply open `public/index.html` in any modern web browser:

```powershell
# Windows
ii public\index.html

# Or double-click the file in File Explorer
```

### Option 2: With Node.js server (for full API features)

1. **Install Node.js** from https://nodejs.org/ (if not already installed)

2. **Install dependencies**:
   ```powershell
   cd d:\PROJECTS\Test_Projects\Roam-School-3D
   npm install
   ```

3. **Start the server**:
   ```powershell
   npm start
   ```

4. **Open your browser** to: `http://localhost:3000`

## 📁 Project Structure

```
Roam-School-3D/
├── package.json          # Node.js dependencies & scripts
├── server.js             # Express server with API endpoints
├── .gitignore            # Git ignore rules
├── README.md             # This file
└── public/
    ├── index.html        # Main HTML with importmap for Three.js
    ├── css/
    │   └── style.css     # Game UI styling
    ├── js/
    │   ├── game.js       # Main game engine & Three.js scene
    │   ├── player.js     # FPS player controls
    │   ├── campus.js     # Campus building generation
    │   └── ui.js         # User interface & HUD
    └── assets/           # Placeholder for images/textures
```

## 🗺️ Campus Buildings

- **Main Building** - Academic classrooms and administration
- **Science Laboratory** - Physics, chemistry, and biology labs
- **Computer Laboratory** - Modern computers and internet access
- **Library** - Books, study areas, and reading rooms
- **Auditorium** - Assemblies, events, and performances
- **Playground** - Sports and morning assembly area

## 🔧 Adding Real Google Maps Data

The Google Maps API quota may be exhausted. When available, you can add real photos and data:

1. Get Place ID using `GOOGLE_MAPS_TEXT_SEARCH`
2. Get place details with photos using `GOOGLE_MAPS_GET_PLACE_DETAILS`
3. Fetch photos using `GOOGLE_MAPS_PLACE_PHOTO`
4. Update `server.js` API endpoints with real data
5. Map photo URLs as textures on building faces in `campus.js`

## 🛠️ Technologies

- **Three.js** - 3D graphics engine
- **PointerLockControls** - First-person camera controls
- **Express.js** - Node.js web server
- **HTML5/CSS3** - UI and styling
- **JavaScript ES6+** - Game logic

## 📄 License

MIT License