import React from 'react';

export const GlassDoorsOverlay = ({ enabled }) => {
  if (!enabled) return null;

  return (
    <div className="glass-doors-overlay-container">
      {/* Left Glass Door */}
      <div className="glass-door door-left">
        <div className="glass-glare-reflection" />
        <div className="door-hinge top" />
        <div className="door-hinge bottom" />
        <div className="door-handle handle-left" />
      </div>

      {/* Right Glass Door */}
      <div className="glass-door door-right">
        <div className="glass-glare-reflection" />
        <div className="door-hinge top" />
        <div className="door-hinge bottom" />
        <div className="door-handle handle-right" />
      </div>

      <div className="glass-door-seal" />
    </div>
  );
};
