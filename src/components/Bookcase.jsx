import React from 'react';
import { Shelf } from './Shelf';
import { GlassDoorsOverlay } from './GlassDoorsOverlay';
import { SHELF_THEMES } from '../data/platformSpecs';
import { PlusCircle } from 'lucide-react';

const DEFAULT_THEME_SPEC = {
  woodBg: 'linear-gradient(180deg, #0d111a 0%, #05080e 100%)',
  shelfBorder: '#00f0ff',
  shelfShadow: 'rgba(0, 240, 255, 0.25)',
  backdrop: 'radial-gradient(circle at 50% 30%, #150d2a 0%, #030208 100%)',
  ambientLight: 'rgba(255, 0, 128, 0.2)',
  accent: '#00f0ff'
};

export const Bookcase = ({
  floorsCount = 4,
  floorNames = {},
  games = [],
  viewMode = 'spine',
  shelfTheme = 'cyberpunkGlass',
  themeId,
  ledColor = '#00f0ff',
  lightId = 'cyan',
  glassDoorsEnabled = false,
  glassDoors,
  floorLayouts = {},
  vaultTitle = "MY DIGITAL COLLECTION VAULT",
  onToggleFloorMode,
  onCycleGameFacing,
  onSelectGame,
  onMoveGameToFloor,
  onRenameFloor,
  onAddFloor,
  onRemoveFloor
}) => {
  const activeThemeId = themeId || shelfTheme || 'cyberpunkGlass';
  const rawSpec = SHELF_THEMES[activeThemeId] || SHELF_THEMES.cyberpunk || SHELF_THEMES.darkOak;
  const themeSpec = {
    ...DEFAULT_THEME_SPEC,
    ...rawSpec
  };

  const isGlassDoors = glassDoorsEnabled || glassDoors || false;

  // Group games by floorIndex (0 to floorsCount - 1)
  const floorGamesMap = {};
  for (let i = 0; i < floorsCount; i++) {
    floorGamesMap[i] = [];
  }

  games.forEach(g => {
    const rawFloor = g.floorIndex !== undefined ? g.floorIndex : 0;
    const fIdx = Math.min(Math.max(0, rawFloor), floorsCount - 1);
    if (!floorGamesMap[fIdx]) floorGamesMap[fIdx] = [];
    floorGamesMap[fIdx].push(g);
  });

  // Sort games by position within each floor
  Object.keys(floorGamesMap).forEach(fIdx => {
    floorGamesMap[fIdx].sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
  });

  return (
    <div 
      className={`bookcase-outer-container light-mode-${lightId}`}
      style={{
        '--shelf-backdrop': themeSpec.backdrop,
        '--ambient-color': ledColor || themeSpec.ambientLight,
        '--accent-color': themeSpec.accent
      }}
    >
      {/* 3D Bookcase Crown / Top Canopy */}
      <div 
        className="bookcase-crown"
        style={{
          background: themeSpec.woodBg,
          borderColor: themeSpec.shelfBorder
        }}
      >
        <div className="crown-led-strip" style={{ background: ledColor }} />
        <div className="crown-brand-plate">
          <span className="plate-text">{vaultTitle}</span>
        </div>
      </div>

      {/* Main Cabinet Body with Side Panels */}
      <div className="bookcase-cabinet-body">
        {/* Left Outer Side Panel */}
        <div 
          className="side-panel panel-left"
          style={{ background: themeSpec.woodBg, borderColor: themeSpec.shelfBorder }}
        />

        {/* Interior Backdrop & Shelves */}
        <div 
          className="bookcase-interior"
          style={{ background: themeSpec.backdrop }}
        >
          {/* Ambient Lighting Overlay */}
          <div className="ambient-light-glow" style={{ background: `radial-gradient(ellipse at top, ${ledColor}28 0%, transparent 75%)` }} />

          {/* Shelves Floors Stack */}
          <div className="floors-stack">
            {Array.from({ length: floorsCount }).map((_, idx) => (
              <Shelf
                key={`floor-${idx}`}
                floorIndex={idx}
                floorName={floorNames[idx] || `Shelf #${idx + 1}`}
                games={floorGamesMap[idx] || []}
                viewMode={viewMode}
                floorLayout={floorLayouts[idx] || { mode: 'uniform' }}
                onToggleFloorMode={onToggleFloorMode}
                onCycleGameFacing={onCycleGameFacing}
                onSelectGame={onSelectGame}
                onMoveGameToFloor={onMoveGameToFloor}
                onRenameFloor={onRenameFloor}
                onRemoveFloor={onRemoveFloor}
                glassDoorsEnabled={isGlassDoors}
                totalFloorsCount={floorsCount}
              />
            ))}
          </div>

          {/* Add New Shelf Floor Button */}
          {onAddFloor && (
            <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
              <button 
                className="cyber-btn cyber-btn-secondary"
                onClick={onAddFloor}
                style={{ background: 'rgba(15,23,42,0.85)', border: '1px dashed #00f0ff', color: '#00f0ff', padding: '0.65rem 1.5rem', borderRadius: '10px' }}
              >
                <PlusCircle className="w-4 h-4 mr-2 inline" />
                + Add New Shelf Floor (Shelf #{floorsCount + 1})
              </button>
            </div>
          )}

          {/* Glass Doors Overlay */}
          <GlassDoorsOverlay enabled={isGlassDoors} />
        </div>

        {/* Right Outer Side Panel */}
        <div 
          className="side-panel panel-right"
          style={{ background: themeSpec.woodBg, borderColor: themeSpec.shelfBorder }}
        />
      </div>

      {/* 3D Bookcase Base / Footer */}
      <div 
        className="bookcase-base-pedestal"
        style={{
          background: themeSpec.woodBg,
          borderColor: themeSpec.shelfBorder
        }}
      />
    </div>
  );
};
