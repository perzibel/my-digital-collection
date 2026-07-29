import React, { useState } from 'react';
import { PLATFORMS } from '../data/platformSpecs';
import { generateProceduralCoverDataUrl } from '../utils/coverGenerator';
import confetti from 'canvas-confetti';
import { X, Clock, Star, Trophy, Building, Edit3, Trash2, RotateCw, CheckCircle2 } from 'lucide-react';

export const Game3DInspector = ({
  game,
  onClose,
  onUpdateGame,
  onDeleteGame
}) => {
  const [rotation, setRotation] = useState(0); // 0deg (Front), 90deg (Right Spine), 180deg (Back), 270deg (Left Spine)
  const [isEditing, setIsEditing] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Edit form state
  const [editTitle, setEditTitle] = useState(game.title);
  const [editPlaytime, setEditPlaytime] = useState(game.playtime);
  const [editRating, setEditRating] = useState(game.rating);
  const [editStatus, setEditStatus] = useState(game.status);
  const [editNotes, setEditNotes] = useState(game.notes || '');

  const spec = PLATFORMS[game.platform] || PLATFORMS.PS5;
  const coverSrc = (!imgError && game.coverUrl)
    ? game.coverUrl
    : generateProceduralCoverDataUrl(game.title, game.platform);

  const handleSaveEdit = (e) => {
    e.preventDefault();
    const updated = {
      ...game,
      title: editTitle,
      playtime: Number(editPlaytime),
      rating: Number(editRating),
      status: editStatus,
      notes: editNotes
    };

    if (editStatus === 'Completed' || editStatus === 'Mastered') {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    onUpdateGame(updated);
    setIsEditing(false);
  };

  const handleRotateLeft = () => setRotation((prev) => prev - 90);
  const handleRotateRight = () => setRotation((prev) => prev + 90);

  const normalizedRot = ((rotation % 360) + 360) % 360;
  const viewAngleName = normalizedRot === 0 ? 'Front Cover (0°)' : normalizedRot === 90 ? 'Right Spine (90°)' : normalizedRot === 180 ? 'Back Case (180°)' : 'Left Spine (270°)';

  return (
    <div className="modal-backdrop-overlay" onClick={onClose}>
      <div className="inspector-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X className="w-5 h-5" />
        </button>

        <div className="inspector-grid">
          {/* Left Column: Interactive 3D Case Spinner */}
          <div className="inspector-3d-stage">
            <div className="stage-controls" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <button className="cyber-btn cyber-btn-secondary" onClick={handleRotateLeft} title="Rotate Left 90°">
                <RotateCw className="w-4 h-4 transform -scale-x-100" />
              </button>
              <span className="stage-rot-label" style={{ fontSize: '0.82rem', fontWeight: 700, color: '#00f0ff' }}>
                {viewAngleName}
              </span>
              <button className="cyber-btn cyber-btn-secondary" onClick={handleRotateRight} title="Rotate Right 90°">
                <RotateCw className="w-4 h-4" />
              </button>
            </div>

            {/* 3D Rotatable Box Viewport */}
            <div className="box-3d-viewport">
              <div 
                className="box-3d-object"
                style={{
                  transform: `rotateY(${rotation}deg)`
                }}
              >
                {/* 1. Front Face (0deg) */}
                <div className="box-face face-front">
                  <div className="face-banner" style={{ background: spec.headerBg, color: spec.headerTextColor }}>
                    <span>{spec.headerLogo}</span>
                  </div>
                  <img src={coverSrc} alt={game.title} className="face-cover-img" onError={() => setImgError(true)} />
                  <div className="face-gloss" />
                </div>

                {/* 2. Right Spine Face (90deg) */}
                <div className="box-face face-spine" style={{ background: spec.spineBg, color: spec.spineTextColor }}>
                  <div className="spine-3d-header" style={{ background: spec.headerBg, color: spec.headerTextColor }}>{spec.headerLogo}</div>
                  <div className="spine-3d-title">{game.title}</div>
                  <div className="spine-3d-footer">{game.platform}</div>
                </div>

                {/* 3. Back Face (180deg) */}
                <div className="box-face face-back" style={{ background: spec.spineBg, border: `2px solid ${spec.accentColor}` }}>
                  <div className="back-header" style={{ background: spec.headerBg, color: spec.headerTextColor }}>
                    <span>{game.title}</span>
                  </div>
                  <div className="back-content">
                    <p className="back-synopsis">{game.notes || `Official release for ${spec.name}.`}</p>
                    <div className="back-specs">
                      <div><Trophy className="w-4 h-4 inline text-amber-400 mr-1" /> {game.status}</div>
                      <div><Clock className="w-4 h-4 inline text-cyan-400 mr-1" /> {game.playtime} Hours</div>
                    </div>
                  </div>
                  <div className="back-barcode">
                    <div className="barcode-lines" />
                    <span>UPC-0711719543</span>
                  </div>
                </div>

                {/* 4. Left Spine Face (270deg) */}
                <div className="box-face face-left-spine" style={{ background: spec.spineBg, color: spec.spineTextColor }}>
                  <div className="spine-3d-header" style={{ background: spec.headerBg, color: spec.headerTextColor }}>{spec.headerLogo}</div>
                  <div className="spine-3d-title">{game.title}</div>
                  <div className="spine-3d-footer">{game.platform}</div>
                </div>

                {/* 5. Top Cap */}
                <div className="box-face face-top" style={{ background: spec.plasticColor || 'rgba(0, 114, 206, 0.9)' }} />

                {/* 6. Bottom Base */}
                <div className="box-face face-bottom" style={{ background: spec.plasticColor || 'rgba(0, 114, 206, 0.9)' }} />

              </div>
            </div>

            <p className="stage-hint" style={{ textAlign: 'center', fontSize: '0.75rem', color: '#94a3b8', marginTop: '1rem' }}>
              Click rotate to inspect all 4 physical case sides (0°, 90°, 180°, 270°)
            </p>
          </div>

          {/* Right Column: Game Details & Edit Form */}
          <div className="inspector-info-panel">
            {!isEditing ? (
              <>
                <div className="info-header">
                  <span className="info-platform-badge" style={{ background: spec.badgeBg, color: '#fff' }}>
                    {spec.name}
                  </span>
                  <h2 className="info-title" style={{ fontSize: '1.35rem', margin: '8px 0 4px 0', color: '#fff' }}>{game.title}</h2>
                  <div className="info-publisher" style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                    <Building className="w-4 h-4 inline mr-1 text-gray-400" />
                    {game.publisher || 'Studio Developer'} ({game.releaseYear || '2023'})
                  </div>
                </div>

                <div className="info-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', margin: '1.25rem 0' }}>
                  <div className="stat-card" style={{ background: 'rgba(255,255,255,0.05)', padding: '0.65rem 0.4rem', borderRadius: '8px', textAlign: 'center' }}>
                    <Clock className="w-5 h-5 text-cyan-400 mb-1 mx-auto" />
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px' }}>
                      <input 
                        type="number"
                        value={editPlaytime}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setEditPlaytime(val);
                          onUpdateGame({ ...game, playtime: val });
                        }}
                        style={{ width: '55px', background: '#0f172a', border: '1px solid #00f0ff', color: '#fff', fontSize: '0.9rem', fontWeight: 800, textAlign: 'center', borderRadius: '4px', padding: '1px 2px' }}
                        title="Click to edit real hours logged"
                      />
                      <span style={{ fontSize: '0.8rem', color: '#00f0ff', fontWeight: 700 }}>h</span>
                    </div>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '2px' }}>Play Time</div>
                  </div>

                  <div className="stat-card" style={{ background: 'rgba(255,255,255,0.05)', padding: '0.75rem', borderRadius: '8px', textAlign: 'center' }}>
                    <Star className="w-5 h-5 text-yellow-400 mb-1 fill-yellow-400 mx-auto" />
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#fff' }}>{game.rating} / 5</div>
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Rating</div>
                  </div>

                  <div className="stat-card" style={{ background: 'rgba(255,255,255,0.05)', padding: '0.75rem', borderRadius: '8px', textAlign: 'center' }}>
                    <Trophy className="w-5 h-5 text-amber-400 mb-1 mx-auto" />
                    <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#fff' }}>{game.status}</div>
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Status</div>
                  </div>
                </div>

                {game.notes && (
                  <div className="info-notes-block" style={{ background: 'rgba(0,0,0,0.3)', padding: '0.85rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)', margin: '1rem 0' }}>
                    <h4 style={{ margin: '0 0 4px 0', fontSize: '0.82rem', color: '#94a3b8' }}>Collector Notes:</h4>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: '#fff' }}>{game.notes}</p>
                  </div>
                )}

                <div className="info-actions-bar" style={{ display: 'flex', gap: '0.85rem', marginTop: '1.5rem' }}>
                  <button className="cyber-btn cyber-btn-primary" onClick={() => setIsEditing(true)} style={{ flex: 1.5 }}>
                    <Edit3 className="w-4 h-4 mr-1.5 inline" />
                    Edit Details
                  </button>

                  <button className="cyber-btn cyber-btn-danger" onClick={() => onDeleteGame(game.id)}>
                    <Trash2 className="w-4 h-4 mr-1.5 inline" />
                    Remove
                  </button>
                </div>
              </>
            ) : (
              <form onSubmit={handleSaveEdit} className="inspector-edit-form">
                <h3 style={{ margin: '0 0 1rem 0', color: '#fff', fontSize: '1.1rem' }}>Edit Game Details</h3>

                <div className="form-field">
                  <label>Title</label>
                  <input 
                    type="text" 
                    value={editTitle} 
                    onChange={(e) => setEditTitle(e.target.value)} 
                    required 
                  />
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label>Playtime (Hours)</label>
                    <input 
                      type="number" 
                      value={editPlaytime} 
                      onChange={(e) => setEditPlaytime(e.target.value)} 
                      min="0" 
                    />
                  </div>

                  <div className="form-field">
                    <label>Rating (1 - 5 Stars)</label>
                    <select value={editRating} onChange={(e) => setEditRating(e.target.value)}>
                      <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
                      <option value="4">⭐⭐⭐⭐ (4/5)</option>
                      <option value="3">⭐⭐⭐ (3/5)</option>
                      <option value="2">⭐⭐ (2/5)</option>
                      <option value="1">⭐ (1/5)</option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label>Status</label>
                  <select value={editStatus} onChange={(e) => setEditStatus(e.target.value)}>
                    <option value="Playing">Currently Playing</option>
                    <option value="Completed">Completed</option>
                    <option value="Mastered">Mastered (100% / Platinum)</option>
                    <option value="Backlog">In Backlog</option>
                    <option value="Wishlist">Wishlist</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Collector Notes</label>
                  <textarea 
                    value={editNotes} 
                    onChange={(e) => setEditNotes(e.target.value)} 
                    rows="3"
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', marginTop: '1.25rem' }}>
                  <button type="submit" className="cyber-btn cyber-btn-primary" style={{ flex: 1.5 }}>
                    <CheckCircle2 className="w-4 h-4 mr-1.5 inline" />
                    Save Changes
                  </button>
                  <button type="button" className="cyber-btn cyber-btn-secondary" onClick={() => setIsEditing(false)} style={{ flex: 1 }}>
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
