import React, { useState } from 'react';
import { PhysicalGameCase } from './PhysicalGameCase';
import { Layers, Sliders, Edit2, Check, Trash2 } from 'lucide-react';

export const Shelf = ({
  floorIndex,
  floorName = `Shelf #${floorIndex + 1}`,
  games = [],
  viewMode = 'spine',
  floorLayout = { mode: 'uniform' },
  onToggleFloorMode,
  onCycleGameFacing,
  onSelectGame,
  onMoveGameToFloor,
  onRenameFloor,
  onRemoveFloor,
  glassDoorsEnabled = false,
  totalFloorsCount = 4
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(floorName);

  const isDynamicFloor = floorLayout.mode === 'dynamic';

  const handleDragOver = (e) => {
    e.preventDefault();
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = 'move';
    }
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    try {
      const rawData = e.dataTransfer.getData('text/plain');
      if (!rawData) return;
      const data = JSON.parse(rawData);
      if (data.gameId && onMoveGameToFloor) {
        onMoveGameToFloor(data.gameId, floorIndex);
      }
    } catch (err) {
      console.error('Drop handling error:', err);
    }
  };

  const handleSaveName = () => {
    if (tempName.trim() && onRenameFloor) {
      onRenameFloor(floorIndex, tempName.trim());
    }
    setIsEditingName(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveName();
    } else if (e.key === 'Escape') {
      setTempName(floorName);
      setIsEditingName(false);
    }
  };

  return (
    <div 
      className={`bookcase-shelf-floor floor-${floorIndex} ${isDragOver ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      
      {/* Floor Header Toolbar */}
      <div className="shelf-header-toolbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.45rem 1rem', background: 'rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        
        {/* Left: Editable Shelf Name & Game Counter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#cbd5e1', fontSize: '0.82rem', fontWeight: 600 }}>
          <Layers className="w-4 h-4 text-cyan-400" />
          
          {isEditingName ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <input 
                type="text" 
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
                style={{ padding: '2px 8px', fontSize: '0.82rem', background: '#0f172a', border: '1px solid #00f0ff', color: '#fff', borderRadius: '4px', outline: 'none' }}
              />
              <button 
                onClick={handleSaveName}
                style={{ background: '#10b981', border: 'none', color: '#fff', padding: '3px 6px', borderRadius: '4px', cursor: 'pointer' }}
                title="Save Name"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: '#ffffff', letterSpacing: '0.02em' }}>{floorName}</span>
              <button 
                onClick={() => { setTempName(floorName); setIsEditingName(true); }}
                style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '2px', display: 'flex', alignItems: 'center' }}
                title="Rename Shelf Floor"
              >
                <Edit2 className="w-3.5 h-3.5 hover:text-cyan-400" />
              </button>
            </div>
          )}

          <span style={{ fontSize: '0.72rem', background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '10px', color: '#94a3b8' }}>
            {games.length} Games
          </span>
        </div>

        {/* Right Controls: Mode Switcher & Remove Shelf Option */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          
          {/* Per-Floor View Mode Toggle */}
          <button
            onClick={() => onToggleFloorMode(floorIndex)}
            style={{
              padding: '0.25rem 0.65rem',
              fontSize: '0.74rem',
              fontWeight: 600,
              background: isDynamicFloor ? 'linear-gradient(135deg, #00f0ff, #0072ce)' : 'rgba(255,255,255,0.08)',
              color: isDynamicFloor ? '#050b14' : '#fff',
              border: isDynamicFloor ? '1px solid #00f0ff' : '1px solid rgba(255,255,255,0.12)',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.2s ease'
            }}
            title={isDynamicFloor ? 'Dynamic Custom View active: Per-game custom facing enabled' : 'Uniform View active: Click to toggle custom facing mode'}
          >
            <Sliders className="w-3.5 h-3.5" />
            {isDynamicFloor ? 'Dynamic Custom View' : 'Uniform View'}
          </button>

          {/* Remove Shelf Button (if totalFloorsCount > 1) */}
          {totalFloorsCount > 1 && onRemoveFloor && (
            <button
              onClick={() => onRemoveFloor(floorIndex)}
              style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239,68,68,0.4)', color: '#f87171', padding: '0.25rem 0.45rem', borderRadius: '6px', cursor: 'pointer' }}
              title="Remove this shelf floor"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}

        </div>

      </div>

      {/* Physical Shelf Floor Interior */}
      <div className="shelf-floor-interior">
        
        {/* Glass reflection panel if enabled */}
        {glassDoorsEnabled && <div className="glass-reflection-overlay" />}

        {games.length === 0 ? (
          <div style={{ width: '100%', textAlign: 'center', padding: '2.5rem 0', color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem' }}>
            Empty Shelf. Drag & drop games here or tap ⇄ Move to place games!
          </div>
        ) : (
          games.map((game, idx) => (
            <PhysicalGameCase
              key={game.id || `game-${idx}`}
              game={game}
              viewMode={isDynamicFloor ? (game.caseFacing || 'spine') : viewMode}
              onSelectGame={onSelectGame}
              onCycleFacing={onCycleGameFacing}
              onMoveGameToFloor={onMoveGameToFloor}
              totalFloorsCount={totalFloorsCount}
              isDynamicFloor={isDynamicFloor}
            />
          ))
        )}

      </div>

      {/* Wooden / Glass Shelf Ledge */}
      <div className="shelf-ledge-beam" />
    </div>
  );
};
