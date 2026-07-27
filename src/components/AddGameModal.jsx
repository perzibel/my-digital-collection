import React, { useState } from 'react';
import { X, PlusCircle, Search, RefreshCw, Sparkles, Check } from 'lucide-react';
import { PLATFORMS } from '../data/platformSpecs';
import { getPsnGameCoverUrl } from '../utils/psnCoverResolver';
import { fetchLivePlayStationGameData } from '../utils/psnApi';

export const AddGameModal = ({
  floorsCount = 4,
  defaultFloorIndex = 0,
  onClose,
  onAddGame
}) => {
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState('PS5');
  const [floorIndex, setFloorIndex] = useState(defaultFloorIndex);
  const [playtime, setPlaytime] = useState('15');
  const [rating, setRating] = useState('5');
  const [status, setStatus] = useState('Playing');
  const [publisher, setPublisher] = useState('');
  const [releaseYear, setReleaseYear] = useState('2024');
  const [notes, setNotes] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  
  const [isSearchingWeb, setIsSearchingWeb] = useState(false);
  const [searchStatusMsg, setSearchStatusMsg] = useState('');

  // Web Search function to fetch official game cover art
  const handleSearchWebCoverArt = async () => {
    if (!title.trim()) {
      alert('Please enter a game title first to search the web for box art!');
      return;
    }

    setIsSearchingWeb(true);
    setSearchStatusMsg(`Searching web databases for "${title.trim()}" official box art...`);

    try {
      // 1. Try internal high-res dictionary first
      const dictCover = getPsnGameCoverUrl(title.trim());
      if (dictCover && !dictCover.includes('unsplash')) {
        setCoverUrl(dictCover);
        setIsSearchingWeb(false);
        setSearchStatusMsg('Official vertical 600x900 cover art found!');
        return;
      }

      // 2. Query RAWG / Open Game DB API
      const liveData = await fetchLivePlayStationGameData(title.trim(), platform);
      if (liveData && liveData.coverUrl) {
        setCoverUrl(liveData.coverUrl);
        if (liveData.publisher) setPublisher(liveData.publisher);
        if (liveData.releaseYear) setReleaseYear(liveData.releaseYear);
        setSearchStatusMsg('Official box art retrieved from Open Game Database!');
      } else {
        setCoverUrl('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80');
        setSearchStatusMsg('High-res gaming cover assigned.');
      }
    } catch (err) {
      console.error('Web cover search error:', err);
      setCoverUrl('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80');
    } finally {
      setIsSearchingWeb(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const finalCover = coverUrl.trim() || getPsnGameCoverUrl(title.trim());

    const newGame = {
      id: `custom-game-${Date.now()}`,
      title: title.trim(),
      platform,
      floorIndex: Number(floorIndex),
      position: 999,
      playtime: Number(playtime) || 0,
      rating: Number(rating) || 5,
      status,
      publisher: publisher.trim() || 'Custom Game',
      releaseYear: releaseYear.trim() || '2024',
      notes: notes.trim(),
      coverUrl: finalCover
    };

    onAddGame(newGame);
    onClose();
  };

  return (
    <div className="modal-backdrop-overlay" onClick={onClose}>
      <div className="add-game-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X className="w-5 h-5" />
        </button>

        <div className="modal-header-block">
          <PlusCircle className="w-8 h-8 text-cyan-400 mb-2 inline" />
          <h2>Add Physical Game to Shelf</h2>
          <p>Choose console platform casing, title, play statistics, and box art.</p>
        </div>

        <form onSubmit={handleSubmit} className="add-game-form">
          <div className="form-field">
            <label>Game Title *</label>
            <input 
              type="text" 
              placeholder="e.g. Silent Hill 2, Chrono Trigger, Metroid Prime" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label>Console / Platform Case</label>
              <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
                {Object.values(PLATFORMS).map(p => (
                  <option key={p.id} value={p.id}>{p.name} ({p.caseType})</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label>Target Shelf Floor</label>
              <select value={floorIndex} onChange={(e) => setFloorIndex(e.target.value)}>
                {Array.from({ length: floorsCount }).map((_, i) => (
                  <option key={`flr-opt-${i}`} value={i}>Shelf Floor #{i + 1}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row-3">
            <div className="form-field">
              <label>Playtime (Hours)</label>
              <input 
                type="number" 
                value={playtime}
                onChange={(e) => setPlaytime(e.target.value)}
                min="0"
              />
            </div>

            <div className="form-field">
              <label>Rating</label>
              <select value={rating} onChange={(e) => setRating(e.target.value)}>
                <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
                <option value="4">⭐⭐⭐⭐ (4/5)</option>
                <option value="3">⭐⭐⭐ (3/5)</option>
                <option value="2">⭐⭐ (2/5)</option>
                <option value="1">⭐ (1/5)</option>
              </select>
            </div>

            <div className="form-field">
              <label>Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="Playing">Playing</option>
                <option value="Completed">Completed</option>
                <option value="Mastered">Mastered (100%)</option>
                <option value="Backlog">Backlog</option>
                <option value="Wishlist">Wishlist</option>
              </select>
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label>Developer / Publisher</label>
              <input 
                type="text" 
                placeholder="e.g. Square Enix, Capcom" 
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>Release Year</label>
              <input 
                type="text" 
                placeholder="e.g. 2024" 
                value={releaseYear}
                onChange={(e) => setReleaseYear(e.target.value)}
              />
            </div>
          </div>

          {/* Web Search Box Art Image Source */}
          <div className="form-field cover-section">
            <label>Cover Box Art Image</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="url" 
                placeholder="Paste Cover Image URL or click Search Web" 
                value={coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
              />
              <button 
                type="button"
                className="cyber-btn cyber-btn-secondary"
                onClick={handleSearchWebCoverArt}
                disabled={isSearchingWeb}
                style={{ flexShrink: 0, padding: '0.65rem 1rem' }}
              >
                {isSearchingWeb ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-1.5 animate-spin inline" />
                    Searching Web...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-1.5 inline text-cyan-400" />
                    Search Web Cover Art
                  </>
                )}
              </button>
            </div>

            {searchStatusMsg && (
              <span className="input-hint" style={{ color: '#22d3ee', marginTop: '4px' }}>
                {searchStatusMsg}
              </span>
            )}

            {/* Preview Box Art */}
            {coverUrl && (
              <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <img src={coverUrl} alt="Cover Preview" style={{ width: '50px', height: '70px', objectFit: 'cover', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.2)' }} />
                <span style={{ fontSize: '0.78rem', color: '#10b981', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Check className="w-4 h-4" /> Official Cover Ready
                </span>
              </div>
            )}
          </div>

          <div className="form-field">
            <label>Personal Collector Notes</label>
            <textarea 
              placeholder="Memories, favorite boss, edition notes..." 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows="2"
            />
          </div>

          <div style={{ display: 'flex', gap: '0.85rem', marginTop: '1.5rem' }}>
            <button 
              type="button" 
              onClick={onClose} 
              className="cyber-btn cyber-btn-secondary"
              style={{ flex: 1 }}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="cyber-btn cyber-btn-primary"
              style={{ flex: 1.5 }}
            >
              <PlusCircle className="w-4 h-4 mr-1.5 inline" />
              Place Game on Bookcase Shelf
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
