import React, { useState, useEffect } from 'react';
import { Bookcase } from './components/Bookcase';
import { ControlsHeader } from './components/ControlsHeader';
import { Game3DInspector } from './components/Game3DInspector';
import { PlatformConnectModal } from './components/PlatformConnectModal';
import { AddGameModal } from './components/AddGameModal';
import { GamesVaultModal } from './components/GamesVaultModal';
import { SettingsModal } from './components/SettingsModal';
import { DEFAULT_GAMES } from './data/defaultGames';
import { 
  loadStoredGames, 
  saveStoredGames, 
  loadShelfTheme, 
  saveShelfTheme, 
  loadLedColor, 
  saveLedColor,
  loadVaultCatalog,
  saveVaultCatalog,
  getDefaultVaultCatalog,
  loadFloorLayouts,
  saveFloorLayouts,
  loadVaultTitle,
  saveVaultTitle,
  loadFloorsCount,
  saveFloorsCount,
  loadFloorNames,
  saveFloorNames,
  clearAllGamesDatabase,
  restoreDefaultDemoLibrary
} from './utils/storage';
import './index.css';

export default function App() {
  const [games, setGames] = useState([]);
  const [vaultCatalog, setVaultCatalog] = useState([]);
  const [floorLayouts, setFloorLayouts] = useState({});

  // Dynamic Floors Count & Custom Shelf Floor Names
  const [floorsCount, setFloorsCount] = useState(4);
  const [floorNames, setFloorNames] = useState({});

  // View, Filters, Title & Theme state
  const [viewMode, setViewMode] = useState('spine'); // 'spine' | 'front'
  const [platformFilter, setPlatformFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [vaultTitle, setVaultTitle] = useState("MY DIGITAL COLLECTION VAULT");

  const [shelfTheme, setShelfTheme] = useState('cyberpunkGlass');
  const [ledColor, setLedColor] = useState('#00f0ff');
  const [glassDoorsEnabled, setGlassDoorsEnabled] = useState(false);

  // Modals state
  const [selectedGame, setSelectedGame] = useState(null);
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  const [isAddGameModalOpen, setIsAddGameModalOpen] = useState(false);
  const [isVaultModalOpen, setIsVaultModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  // Initial Data Load
  useEffect(() => {
    const loadedGames = loadStoredGames();
    const loadedVault = loadVaultCatalog();
    const loadedLayouts = loadFloorLayouts();
    const loadedTheme = loadShelfTheme();
    const loadedColor = loadLedColor();
    const loadedTitle = loadVaultTitle();
    const loadedCount = loadFloorsCount();
    const loadedNames = loadFloorNames();

    setGames(loadedGames);
    setVaultCatalog(loadedVault);
    setFloorLayouts(loadedLayouts);
    setShelfTheme(loadedTheme);
    setLedColor(loadedColor);
    setVaultTitle(loadedTitle);
    setFloorsCount(loadedCount);
    setFloorNames(loadedNames);
  }, []);

  // Save games whenever changed
  useEffect(() => {
    saveStoredGames(games);
  }, [games]);

  // Save Vault catalog
  useEffect(() => {
    saveVaultCatalog(vaultCatalog);
  }, [vaultCatalog]);

  // Save floor layouts
  useEffect(() => {
    saveFloorLayouts(floorLayouts);
  }, [floorLayouts]);

  // Save Vault Title
  const handleSaveVaultTitle = (newTitle) => {
    setVaultTitle(newTitle);
    saveVaultTitle(newTitle);
  };

  // Rename a Shelf Floor
  const handleRenameFloor = (floorIdx, newName) => {
    setFloorNames(prev => {
      const updated = { ...prev, [floorIdx]: newName };
      saveFloorNames(updated);
      return updated;
    });
  };

  // Add a new Shelf Floor
  const handleAddFloor = () => {
    const nextIdx = floorsCount;
    const newCount = floorsCount + 1;
    setFloorsCount(newCount);
    saveFloorsCount(newCount);

    setFloorNames(prev => {
      const updated = { ...prev, [nextIdx]: `Shelf #${nextIdx + 1} — Custom` };
      saveFloorNames(updated);
      return updated;
    });
  };

  // Remove a Shelf Floor
  const handleRemoveFloor = (floorIdxToRemove) => {
    if (floorsCount <= 1) return;
    const newCount = floorsCount - 1;
    setFloorsCount(newCount);
    saveFloorsCount(newCount);

    setGames(prev => prev.map(g => {
      if (g.floorIndex === floorIdxToRemove) {
        return { ...g, floorIndex: 0 };
      }
      if (g.floorIndex > floorIdxToRemove) {
        return { ...g, floorIndex: g.floorIndex - 1 };
      }
      return g;
    }));
  };

  // Filter games based on Platform Pills & Search Query
  const displayedGames = games.filter(game => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const titleMatch = game.title.toLowerCase().includes(q);
      const platMatch = game.platform.toLowerCase().includes(q);
      if (!titleMatch && !platMatch) return false;
    }

    if (platformFilter === 'ALL') return true;

    const p = (game.platform || '').toUpperCase();
    if (platformFilter === 'PS5') return p.includes('PS5');
    if (platformFilter === 'PS4') return p.includes('PS4');
    if (platformFilter === 'STEAM') return p.includes('STEAM') || p.includes('PC');
    if (platformFilter === 'SWITCH') return p.includes('SWITCH') || p.includes('NINTENDO');
    if (platformFilter === 'XBOX') return p.includes('XBOX');

    return true;
  });

  // Toggle Per-Floor Layout Mode ('uniform' <-> 'dynamic')
  const handleToggleFloorMode = (floorIndex) => {
    setFloorLayouts(prev => {
      const currentMode = prev[floorIndex]?.mode || 'uniform';
      const newMode = currentMode === 'uniform' ? 'dynamic' : 'uniform';
      return {
        ...prev,
        [floorIndex]: { ...prev[floorIndex], mode: newMode }
      };
    });
  };

  // Cycle individual Game Facing Mode ('spine' -> 'front' -> 'back' -> 'spine')
  const handleCycleGameFacing = (gameId) => {
    const targetGame = games.find(g => g.id === gameId);
    if (targetGame) {
      const targetFloorIdx = targetGame.floorIndex;
      setFloorLayouts(prev => ({
        ...prev,
        [targetFloorIdx]: { mode: 'dynamic' }
      }));
    }

    setGames(prev => prev.map(g => {
      if (g.id === gameId) {
        const currentFacing = g.caseFacing || viewMode;
        let nextFacing = 'front';
        if (currentFacing === 'spine') nextFacing = 'front';
        else if (currentFacing === 'front') nextFacing = 'back';
        else nextFacing = 'spine';

        return { ...g, caseFacing: nextFacing };
      }
      return g;
    }));
  };

  // Move Game to another floor via Drag-and-Drop
  const handleMoveGameToFloor = (gameId, targetFloor) => {
    setGames(prev => prev.map(g => {
      if (g.id === gameId) {
        return { ...g, floorIndex: targetFloor };
      }
      return g;
    }));
  };

  // Clear Database (Clears both active games AND Games Vault catalog)
  const handleClearDatabase = () => {
    clearAllGamesDatabase();
    setGames([]);
    setVaultCatalog([]);
  };

  // Restore Default Demo Library
  const handleRestoreDemoLibrary = () => {
    restoreDefaultDemoLibrary();
    setGames(DEFAULT_GAMES);
    setVaultCatalog(getDefaultVaultCatalog());
  };

  // Add imported games with Smart Multi-Floor Distribution across available floors
  const handleImportGames = (newGames) => {
    if (!newGames || newGames.length === 0) return;

    // Calculate required floors if needed
    const totalCount = newGames.length + games.length;
    const requiredFloors = Math.max(floorsCount, Math.ceil(totalCount / 10));
    if (requiredFloors > floorsCount) {
      setFloorsCount(requiredFloors);
      saveFloorsCount(requiredFloors);
    }

    const distributedGames = newGames.map((game, idx) => {
      const assignedFloor = game.floorIndex !== undefined ? game.floorIndex : (idx % requiredFloors);
      return {
        ...game,
        floorIndex: assignedFloor
      };
    });

    setGames(prev => {
      const updated = [...distributedGames, ...prev];
      saveStoredGames(updated);
      return updated;
    });

    setVaultCatalog(prev => {
      const existingTitles = new Set(prev.map(g => g.title.toLowerCase()));
      const uniqueNew = newGames.filter(g => !existingTitles.has(g.title.toLowerCase()));
      const updatedVault = [...prev, ...uniqueNew];
      saveVaultCatalog(updatedVault);
      return updatedVault;
    });
  };

  // Place ALL Vault Catalog games onto Bookcase Shelves
  const handleAddAllVaultToBookcase = (catalogToPlace) => {
    if (!catalogToPlace || catalogToPlace.length === 0) return;

    const requiredFloors = Math.max(floorsCount, Math.ceil(catalogToPlace.length / 10));
    if (requiredFloors > floorsCount) {
      setFloorsCount(requiredFloors);
      saveFloorsCount(requiredFloors);
    }

    const bookcaseGames = catalogToPlace.map((item, idx) => ({
      ...item,
      id: `shelf-${Date.now()}-${idx}`,
      floorIndex: idx % requiredFloors,
      caseFacing: 'spine'
    }));

    setGames(bookcaseGames);
    saveStoredGames(bookcaseGames);
  };

  // Add single game from Vault Catalog to specific shelf floor
  const handleAddGameToFloor = (vaultGame, targetFloor) => {
    const newBookcaseGame = {
      ...vaultGame,
      id: `shelf-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      floorIndex: targetFloor,
      caseFacing: 'spine'
    };

    setGames(prev => {
      const updated = [newBookcaseGame, ...prev];
      saveStoredGames(updated);
      return updated;
    });
  };

  // Update Game Status directly
  const handleUpdateGameStatus = (gameId, newStatus) => {
    setGames(prev => prev.map(g => g.id === gameId ? { ...g, status: newStatus } : g));
    setVaultCatalog(prev => prev.map(g => g.id === gameId ? { ...g, status: newStatus } : g));
  };

  // Update Game Details
  const handleUpdateGame = (updatedGame) => {
    setGames(prev => prev.map(g => g.id === updatedGame.id ? updatedGame : g));
    setVaultCatalog(prev => prev.map(g => g.id === updatedGame.id ? updatedGame : g));
    setSelectedGame(updatedGame);
  };

  // Delete Single Game
  const handleDeleteGame = (gameId) => {
    setGames(prev => prev.filter(g => g.id !== gameId));
    setSelectedGame(null);
  };

  return (
    <div className={`app-root-wrapper theme-${shelfTheme}`}>
      
      <ControlsHeader
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        platformFilter={platformFilter}
        onChangePlatformFilter={setPlatformFilter}
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        shelfTheme={shelfTheme}
        onChangeShelfTheme={(t) => { setShelfTheme(t); saveShelfTheme(t); }}
        ledColor={ledColor}
        onChangeLedColor={(c) => { setLedColor(c); saveLedColor(c); }}
        glassDoorsEnabled={glassDoorsEnabled}
        onToggleGlassDoors={() => setGlassDoorsEnabled(prev => !prev)}
        onOpenConnectModal={() => setIsConnectModalOpen(true)}
        onOpenVaultModal={() => setIsVaultModalOpen(true)}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
        onClearDatabase={handleClearDatabase}
        onOpenAddGameModal={() => setIsAddGameModalOpen(true)}
        vaultCatalogCount={vaultCatalog.length}
      />

      <main className="bookcase-viewport-container">
        <Bookcase
          floorsCount={floorsCount}
          floorNames={floorNames}
          games={displayedGames}
          viewMode={viewMode}
          shelfTheme={shelfTheme}
          ledColor={ledColor}
          glassDoorsEnabled={glassDoorsEnabled}
          floorLayouts={floorLayouts}
          vaultTitle={vaultTitle}
          onToggleFloorMode={handleToggleFloorMode}
          onCycleGameFacing={handleCycleGameFacing}
          onSelectGame={setSelectedGame}
          onMoveGameToFloor={handleMoveGameToFloor}
          onRenameFloor={handleRenameFloor}
          onAddFloor={handleAddFloor}
          onRemoveFloor={handleRemoveFloor}
        />
      </main>

      {/* 3D Rotatable Game Inspector Modal */}
      {selectedGame && (
        <Game3DInspector
          game={selectedGame}
          onClose={() => setSelectedGame(null)}
          onUpdateGame={handleUpdateGame}
          onDeleteGame={handleDeleteGame}
        />
      )}

      {/* Connect Accounts Modal */}
      {isConnectModalOpen && (
        <PlatformConnectModal
          onClose={() => setIsConnectModalOpen(false)}
          onImportGames={handleImportGames}
        />
      )}

      {/* Custom Add Game Modal */}
      {isAddGameModalOpen && (
        <AddGameModal
          floorsCount={floorsCount}
          onClose={() => setIsAddGameModalOpen(false)}
          onAddGame={(newGame) => handleImportGames([newGame])}
        />
      )}

      {/* Games Vault & Stored Catalog Modal */}
      {isVaultModalOpen && (
        <GamesVaultModal
          onClose={() => setIsVaultModalOpen(false)}
          vaultCatalog={vaultCatalog}
          activeBookcaseGames={games}
          onAddGameToFloor={handleAddGameToFloor}
          onAddAllVaultToBookcase={handleAddAllVaultToBookcase}
          onUpdateGameStatus={handleUpdateGameStatus}
          onRestoreDemoLibrary={handleRestoreDemoLibrary}
        />
      )}

      {/* Settings Modal */}
      {isSettingsModalOpen && (
        <SettingsModal
          onClose={() => setIsSettingsModalOpen(false)}
          currentVaultTitle={vaultTitle}
          onSaveVaultTitle={handleSaveVaultTitle}
          floorsCount={floorsCount}
          floorNames={floorNames}
          onSaveFloorsCount={(cnt) => { setFloorsCount(cnt); saveFloorsCount(cnt); }}
          onSaveFloorNames={(map) => { setFloorNames(map); saveFloorNames(map); }}
          shelfTheme={shelfTheme}
          onChangeShelfTheme={(t) => { setShelfTheme(t); saveShelfTheme(t); }}
          ledColor={ledColor}
          onChangeLedColor={(c) => { setLedColor(c); saveLedColor(c); }}
          glassDoorsEnabled={glassDoorsEnabled}
          onToggleGlassDoors={() => setGlassDoorsEnabled(prev => !prev)}
        />
      )}

    </div>
  );
}
