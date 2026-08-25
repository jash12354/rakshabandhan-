import React, { useState } from 'react';
import Scene1Intro from './components/Scene1Intro';
import Scene2Chapter1 from './components/Scene2Chapter1';
import Scene3Chapter2 from './components/Scene3Chapter2';
import Scene4Chapter3 from './components/Scene4Chapter3';
import Scene5Chapter4 from './components/Scene5Chapter4';
import Scene6Chapter5 from './components/Scene6Chapter5';
import Scene7Chapter6 from './components/Scene7Chapter6';
import Scene8FinalCelebration from './components/Scene8FinalCelebration';
import MusicController from './components/MusicController';
import ProgressNavigation from './components/ProgressNavigation';
import GoldParticlesCanvas from './components/GoldParticlesCanvas';

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0f0514] text-[#fdfbf7] selection:bg-gold selection:text-plum-950 overflow-x-hidden">
      <MusicController />
      <ProgressNavigation />
      <GoldParticlesCanvas density={30} />

      <Scene1Intro onBegin={() => setHasStarted(true)} />
      <Scene2Chapter1 />
      <Scene3Chapter2 />
      <Scene4Chapter3 />
      <Scene5Chapter4 />
      <Scene6Chapter5 />
      <Scene7Chapter6 />
      <Scene8FinalCelebration onRestart={() => setHasStarted(false)} />
    </div>
  );
}
