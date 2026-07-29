import React, { useState } from 'react';
import { Trophy, Star, Clock, RefreshCw, ArrowLeftRight } from 'lucide-react';
import { generateProceduralCoverDataUrl } from '../utils/coverGenerator';

export const PhysicalGameCase = ({
  game,
  viewMode = 'spine', // 'spine' | 'front' | 'back'
  onSelectGame,
  onCycleFacing, // Function to cycle per-game facing mode
  onMoveGameToFloor,
  totalFloorsCount = 4,
  onDragStart
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [showMoveMenu, setShowMoveMenu] = useState(false);

  // Platform Case Styling Tokens
  const getPlatformStyle = (platform) => {
    const p = (platform || 'PS5').toUpperCase();
    if (p.includes('PS5')) {
      return {
        headerBg: 'linear-gradient(135deg, #0072ce 0%, #00439c 100%)',
        headerText: '#ffffff',
        accentColor: '#0072ce',
        spineBorder: '#0072ce',
        spineBg: '#0f172a',
        logoText: 'PS5',
        bannerGrad: 'linear-gradient(to right, #0072ce, #003087)'
      };
    }
    if (p.includes('PS4')) {
      return {
        headerBg: 'linear-gradient(135deg, #003791 0%, #001c54 100%)',
        headerText: '#ffffff',
        accentColor: '#003791',
        spineBorder: '#0072ce',
        spineBg: '#0b1329',
        logoText: 'PS4',
        bannerGrad: 'linear-gradient(to right, #003791, #001640)'
      };
    }
    if (p.includes('PS3') || p.includes('PS2') || p.includes('PS1')) {
      return {
        headerBg: 'linear-gradient(135deg, #111827 0%, #374151 100%)',
        headerText: '#f3f4f6',
        accentColor: '#ef4444',
        spineBorder: '#dc2626',
        spineBg: '#111827',
        logoText: p,
        bannerGrad: 'linear-gradient(to right, #1f2937, #111827)'
      };
    }
    if (p.includes('STEAM') || p.includes('PC')) {
      return {
        headerBg: 'linear-gradient(135deg, #1b2838 0%, #2a475e 100%)',
        headerText: '#66c0f4',
        accentColor: '#66c0f4',
        spineBorder: '#66c0f4',
        spineBg: '#101822',
        logoText: 'STEAM',
        bannerGrad: 'linear-gradient(to right, #1b2838, #2a475e)'
      };
    }
    if (p.includes('SWITCH') || p.includes('NINTENDO')) {
      return {
        headerBg: 'linear-gradient(135deg, #e60012 0%, #99000b 100%)',
        headerText: '#ffffff',
        accentColor: '#e60012',
        spineBorder: '#ffffff',
        spineBg: '#800008',
        logoText: 'SWITCH',
        bannerGrad: 'linear-gradient(to right, #e60012, #99000b)'
      };
    }
    // Xbox
    return {
      headerBg: 'linear-gradient(135deg, #107c41 0%, #054b25 100%)',
      headerText: '#ffffff',
      accentColor: '#107c41',
      spineBorder: '#107c41',
      spineBg: '#092d16',
      logoText: 'XBOX',
      bannerGrad: 'linear-gradient(to right, #107c41, #083c1e)'
    };
  };

  const styleToken = getPlatformStyle(game.platform);
  const currentFacing = game.caseFacing || viewMode;

  const handleCaseClick = (e) => {
    e.stopPropagation();
    onSelectGame(game);
  };

  const handleFacingToggle = (e) => {
    e.stopPropagation();
    if (onCycleFacing) {
      onCycleFacing(game.id);
    }
  };

  const handleDragStartInternal = (e) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', JSON.stringify({ gameId: game.id, fromFloor: game.floorIndex }));
    if (onDragStart) onDragStart(e, game);
  };

  const handleMoveToFloorClick = (e, targetFloorIdx) => {
    e.stopPropagation();
    if (onMoveGameToFloor) {
      onMoveGameToFloor(game.id, targetFloorIdx);
    }
    setShowMoveMenu(false);
  };

  const displayCoverUrl = imgError || !game.coverUrl
    ? generateProceduralCoverDataUrl(game.title, game.platform)
    : game.coverUrl;

  const availableMoveFloors = Array.from({ length: totalFloorsCount }, (_, i) => i);

  return (
    <div 
      className={`physical-game-case-container view-mode-${currentFacing}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setShowMoveMenu(false); }}
      onClick={handleCaseClick}
      draggable={true}
      onDragStart={handleDragStartInternal}
      style={{ cursor: 'grab', position: 'relative', userSelect: 'none' }}
    >

      {/* 1. ROTATE FACING BADGE (Always available on hover in BOTH Uniform and Dynamic views!) */}
      {isHovered && (
        <div style={{ position: 'absolute', top: '-12px', right: '-6px', zIndex: 60, display: 'flex', gap: '4px' }}>
          <button
            onClick={handleFacingToggle}
            title="Rotate facing (Spine ↔ Front ↔ Back)"
            className="cyber-rotate-badge"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          </button>

          {/* Quick Move Floor Button for Mobile & Desktop Drag-and-Drop alternative */}
          <button
            onClick={(e) => { e.stopPropagation(); setShowMoveMenu(prev => !prev); }}
            title="Move game to another shelf floor"
            className="cyber-rotate-badge"
            style={{ borderColor: '#8b5cf6', color: '#a78bfa' }}
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Quick Move Floor Popover Menu */}
      {showMoveMenu && (
        <div 
          className="quick-move-popover"
          style={{
            position: 'absolute',
            top: '20px',
            right: '-10px',
            zIndex: 100,
            background: '#0f172a',
            border: '1px solid #8b5cf6',
            borderRadius: '8px',
            padding: '6px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.8)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            minWidth: '110px'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div style={{ fontSize: '0.68rem', color: '#a78bfa', fontWeight: 700, padding: '2px 4px', textAlign: 'center' }}>
            Move to Shelf:
          </div>
          {availableMoveFloors.map(floorIdx => (
            <button
              key={floorIdx}
              onClick={(e) => handleMoveToFloorClick(e, floorIdx)}
              style={{
                background: game.floorIndex === floorIdx ? 'rgba(139, 92, 246, 0.4)' : 'rgba(255,255,255,0.05)',
                border: 'none',
                color: '#fff',
                fontSize: '0.74rem',
                padding: '4px 8px',
                borderRadius: '4px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              Shelf #{floorIdx + 1} {game.floorIndex === floorIdx ? '(Current)' : ''}
            </button>
          ))}
        </div>
      )}

      {/* 1. SPINE VIEW MODE (Slender 18px 3D Physical Spine) */}
      {currentFacing === 'spine' && (
        <div className="game-case-spine-wrapper">
          <div className="spine-top-cap" style={{ background: styleToken.headerBg }}>
            <span className="spine-platform-logo" style={{ color: styleToken.headerText }}>
              {styleToken.logoText}
            </span>
          </div>

          <div className="spine-body" style={{ background: styleToken.spineBg, borderLeft: `1px solid ${styleToken.accentColor}` }}>
            <div className="spine-title-container">
              <span className="spine-title-text">{game.title}</span>
            </div>

            {game.publisher && (
              <div className="spine-publisher-text">
                {game.publisher}
              </div>
            )}
          </div>

          <div className="spine-bottom-cap" style={{ background: styleToken.headerBg }}>
            {game.rating >= 4 ? (
              <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
            ) : (
              <Clock className="w-2.5 h-2.5 text-slate-300" />
            )}
          </div>
        </div>
      )}

      {/* 2. FRONT COVER VIEW MODE */}
      {currentFacing === 'front' && (
        <div className="game-case-front-wrapper">
          <div className="front-header-banner" style={{ background: styleToken.bannerGrad, color: styleToken.headerText }}>
            <span className="platform-banner-logo">{styleToken.logoText}</span>
            {game.playtime > 0 && (
              <span className="playtime-badge-banner">
                <Clock className="w-3 h-3 inline mr-1" />
                {game.playtime}h
              </span>
            )}
          </div>

          <div className="front-cover-art-box">
            <img 
              src={displayCoverUrl} 
              alt={game.title}
              className="front-cover-img"
              loading="lazy"
              onError={() => setImgError(true)}
            />

            <div className="front-case-glare" />

            {game.status === 'Mastered' && (
              <div className="mastered-trophy-seal" title="100% Mastered Platinum Trophy!">
                <Trophy className="w-4 h-4 text-amber-300 fill-amber-400" />
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. BACK COVER VIEW MODE */}
      {currentFacing === 'back' && (
        <div className="game-case-back-wrapper" style={{ background: styleToken.spineBg, border: `2px solid ${styleToken.accentColor}` }}>
          <div className="back-header-banner" style={{ background: styleToken.bannerGrad, color: styleToken.headerText }}>
            <span className="platform-banner-logo">{styleToken.logoText} Official Case</span>
          </div>

          <div className="back-cover-body" style={{ padding: '0.65rem', color: '#fff', fontSize: '0.75rem', height: 'calc(100% - 32px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h4 style={{ margin: '0 0 4px 0', fontSize: '0.85rem', fontWeight: 700, color: styleToken.accentColor }}>{game.title}</h4>
              <p style={{ margin: '0 0 8px 0', fontSize: '0.72rem', color: '#94a3b8', lineHeight: '1.3' }}>
                {game.notes || 'Official physical copy in collector bookcase archive.'}
              </p>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.4)', padding: '6px', borderRadius: '6px', fontSize: '0.7rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                <span style={{ color: '#94a3b8' }}>Real Logged Time:</span>
                <span style={{ fontWeight: 700, color: '#fff' }}>{game.playtime || 0} Hours</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94a3b8' }}>Status:</span>
                <span style={{ fontWeight: 700, color: game.status === 'Mastered' ? '#f59e0b' : '#10b981' }}>{game.status}</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
