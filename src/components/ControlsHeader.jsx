import React, { useState } from 'react';
import { 
  Gamepad2, 
  ShieldCheck, 
  Palette, 
  Sun, 
  Layers, 
  PlusCircle, 
  Trash2, 
  Database,
  Search,
  AlertTriangle,
  X,
  Settings as SettingsIcon,
  Menu,
  SlidersHorizontal
} from 'lucide-react';

export const ControlsHeader = ({
  viewMode,
  onChangeViewMode,
  platformFilter = 'ALL',
  onChangePlatformFilter,
  searchQuery = '',
  onChangeSearchQuery,
  shelfTheme,
  onChangeShelfTheme,
  ledColor,
  onChangeLedColor,
  glassDoorsEnabled,
  onToggleGlassDoors,
  onOpenConnectModal,
  onOpenVaultModal,
  onOpenSettingsModal,
  onClearDatabase,
  onOpenAddGameModal,
  vaultCatalogCount = 0
}) => {
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleConfirmClear = () => {
    onClearDatabase();
    setShowClearConfirm(false);
  };

  const platforms = [
    { id: 'ALL', label: 'All' },
    { id: 'PS5', label: 'PS5' },
    { id: 'PS4', label: 'PS4' },
    { id: 'STEAM', label: 'Steam' },
    { id: 'SWITCH', label: 'Switch' },
    { id: 'XBOX', label: 'Xbox' }
  ];

  return (
    <header className={`app-controls-header ${isMobileMenuOpen ? 'mobile-menu-expanded' : ''}`}>
      
      {/* Top Header Row */}
      <div className="header-top-bar">
        {/* App Branding */}
        <div className="app-brand-block">
          <Gamepad2 className="w-7 h-7 text-cyan-400 brand-icon" />
          <div>
            <h1 className="brand-title">My Digital Collection</h1>
            <p className="brand-subtitle desktop-only-text">3D Collector Cases • PlayStation & Steam</p>
          </div>
        </div>

        {/* Mobile View Switcher & Menu Toggle */}
        <div className="header-mobile-right-actions">
          {/* Facing View Switcher */}
          <div className="control-btn-group header-view-switcher">
            <button 
              className={`control-toggle-btn ${viewMode === 'spine' ? 'active' : ''}`}
              onClick={() => onChangeViewMode('spine')}
              title="Spine View (Vertical sideways cases)"
            >
              Spine
            </button>
            <button 
              className={`control-toggle-btn ${viewMode === 'front' ? 'active' : ''}`}
              onClick={() => onChangeViewMode('front')}
              title="Front Cover View (Picture ledge)"
            >
              Front
            </button>
          </div>

          {/* Mobile Menu Drawer Toggle Button */}
          <button 
            className="mobile-drawer-toggle-btn cyber-btn cyber-btn-secondary"
            onClick={() => setIsMobileMenuOpen(prev => !prev)}
            title="Toggle Controls & Filters Drawer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <SlidersHorizontal className="w-5 h-5 text-cyan-400" />}
          </button>
        </div>

        {/* Desktop Controls Group */}
        <div className="controls-group-row desktop-controls-row">
          
          {/* Connect Real Accounts */}
          <button className="cyber-btn cyber-btn-secondary connect-btn" onClick={onOpenConnectModal}>
            <ShieldCheck className="w-4 h-4 mr-1.5 inline text-emerald-400" />
            Connect Steam / PSN
          </button>

          {/* Games Vault (Stored Catalog) */}
          <button className="cyber-btn cyber-btn-secondary vault-btn" onClick={onOpenVaultModal}>
            <Database className="w-4 h-4 mr-1.5 inline text-indigo-400" />
            Games Vault
            <span style={{ marginLeft: '6px', padding: '1px 6px', background: '#6366f1', color: '#fff', borderRadius: '10px', fontSize: '0.72rem', fontWeight: 700 }}>
              {vaultCatalogCount}
            </span>
          </button>

          {/* Custom Game Add */}
          <button className="cyber-btn cyber-btn-primary add-btn" onClick={onOpenAddGameModal}>
            <PlusCircle className="w-4 h-4 mr-1.5 inline" />
            Add Game
          </button>

          {/* Settings Tab Modal */}
          <button className="cyber-btn cyber-btn-secondary" onClick={onOpenSettingsModal} title="Vault Settings">
            <SettingsIcon className="w-4 h-4 mr-1.5 inline text-cyan-400" />
            Settings
          </button>

          {/* Clear DB / Reset */}
          <button 
            className="cyber-btn cyber-btn-danger"
            onClick={() => setShowClearConfirm(true)}
            title="Clear all games from bookcase"
          >
            <Trash2 className="w-4 h-4 mr-1.5 inline" />
            Clear DB
          </button>

        </div>
      </div>

      {/* Header Filter Bar (Collapsible on Mobile, always visible on Desktop) */}
      <div className={`header-filters-row ${isMobileMenuOpen ? 'mobile-filters-open' : 'mobile-filters-closed'}`}>
        
        {/* Search Input Box */}
        <div className="search-box-container">
          <Search className="w-4 h-4 text-gray-400" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
          <input 
            type="text" 
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => onChangeSearchQuery(e.target.value)}
            className="header-search-input"
          />
          {searchQuery && (
            <button 
              onClick={() => onChangeSearchQuery('')}
              style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Platform Filter Pills */}
        <div className="platform-filter-pills">
          {platforms.map(p => (
            <button
              key={p.id}
              className={`filter-pill ${platformFilter === p.id ? 'active' : ''}`}
              onClick={() => onChangePlatformFilter(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Mobile Action Buttons Grid inside Drawer */}
        <div className="mobile-drawer-actions-grid">
          <button className="cyber-btn cyber-btn-secondary" onClick={() => { onOpenConnectModal(); setIsMobileMenuOpen(false); }}>
            <ShieldCheck className="w-4 h-4 mr-1.5 inline text-emerald-400" />
            Connect Accounts
          </button>

          <button className="cyber-btn cyber-btn-secondary" onClick={() => { onOpenVaultModal(); setIsMobileMenuOpen(false); }}>
            <Database className="w-4 h-4 mr-1.5 inline text-indigo-400" />
            Vault ({vaultCatalogCount})
          </button>

          <button className="cyber-btn cyber-btn-primary" onClick={() => { onOpenAddGameModal(); setIsMobileMenuOpen(false); }}>
            <PlusCircle className="w-4 h-4 mr-1.5 inline" />
            Add Game
          </button>

          <button className="cyber-btn cyber-btn-secondary" onClick={() => { onOpenSettingsModal(); setIsMobileMenuOpen(false); }}>
            <SettingsIcon className="w-4 h-4 mr-1.5 inline text-cyan-400" />
            Settings
          </button>

          <button className="cyber-btn cyber-btn-danger" onClick={() => { setShowClearConfirm(true); setIsMobileMenuOpen(false); }}>
            <Trash2 className="w-4 h-4 mr-1.5 inline" />
            Clear DB
          </button>
        </div>

        {/* Theme Options */}
        <div className="theme-options-row">
          <div className="picker-item">
            <Palette className="w-4 h-4 text-gray-400" />
            <select 
              value={shelfTheme} 
              onChange={(e) => onChangeShelfTheme(e.target.value)}
              className="theme-select-input"
            >
              <option value="cyberpunkGlass">⚡ Cyberpunk Neon</option>
              <option value="darkOak">Dark Oak Wood</option>
              <option value="mahogany">Rich Mahogany</option>
              <option value="industrialSteel">Industrial Steel</option>
              <option value="birchWhite">Birch White</option>
            </select>
          </div>

          <div className="picker-item">
            <Sun className="w-4 h-4 text-amber-400" />
            <input 
              type="color" 
              value={ledColor} 
              onChange={(e) => onChangeLedColor(e.target.value)}
              className="led-color-picker"
              title="Adjust LED Shelf Light Color"
            />
          </div>

          <button 
            className={`glass-doors-toggle-btn ${glassDoorsEnabled ? 'active' : ''}`}
            onClick={onToggleGlassDoors}
          >
            <Layers className="w-4 h-4 mr-1 inline" />
            Glass: {glassDoorsEnabled ? 'ON' : 'OFF'}
          </button>
        </div>

      </div>

      {/* Clear Database Confirmation Modal */}
      {showClearConfirm && (
        <div className="modal-backdrop-overlay" onClick={() => setShowClearConfirm(false)}>
          <div className="confirm-modal-card" style={{ maxWidth: '420px', padding: '1.5rem', background: '#0f172a', border: '1px solid #ef4444', borderRadius: '12px', color: '#fff', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-3" />
            <h3 style={{ margin: '0 0 8px 0', fontSize: '1.15rem' }}>Clear All Games from Bookcase?</h3>
            <p style={{ margin: '0 0 1.25rem 0', fontSize: '0.85rem', color: '#94a3b8', lineHeight: '1.4' }}>
              This will remove all physical game cases currently placed on your bookcase. You can re-add any game anytime from your <strong>Games Vault Catalog</strong>!
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              <button 
                onClick={() => setShowClearConfirm(false)}
                className="cyber-btn cyber-btn-secondary"
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirmClear}
                className="cyber-btn cyber-btn-danger"
              >
                Yes, Clear All Games
              </button>
            </div>
          </div>
        </div>
      )}

    </header>
  );
};
