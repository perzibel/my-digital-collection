import React from 'react';
import { X, BarChart2, Clock, Trophy, Gamepad2, Award, PieChart } from 'lucide-react';
import { PLATFORMS } from '../data/platformSpecs';

export const StatsModal = ({
  games,
  floorsCount,
  onClose
}) => {
  const totalGames = games.length;
  const totalHours = games.reduce((acc, g) => acc + (Number(g.playtime) || 0), 0);
  
  const statusCounts = {
    Mastered: 0,
    Completed: 0,
    Playing: 0,
    Backlog: 0,
    Wishlist: 0
  };

  const platformCounts = {};

  games.forEach(g => {
    if (statusCounts[g.status] !== undefined) statusCounts[g.status]++;
    platformCounts[g.platform] = (platformCounts[g.platform] || 0) + 1;
  });

  const completedTotal = (statusCounts.Mastered || 0) + (statusCounts.Completed || 0);
  const completionRate = totalGames > 0 ? Math.round((completedTotal / totalGames) * 100) : 0;

  return (
    <div className="modal-backdrop-overlay" onClick={onClose}>
      <div className="stats-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X className="w-5 h-5" />
        </button>

        <div className="modal-header-block">
          <BarChart2 className="w-8 h-8 text-indigo-400 mb-2" />
          <h2>Collection Vault Analytics</h2>
          <p>Comprehensive statistics across your physical gaming bookcase.</p>
        </div>

        {/* Top Key Performance Indicators */}
        <div className="kpi-grid-row">
          <div className="kpi-card">
            <Gamepad2 className="w-6 h-6 text-indigo-400 mb-1" />
            <span className="kpi-val">{totalGames}</span>
            <span className="kpi-lbl">Total Physical Cases</span>
          </div>

          <div className="kpi-card">
            <Clock className="w-6 h-6 text-cyan-400 mb-1" />
            <span className="kpi-val">{totalHours}h</span>
            <span className="kpi-lbl">Total Hours Logged</span>
          </div>

          <div className="kpi-card">
            <Trophy className="w-6 h-6 text-amber-400 mb-1" />
            <span className="kpi-val">{completionRate}%</span>
            <span className="kpi-lbl">Completion Rate</span>
          </div>

          <div className="kpi-card">
            <Award className="w-6 h-6 text-purple-400 mb-1" />
            <span className="kpi-val">{floorsCount}</span>
            <span className="kpi-lbl">Bookcase Floors</span>
          </div>
        </div>

        {/* Platform Distribution */}
        <div className="stats-section">
          <h3>Platform Breakdown</h3>
          <div className="platform-stats-bars">
            {Object.keys(PLATFORMS).map(platId => {
              const spec = PLATFORMS[platId];
              const count = platformCounts[platId] || 0;
              const pct = totalGames > 0 ? Math.round((count / totalGames) * 100) : 0;

              if (count === 0) return null;

              return (
                <div key={platId} className="plat-stat-row">
                  <div className="plat-info">
                    <span className="plat-badge" style={{ background: spec.accentColor, color: '#fff' }}>
                      {spec.short}
                    </span>
                    <span className="plat-name">{spec.name}</span>
                    <span className="plat-count">{count} {count === 1 ? 'game' : 'games'}</span>
                  </div>
                  <div className="stat-progress-track">
                    <div 
                      className="stat-progress-fill" 
                      style={{ 
                        width: `${pct}%`,
                        background: spec.accentColor 
                      }} 
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Status Distribution */}
        <div className="stats-section">
          <h3>Play Status Distribution</h3>
          <div className="status-stats-grid">
            <div className="status-card mastered">
              <span className="status-label">🏆 Mastered (100%)</span>
              <span className="status-val">{statusCounts.Mastered}</span>
            </div>
            <div className="status-card completed">
              <span className="status-label">✅ Completed</span>
              <span className="status-val">{statusCounts.Completed}</span>
            </div>
            <div className="status-card playing">
              <span className="status-label">🎮 Playing</span>
              <span className="status-val">{statusCounts.Playing}</span>
            </div>
            <div className="status-card backlog">
              <span className="status-label">📚 Backlog</span>
              <span className="status-val">{statusCounts.Backlog}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
