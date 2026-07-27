import React, { useState } from 'react';
import { X, ShieldCheck, RefreshCw, Sparkles, Gamepad2, AlertCircle, FileText, Search, PlusCircle, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { fetchSteamOwnedGames } from '../utils/steamApi';
import { fetchOfficialPsnLibrary } from '../utils/officialPsnApi';
import { importPlayStationGamesList, fetchLivePlayStationGameData } from '../utils/psnApi';

export const PlatformConnectModal = ({
  onClose,
  onImportGames
}) => {
  const [activeTab, setActiveTab] = useState('psn');
  const [psnMode, setPsnMode] = useState('npsso'); // 'npsso' | 'quickPaste' | 'search'

  // Clean form inputs with no hardcoded credentials
  const [steamInput, setSteamInput] = useState('');
  const [steamApiKey, setSteamApiKey] = useState('');
  const [npssoToken, setNpssoToken] = useState('');
  const [psnId, setPsnId] = useState('');
  const [pastedGamesText, setPastedGamesText] = useState('Bloodborne, God of War Ragnarök, Spider-Man 2, The Last of Us Part II, Silent Hill 2, FC 25');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState(null);

  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [syncStatusMsg, setSyncStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Handle Real Live Steam Fetch
  const handleLiveSteamSync = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!steamInput.trim()) {
      setErrorMsg('Please enter your Steam ID64.');
      return;
    }

    if (!steamApiKey.trim()) {
      setErrorMsg('Please enter your Steam Web API Key.');
      return;
    }

    setIsSyncing(true);
    setSyncProgress(25);
    setSyncStatusMsg(`Connecting to Steam API for ID ${steamInput.trim()}...`);

    try {
      setSyncProgress(65);
      setSyncStatusMsg('Fetching live owned games catalog, AppIDs, and playtimes...');

      const liveGames = await fetchSteamOwnedGames({
        steamId: steamInput.trim(),
        apiKey: steamApiKey.trim()
      });

      setSyncProgress(100);
      onImportGames(liveGames);
      setIsSyncing(false);

      confetti({ particleCount: 120, spread: 90, origin: { y: 0.5 } });
      onClose();
    } catch (err) {
      setIsSyncing(false);
      setErrorMsg(err.message || 'Error connecting to Steam Web API.');
    }
  };

  // Handle Official Sony PlayStation NPSSO Token Sync
  const handleOfficialPsnSync = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!npssoToken.trim()) {
      setErrorMsg('Please enter your 64-character Sony PlayStation NPSSO Token.');
      return;
    }

    setIsSyncing(true);
    setSyncProgress(25);
    setSyncStatusMsg('Exchanging NPSSO token with official Sony PlayStation servers...');

    try {
      setSyncProgress(60);
      setSyncStatusMsg('Fetching official PlayStation game history, exact play durations, and store artwork...');

      const liveGames = await fetchOfficialPsnLibrary(npssoToken.trim());

      setSyncProgress(100);
      onImportGames(liveGames);
      setIsSyncing(false);

      confetti({ particleCount: 120, spread: 90, origin: { y: 0.5 } });
      onClose();
    } catch (err) {
      setIsSyncing(false);
      setErrorMsg(err.message || 'Failed to authenticate with PlayStation Network.');
    }
  };

  // Handle PlayStation Quick Paste Import
  const handlePsnQuickPasteSync = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!pastedGamesText.trim()) {
      setErrorMsg('Please enter or paste at least one PlayStation game title.');
      return;
    }

    const titles = pastedGamesText
      .split(/[\n,]+/)
      .map(t => t.trim())
      .filter(t => t.length > 0);

    setIsSyncing(true);
    setSyncProgress(30);
    setSyncStatusMsg(`Resolving live official box art for ${titles.length} games...`);

    try {
      const liveGames = await importPlayStationGamesList(titles, 'PS5');

      setSyncProgress(100);
      onImportGames(liveGames);
      setIsSyncing(false);

      confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
      onClose();
    } catch (err) {
      setIsSyncing(false);
      setErrorMsg(err.message || 'Failed to import games.');
    }
  };

  // Handle PlayStation Game Live Search
  const handlePsnSearch = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!searchQuery.trim()) return;

    setIsSyncing(true);
    setSyncStatusMsg('Searching Open Game Database for official box art...');

    try {
      const data = await fetchLivePlayStationGameData(searchQuery.trim(), 'PS5');
      setSearchResult(data);
      setIsSyncing(false);
    } catch (err) {
      setIsSyncing(false);
      setErrorMsg('Search failed.');
    }
  };

  const handleAddSearchResult = () => {
    if (!searchResult) return;
    const newGame = {
      id: `psn-search-${Date.now()}`,
      title: searchResult.title,
      platform: searchResult.platform || 'PS5',
      playtime: 25,
      rating: searchResult.rating || 5,
      status: 'Playing',
      publisher: searchResult.publisher || 'PlayStation Store',
      releaseYear: searchResult.releaseYear || '2024',
      notes: 'Added from PlayStation Live Search.',
      coverUrl: searchResult.coverUrl
    };
    onImportGames([newGame]);
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.5 } });
    onClose();
  };

  return (
    <div className="modal-backdrop-overlay" onClick={onClose}>
      <div className="connect-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X className="w-5 h-5" />
        </button>

        <div className="modal-header-block">
          <ShieldCheck className="w-8 h-8 text-cyan-400 mb-2 inline" />
          <h2>Connect Real Gaming Accounts</h2>
          <p>Pull live game libraries, actual logged playtimes, and official box art into physical 3D cases.</p>
        </div>

        {/* Tab Selector */}
        <div style={{ display: 'flex', gap: '0.85rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '0.5rem' }}>
          <button 
            className={`cyber-btn ${activeTab === 'psn' ? 'cyber-btn-primary' : 'cyber-btn-secondary'}`}
            onClick={() => { setActiveTab('psn'); setErrorMsg(''); }}
            style={{ flex: 1 }}
          >
            PlayStation Connection
          </button>

          <button 
            className={`cyber-btn ${activeTab === 'steam' ? 'cyber-btn-primary' : 'cyber-btn-secondary'}`}
            onClick={() => { setActiveTab('steam'); setErrorMsg(''); }}
            style={{ flex: 1 }}
          >
            Steam Connection
          </button>
        </div>

        {errorMsg && (
          <div className="modal-error-banner" style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#f87171', padding: '0.85rem 1rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.85rem', lineHeight: '1.4' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <strong>Connection Diagnostic:</strong>
                <p style={{ margin: '4px 0 0 0' }}>{errorMsg}</p>
              </div>
            </div>
          </div>
        )}

        {/* Sync Progress Bar if Syncing */}
        {isSyncing ? (
          <div className="sync-progress-box" style={{ padding: '2rem', textAlign: 'center' }}>
            <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin mb-3 mx-auto" />
            <div className="progress-bar-bg" style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '10px', height: '8px', overflow: 'hidden', margin: '1rem 0' }}>
              <div className="progress-bar-fill" style={{ width: `${syncProgress}%`, background: '#00f0ff', height: '100%', transition: 'width 0.3s ease' }} />
            </div>
            <div className="progress-text" style={{ color: '#cbd5e1', fontSize: '0.88rem' }}>{syncStatusMsg}</div>
          </div>
        ) : (
          <div className="tab-body-content">
            {activeTab === 'psn' && (
              <div>
                {/* PlayStation Import Sub-Mode Selector */}
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', background: 'rgba(0,0,0,0.4)', padding: '4px', borderRadius: '8px' }}>
                  <button
                    type="button"
                    style={{ flex: 1, padding: '0.45rem', fontSize: '0.78rem', fontWeight: 700, border: 'none', borderRadius: '6px', cursor: 'pointer', background: psnMode === 'npsso' ? '#0072ce' : 'transparent', color: psnMode === 'npsso' ? '#fff' : '#94a3b8' }}
                    onClick={() => { setPsnMode('npsso'); setErrorMsg(''); }}
                  >
                    Official Sony API (NPSSO)
                  </button>

                  <button
                    type="button"
                    style={{ flex: 1, padding: '0.45rem', fontSize: '0.78rem', fontWeight: 700, border: 'none', borderRadius: '6px', cursor: 'pointer', background: psnMode === 'quickPaste' ? '#0072ce' : 'transparent', color: psnMode === 'quickPaste' ? '#fff' : '#94a3b8' }}
                    onClick={() => { setPsnMode('quickPaste'); setErrorMsg(''); }}
                  >
                    Quick Paste Games List
                  </button>

                  <button
                    type="button"
                    style={{ flex: 1, padding: '0.45rem', fontSize: '0.78rem', fontWeight: 700, border: 'none', borderRadius: '6px', cursor: 'pointer', background: psnMode === 'search' ? '#0072ce' : 'transparent', color: psnMode === 'search' ? '#fff' : '#94a3b8' }}
                    onClick={() => { setPsnMode('search'); setErrorMsg(''); }}
                  >
                    Search PlayStation Store
                  </button>
                </div>

                {psnMode === 'npsso' && (
                  <form onSubmit={handleOfficialPsnSync}>
                    <div className="form-field">
                      <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>Sony PlayStation NPSSO Token (64-character code) *</span>
                        <a 
                          href="https://ca.account.sony.com/api/v1/ssocookie" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          style={{ color: '#00f0ff', textDecoration: 'underline', fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '2px' }}
                        >
                          Get NPSSO Token <ExternalLink className="w-3 h-3" />
                        </a>
                      </label>
                      <input 
                        type="password" 
                        placeholder="Paste your 64-character NPSSO token string..." 
                        value={npssoToken}
                        onChange={(e) => setNpssoToken(e.target.value)}
                        required
                      />
                      <span className="input-hint">
                        1. Log into your PlayStation account in browser, 2. Open <code>ca.account.sony.com/api/v1/ssocookie</code>, 3. Copy your 64-character <code>npsso</code> string.
                      </span>
                    </div>

                    <button type="submit" className="cyber-btn cyber-btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                      <Sparkles className="w-4 h-4 mr-2 inline" />
                      Pull Official Sony PlayStation Playtimes & History
                    </button>
                  </form>
                )}

                {psnMode === 'quickPaste' && (
                  <form onSubmit={handlePsnQuickPasteSync}>
                    <div className="form-field">
                      <label>Enter or Paste Your PlayStation Games *</label>
                      <textarea 
                        rows="4"
                        placeholder="e.g. Bloodborne, God of War Ragnarök, Spider-Man 2, The Last of Us Part II, Silent Hill 2, FC 25" 
                        value={pastedGamesText}
                        onChange={(e) => setPastedGamesText(e.target.value)}
                        required
                      />
                      <span className="input-hint">Resolves official high-res cover artwork and assigns physical console casing automatically!</span>
                    </div>

                    <button type="submit" className="cyber-btn cyber-btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                      <FileText className="w-4 h-4 mr-2 inline" />
                      Import PlayStation Games & Resolve Box Art
                    </button>
                  </form>
                )}

                {psnMode === 'search' && (
                  <div>
                    <form onSubmit={handlePsnSearch} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                      <input 
                        type="text" 
                        placeholder="Search PlayStation game (e.g. Bloodborne, Elden Ring, FIFA)..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ flex: 1 }}
                      />
                      <button type="submit" className="cyber-btn cyber-btn-primary">
                        <Search className="w-4 h-4 inline" />
                      </button>
                    </form>

                    {searchResult && (
                      <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img src={searchResult.coverUrl} alt={searchResult.title} style={{ width: '65px', height: '90px', objectFit: 'cover', borderRadius: '6px' }} />
                        <div style={{ flex: 1 }}>
                          <h4 style={{ margin: 0, fontSize: '1rem', color: '#fff' }}>{searchResult.title}</h4>
                          <p style={{ margin: '4px 0 0 0', fontSize: '0.78rem', color: '#94a3b8' }}>Platform: {searchResult.platform} • Release: {searchResult.releaseYear}</p>
                        </div>
                        <button type="button" onClick={handleAddSearchResult} className="cyber-btn cyber-btn-primary">
                          <PlusCircle className="w-4 h-4 mr-1 inline" />
                          Add to Bookcase
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'steam' && (
              <form onSubmit={handleLiveSteamSync} className="steam-tab-form">
                <div className="form-field">
                  <label>Steam ID64 *</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 76561198000000000 (Your 17-digit numeric Steam ID)" 
                    value={steamInput}
                    onChange={(e) => setSteamInput(e.target.value)}
                    required
                  />
                  <span className="input-hint">Your 17-digit numeric Steam ID.</span>
                </div>

                <div className="form-field">
                  <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Steam Web API Key *</span>
                    <a 
                      href="https://steamcommunity.com/dev/apikey" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ color: '#00f0ff', textDecoration: 'underline', fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '2px' }}
                    >
                      Get Steam API Key <ExternalLink className="w-3 h-3" />
                    </a>
                  </label>
                  <input 
                    type="password" 
                    placeholder="Paste your Steam Web API Key here..." 
                    value={steamApiKey}
                    onChange={(e) => setSteamApiKey(e.target.value)}
                    required
                  />
                </div>

                <div style={{ marginTop: '1.25rem' }}>
                  <button type="submit" className="cyber-btn cyber-btn-primary" style={{ width: '100%' }}>
                    <Sparkles className="w-4 h-4 mr-2 inline" />
                    Pull Live Steam Library
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        <div className="modal-footer-note" style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.78rem', color: '#94a3b8' }}>
          <Gamepad2 className="w-4 h-4 text-gray-400 inline mr-1" />
          <span>Every game is built with multi-tier box art resolution to guarantee 100% of physical cases render with covers.</span>
        </div>
      </div>
    </div>
  );
};
