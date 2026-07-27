import React, { useState } from 'react';
import { X, Settings as SettingsIcon, Save, Palette, Sun, Layers, Plus, Trash2, Edit2 } from 'lucide-react';

export const SettingsModal = ({
  onClose,
  currentVaultTitle = "DOR SEGAL'S DIGITAL VAULT",
  onSaveVaultTitle,
  floorsCount = 4,
  floorNames = {},
  onSaveFloorsCount,
  onSaveFloorNames,
  shelfTheme = 'cyberpunkGlass',
  onChangeShelfTheme,
  ledColor = '#00f0ff',
  onChangeLedColor,
  glassDoorsEnabled = false,
  onToggleGlassDoors
}) => {
  const [vaultTitleInput, setVaultTitleInput] = useState(currentVaultTitle);
  const [localFloorsCount, setLocalFloorsCount] = useState(floorsCount);
  const [localFloorNames, setLocalFloorNames] = useState({ ...floorNames });

  const handleFloorNameChange = (idx, newName) => {
    setLocalFloorNames(prev => ({
      ...prev,
      [idx]: newName
    }));
  };

  const handleAddShelf = () => {
    const nextIdx = localFloorsCount;
    setLocalFloorsCount(prev => prev + 1);
    setLocalFloorNames(prev => ({
      ...prev,
      [nextIdx]: `Shelf #${nextIdx + 1} — Custom`
    }));
  };

  const handleRemoveShelf = (idxToRemove) => {
    if (localFloorsCount <= 1) return;
    setLocalFloorsCount(prev => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (vaultTitleInput.trim() && onSaveVaultTitle) {
      onSaveVaultTitle(vaultTitleInput.trim());
    }

    if (onSaveFloorsCount) {
      onSaveFloorsCount(localFloorsCount);
    }

    if (onSaveFloorNames) {
      onSaveFloorNames(localFloorNames);
    }

    onClose();
  };

  return (
    <div className="modal-backdrop-overlay" onClick={onClose}>
      <div className="settings-modal-card" style={{ maxWidth: '640px' }} onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X className="w-5 h-5" />
        </button>

        <div className="modal-header-block">
          <SettingsIcon className="w-8 h-8 text-cyan-400 mb-2 inline" />
          <h2>Vault & Bookcase Settings</h2>
          <p>Customize your top crown plate name, shelf floor titles, shelf count, and lighting.</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Section 1: Top Canopy Title */}
          <div className="form-field">
            <label style={{ color: '#00f0ff', fontWeight: 800 }}>Top Canopy Name Plate Text</label>
            <input 
              type="text" 
              value={vaultTitleInput} 
              onChange={(e) => setVaultTitleInput(e.target.value)}
              placeholder="e.g. DOR SEGAL'S DIGITAL VAULT"
              required 
            />
            <span className="input-hint">Displayed on the top 3D crown plate of your bookcase.</span>
          </div>

          {/* Section 2: Shelf Floors Management */}
          <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(0,240,255,0.2)', padding: '1.25rem', borderRadius: '12px', margin: '1.25rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Layers className="w-5 h-5 text-cyan-400" />
                <h3 style={{ margin: 0, fontSize: '1rem', color: '#fff' }}>Configure Shelves & Names ({localFloorsCount} Shelves)</h3>
              </div>

              <button
                type="button"
                onClick={handleAddShelf}
                className="cyber-btn cyber-btn-primary"
                style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem' }}
              >
                <Plus className="w-3.5 h-3.5 mr-1 inline" />
                + Add Shelf
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '220px', overflowY: 'auto', paddingRight: '4px' }}>
              {Array.from({ length: localFloorsCount }).map((_, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(15,23,42,0.8)', padding: '0.5rem 0.85rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 700, minWidth: '60px' }}>Floor #{idx + 1}:</span>
                  <input 
                    type="text" 
                    value={localFloorNames[idx] || `Shelf #${idx + 1}`}
                    onChange={(e) => handleFloorNameChange(idx, e.target.value)}
                    style={{ flex: 1, padding: '0.4rem 0.65rem', fontSize: '0.82rem', background: '#0f172a', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px' }}
                  />
                  {localFloorsCount > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveShelf(idx)}
                      style={{ background: 'rgba(239, 68, 68, 0.2)', border: 'none', color: '#f87171', padding: '0.4rem', borderRadius: '6px', cursor: 'pointer' }}
                      title="Remove this floor"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Theme & Lighting */}
          <div className="form-row-2">
            <div className="form-field">
              <label><Palette className="w-4 h-4 inline mr-1 text-gray-400" /> Bookcase Theme</label>
              <select value={shelfTheme} onChange={(e) => onChangeShelfTheme(e.target.value)}>
                <option value="cyberpunkGlass">⚡ Cyberpunk Neon Glass</option>
                <option value="darkOak">Dark Oak Wood</option>
                <option value="mahogany">Rich Mahogany</option>
                <option value="industrialSteel">Industrial Steel</option>
                <option value="birchWhite">Minimalist Birch White</option>
              </select>
            </div>

            <div className="form-field">
              <label><Sun className="w-4 h-4 inline mr-1 text-amber-400" /> LED Glow Color</label>
              <input 
                type="color" 
                value={ledColor} 
                onChange={(e) => onChangeLedColor(e.target.value)} 
                style={{ height: '42px', padding: '4px', cursor: 'pointer' }}
              />
            </div>
          </div>

          <div style={{ margin: '1rem 0 1.5rem 0' }}>
            <button 
              type="button"
              className={`cyber-btn ${glassDoorsEnabled ? 'cyber-btn-primary' : 'cyber-btn-secondary'}`}
              onClick={onToggleGlassDoors}
              style={{ width: '100%' }}
            >
              <Layers className="w-4 h-4 mr-2 inline" />
              Glass Cabinet Doors: {glassDoorsEnabled ? 'ENABLED (ON)' : 'DISABLED (OFF)'}
            </button>
          </div>

          {/* Submit */}
          <div style={{ display: 'flex', gap: '0.85rem', marginTop: '1.5rem' }}>
            <button type="submit" className="cyber-btn cyber-btn-primary" style={{ flex: 1.5 }}>
              <Save className="w-4 h-4 mr-2 inline" />
              Save Settings
            </button>
            <button type="button" className="cyber-btn cyber-btn-secondary" onClick={onClose} style={{ flex: 1 }}>
              Cancel
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
