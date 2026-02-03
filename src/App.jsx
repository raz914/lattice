import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Grid, Environment, ContactShadows } from '@react-three/drei';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Tray from './components/Tray';
import CanvasControls from './components/CanvasControls';

function App() {
  const [dimensions, setDimensions] = useState({
    width: 1000,
    depth: 600,
    height: 100,
    rows: 2,
    cols: 3,
  });

  const [viewMode, setViewMode] = useState('3d');

  return (
    <div className="flex flex-col h-screen w-full bg-[#111111] overflow-hidden font-sans text-white">
      <TopBar />

      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar dimensions={dimensions} setDimensions={setDimensions} />

        <main className="flex-1 relative bg-[#0a0a0a]">
          <Canvas shadows>
            <Suspense fallback={null}>
              <PerspectiveCamera
                makeDefault
                position={viewMode === '3d' ? [15, 15, 15] : [0, 20, 0]}
                fov={45}
              />

              <OrbitControls
                enableDamping
                dampingFactor={0.05}
                minPolarAngle={viewMode === '3d' ? 0 : Math.PI / 2}
                maxPolarAngle={viewMode === '3d' ? Math.PI / 1.5 : Math.PI / 2}
                enableRotate={viewMode === '3d'}
              />

              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} castShadow />
              <spotLight position={[5, 10, 5]} angle={0.2} penumbra={1} intensity={2} castShadow />

              <group position={[0, dimensions.height / 200, 0]}>
                <Tray
                  width={dimensions.width}
                  depth={dimensions.depth}
                  height={dimensions.height}
                  rows={dimensions.rows}
                  cols={dimensions.cols}
                />
              </group>

              <Grid

                fadeDistance={50}
                fadeStrength={5}
                sectionSize={5}
                sectionThickness={1.5}
                sectionColor="#ffffff"
                cellSize={1}
                cellThickness={0.5}
                cellColor="#ffffff"
                position={[0, 0, 0]}
                infiniteGrid={true}
                opacity={0.05}
              />

              <ContactShadows
                position={[0, 0, 0]}
                opacity={0.4}
                scale={20}
                blur={2}
                far={4.5}
              />

              <Environment preset="city" />
            </Suspense>
          </Canvas>

          <CanvasControls viewMode={viewMode} setViewMode={setViewMode} />
        </main>
      </div>
    </div >
  );
}

export default App;
