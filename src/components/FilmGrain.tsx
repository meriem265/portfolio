import React from 'react';

export const FilmGrain: React.FC = () => {
  return (
    <>
      {/* SVG Grain Overlay */}
      <div className="film-grain" aria-hidden="true" />
      
      {/* Cinematic Vignette Frame */}
      <div className="cinematic-vignette" aria-hidden="true" />

      {/* Atmospheric Ember Dust Glow in Background */}
      <div 
        className="fixed top-1/4 -left-48 w-96 h-96 rounded-full bg-ember-500/5 blur-[120px] pointer-events-none z-0" 
        aria-hidden="true" 
      />
      <div 
        className="fixed bottom-1/3 -right-48 w-[500px] h-[500px] rounded-full bg-burgundy-700/10 blur-[150px] pointer-events-none z-0" 
        aria-hidden="true" 
      />
    </>
  );
};
