import React, { useState } from 'react';
import { X, Search, Database, Plus, Check, Gamepad2, RotateCcw, Zap, Tag } from 'lucide-react';
import confetti from 'canvas-confetti';

export const GamesVaultModal = ({
  onClose,
  vaultCatalog = [],
  activeBookcaseGames = [],
  onAddGameToFloor,
  onAddAllVaultToBookcase,
  onUpdateGameStatus,
  onRestoreDemoLibrary
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState('ALL'); // 'ALL' | 'PSN' | 'STEAM' | 'OTHER'
  const [selectedFloor, setSelectedFloor] = useState(0);

  // Check if a game is already placed on bookcase
  const isGameOnBookcase = (gameTitle) => {
    return activeBookcaseGames.some(g => g.title.toLowerCase() === gameTitle.toLowerCase());
  };

  const filteredGames = vaultCatalog.filter(game => {
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          game.platform.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (platformFilter === 'PSN') {
      return game.platform.startsWith('PS');
    }
    if (platformFilter === 'STEAM') {
      return game.platform.toLowerCase() === 'steam' || game.platform.toLowerCase() === 'pc';
    }
    if (platformFilter === 'OTHER') {
      return !game.platform.startsWith('PS') && game.platform.toLowerCase() !== 'steam';
    }

    return true;
  });

  const handlePlaceOnShelf = (game, targetFloor) => {
    onAddGameToFloor(game, targetFloor);
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
  };

  const handlePlaceAllOnShelves = () => {
    if (onAddAllVaultToBookcase) {
      onAddAllVaultToBookcase(vaultCatalog);
      confetti({ particleCount: 150, spread: 90, origin: { y: 0.5 } });
    }
  };

  const handleStatusChange = (game, newStatus) => {
    if (onUpdateGameStatus) {
      onUpdateGameStatus(game.id, newStatus);
    }
  };

  const handleRestore = () => {
    if (onRestoreDemoLibrary) {
      onRestoreDemoLibrary();
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.5 } });
    }
  };

  return (
    <div className="modal-backdrop-overlay" onClick={onClose}>
      <div className="vault-modal-card" style={{ maxWidth: '960px', width: '94vw', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }} onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', background: 'rgba(15,23,42,0.6)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Database className="w-7 h-7 text-indigo-400" />
            <div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#fff', fontWeight: 700 }}>Games Vault & Stored Catalog</h2>
              <p style={{ margin: 0, fontSize: '0.8rem', color: '#94a3b8' }}>
                All {vaultCatalog.length} games found across your PlayStation and Steam accounts.
              </p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter & Action Toolbar */}
        <div style={{ padding: '1rem 1.5rem', background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Search Box */}
          <div style={{ position: 'relative', flex: '1', minWidth: '200px' }}>
            <Search className="w-4 h-4 text-gray-400" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Search stored catalog (e.g. Spider-Man, Ronin, CS2)..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ width: '100%', padding: '0.55rem 0.85rem 0.55rem 2.2rem', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '8px', color: '#fff', fontSize: '0.85rem' }}
            />
          </div>

          {/* Platform Filters */}
          <div style={{ display: 'flex', gap: '0.35rem', background: 'rgba(0,0,0,0.4)', padding: '3px', borderRadius: '8px' }}>
            {['ALL', 'PSN', 'STEAM'].map(pf => (
              <button
                key={pf}
                onClick={() => setPlatformFilter(pf)}
                style={{
                  padding: '0.4rem 0.75rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  background: platformFilter === pf ? '#6366f1' : 'transparent',
                  color: platformFilter === pf ? '#fff' : '#94a3b8'
                }}
              >
                {pf === 'ALL' ? `All (${vaultCatalog.length})` : pf === 'PSN' ? 'PlayStation' : 'Steam'}
              </button>
            ))}
          </div>

          {/* Action: Place ALL Games onto Bookcase Shelves */}
          <button
            onClick={handlePlaceAllOnShelves}
            className="cyber-btn cyber-btn-primary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}
            title="Place all games in vault across bookcase shelves automatically!"
          >
            <Zap className="w-4 h-4 mr-1.5 inline text-amber-300" />
            Place ALL ({vaultCatalog.length}) Games on Bookcase
          </button>
        </div>

        {/* Vault Catalog Grid */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem 1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
          {filteredGames.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem 1rem', color: '#94a3b8' }}>
              <Gamepad2 className="w-12 h-12 text-gray-600 mb-2 mx-auto" />
              <p style={{ margin: '0 0 12px 0', fontSize: '1rem', fontWeight: 600 }}>No games currently in Vault</p>
              <button 
                onClick={handleRestore}
                className="cyber-btn cyber-btn-primary"
              >
                <RotateCcw className="w-4 h-4 mr-1.5 inline" />
                Restore Default Demo Library (120+ Games)
              </button>
            </div>
          ) : (
            filteredGames.map(game => {
              const onShelf = isGameOnBookcase(game.title);
              return (
                <div 
                  key={game.id || game.title}
                  style={{
                    background: 'rgba(30,41,59,0.5)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '10px',
                    padding: '0.85rem',
                    display: 'flex',
                    gap: '0.85rem',
                    alignItems: 'center',
                    transition: 'transform 0.2s ease, border-color 0.2s ease',
                    position: 'relative'
                  }}
                >
                  <img 
                    src={game.coverUrl} 
                    alt={game.title}
                    style={{ width: '54px', height: '76px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0, boxShadow: '0 4px 8px rgba(0,0,0,0.4)' }} 
                  />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4 style={{ margin: '0 0 4px 0', fontSize: '0.88rem', color: '#fff', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={game.title}>
                      {game.title}
                    </h4>

                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontSize: '0.7rem', padding: '2px 6px', background: game.platform.startsWith('PS') ? '#0072ce' : '#1b2838', color: '#fff', borderRadius: '4px', fontWeight: 600 }}>
                        {game.platform}
                      </span>
                      {game.playtime > 0 && (
                        <span style={{ fontSize: '0.72rem', color: '#cbd5e1', fontWeight: 700 }}>
                          {game.playtime}h
                        </span>
                      )}
                    </div>

                    {/* Quick Status Dropdown */}
                    <div style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Tag className="w-3 h-3 text-cyan-400" />
                      <select
                        value={game.status || 'Playing'}
                        onChange={(e) => handleStatusChange(game, e.target.value)}
                        style={{
                          background: '#0f172a',
                          color: game.status === 'Mastered' ? '#f59e0b' : (game.status === 'Completed' ? '#10b981' : '#00f0ff'),
                          border: '1px solid rgba(255,255,255,0.15)',
                          borderRadius: '4px',
                          padding: '1px 4px',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        <option value="Playing">🎮 Currently Playing</option>
                        <option value="Completed">✅ Completed</option>
                        <option value="Mastered">🏆 Mastered (100%)</option>
                        <option value="Backlog">📦 Backlog</option>
                        <option value="Wishlist">⭐ Wishlist</option>
                      </select>
                    </div>

                    {onShelf ? (
                      <span style={{ fontSize: '0.75rem', color: '#10b981', display: 'inline-flex', alignItems: 'center', gap: '3px', fontWeight: 600 }}>
                        <Check className="w-3.5 h-3.5" /> On Bookcase
                      </span>
                    ) : (
                      <button
                        onClick={() => handlePlaceOnShelf(game, selectedFloor)}
                        style={{
                          padding: '0.35rem 0.65rem',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          background: '#6366f1',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '3px'
                        }}
                      >
                        <Plus className="w-3.5 h-3.5" /> Add to Shelf #{selectedFloor + 1}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: '1rem 1.5rem', background: 'rgba(15,23,42,0.8)', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
            Showing {filteredGames.length} of {vaultCatalog.length} stored games catalog
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button 
              onClick={handleRestore}
              className="cyber-btn cyber-btn-secondary"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1 inline" />
              Restore Demo Library
            </button>
            <button 
              onClick={onClose}
              className="cyber-btn cyber-btn-primary"
            >
              Close Vault
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
