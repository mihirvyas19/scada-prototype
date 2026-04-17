import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, Grid, Html, Environment } from '@react-three/drei'
import { useEffect, useRef } from 'react'
import type { SelectedItem } from '../App'
import * as THREE from 'three'


function ChillerMesh({
  onClick,
  isSelected,
}: {
  onClick: () => void
  isSelected: boolean
}) {
  return (
    <group
      position={[-2.5, 0.5, 0]}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
    >
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.8, 1, 1.4]} />
        <meshStandardMaterial
          color={isSelected ? '#2dd4a0' : '#1d9e7a'}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>

      <mesh position={[0, 0.51, 0]}>
        <boxGeometry args={[2.78, 0.02, 1.38]} />
        <meshStandardMaterial color="#3de0b0" metalness={0.1} roughness={0.6} />
      </mesh>


      <mesh position={[-1, 0.35, 0]} castShadow>
        <boxGeometry args={[0.6, 0.7, 0.8]} />
        <meshStandardMaterial
          color={isSelected ? '#1d9e7a' : '#0f6e55'}
          metalness={0.4}
          roughness={0.5}
        />
      </mesh>

      {isSelected && (
        <mesh>
          <boxGeometry args={[2.9, 1.1, 1.5]} />
          <meshBasicMaterial color="#2dd4a0" wireframe transparent opacity={0.5} />
        </mesh>
      )}


      {[
        [-1.4, 0, 0.3],
        [1.4, 0, 0.3],
        [-1.4, 0, -0.3],
        [1.4, 0, -0.3],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
      ))}


      <Html
        position={[0, -0.8, 0]}
        center
        style={{ pointerEvents: 'none' }}
      >
        <div
          style={{
            fontSize: 11,
            color: '#e2e8f0',
            whiteSpace: 'nowrap',
            background: 'rgba(5,15,30,0.85)',
            padding: '2px 10px',
            borderRadius: 4,
            fontFamily: 'monospace',
            border: isSelected
              ? '1px solid #2dd4a0'
              : '1px solid rgba(255,255,255,0.12)',
          }}
        >
          Chiller 1
        </div>
      </Html>
    </group>
  )
}


function PumpMesh({
  onClick,
  isSelected,
}: {
  onClick: () => void
  isSelected: boolean
}) {
  return (
    <group
      position={[2.5, 0.7, 0]}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
    >
 
      <mesh position={[0, 0.2, -0.5]} castShadow>
        <boxGeometry args={[0.7, 1.0, 0.7]} />
        <meshStandardMaterial
          color={isSelected ? '#60a5fa' : '#3b82f6'}
          metalness={0.35}
          roughness={0.45}
        />
      </mesh>


      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.65, 0.65, 0.55, 32]} />
        <meshStandardMaterial
          color={isSelected ? '#7ec8f8' : '#378add'}
          metalness={0.35}
          roughness={0.4}
        />
      </mesh>


      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.64, 0.64, 0.02, 32]} />
        <meshBasicMaterial color="#93c5fd" />
      </mesh>

      <mesh position={[-0.75, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 0.4, 16]} />
        <meshStandardMaterial color={isSelected ? '#60a5fa' : '#185fa5'} metalness={0.5} />
      </mesh>
      <mesh position={[0.75, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 0.4, 16]} />
        <meshStandardMaterial color={isSelected ? '#60a5fa' : '#185fa5'} metalness={0.5} />
      </mesh>


      {isSelected && (
        <mesh>
          <cylinderGeometry args={[0.75, 0.75, 0.65, 32]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.5} />
        </mesh>
      )}

      {[
        [-1.0, 0, 0],
        [1.0, 0, 0],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
      ))}
      <Html
        position={[0, -1.0, 0]}
        center
        style={{ pointerEvents: 'none' }}
      >
        <div
          style={{
            fontSize: 11,
            color: '#e2e8f0',
            whiteSpace: 'nowrap',
            background: 'rgba(5,15,30,0.85)',
            padding: '2px 10px',
            borderRadius: 4,
            fontFamily: 'monospace',
            border: isSelected
              ? '1px solid #38bdf8'
              : '1px solid rgba(255,255,255,0.12)',
          }}
        >
          Pump 1
        </div>
      </Html>
    </group>
  )
}

function PipeMesh() {
  const points = [
    new THREE.Vector3(-1.1, 0, 0.3),
    new THREE.Vector3(0, 0, 0.3),
    new THREE.Vector3(1.5, 0, 0.3),
  ]
  const curve = new THREE.CatmullRomCurve3(points)
  const tubeGeometry = new THREE.TubeGeometry(curve, 20, 0.07, 8, false)

  return (
    <mesh geometry={tubeGeometry}>
      <meshStandardMaterial color="#1e40af" metalness={0.4} roughness={0.5} />
    </mesh>
  )
}

function ExcalidrawControls() {
  const { gl } = useThree()
  const controlsRef = useRef<any>(null)

  useEffect(() => {
    const canvas = gl.domElement
    let isSpaceDown = false

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        isSpaceDown = true
        canvas.style.cursor = 'grab'
      }
    }

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        isSpaceDown = false
        canvas.style.cursor = 'default'
      }
    }

    const onMouseDown = () => {
      if (isSpaceDown) {
        canvas.style.cursor = 'grabbing'
      }
    }

    const onMouseUp = () => {
      if (isSpaceDown) {
        canvas.style.cursor = 'grab'
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    canvas.addEventListener('mousedown', onMouseDown)
    canvas.addEventListener('mouseup', onMouseUp)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      canvas.removeEventListener('mousedown', onMouseDown)
      canvas.removeEventListener('mouseup', onMouseUp)
    }
  }, [gl])

  return (
    <OrbitControls
      ref={controlsRef}
      enableRotate={true}
      enablePan={true}
      enableZoom={true}
      zoomSpeed={0.8}
      panSpeed={1.0}
      mouseButtons={{
        LEFT: THREE.MOUSE.ROTATE,
        MIDDLE: THREE.MOUSE.PAN,
        RIGHT: THREE.MOUSE.PAN,
      }}
      touches={{
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN,
      }}
    />
  )
}

interface Props {
  selected: SelectedItem
  onSelect: (item: SelectedItem) => void
}

export default function EditorCanvas({ selected, onSelect }: Props) {
  return (
    <div className="flex-1 relative">

      <div className="absolute top-3 right-3 flex gap-2 z-10">
        <div className="text-[10px] px-2 py-1 rounded-full bg-[#080e1c]/90 border border-[#22c55e]/30 text-[#22c55e] font-mono">
          ● 3D MODE
        </div>
        <div className="text-[10px] px-2 py-1 rounded-full bg-[#080e1c]/90 border border-white/[0.07] text-white/30 font-mono">
          Grid ON
        </div>
      </div>

      <div className="absolute bottom-16 left-3 z-10 text-[10px] text-white/20 font-mono space-y-0.5">
        <div>Scroll → Zoom</div>
        <div>Right drag → Pan</div>
        <div>Left drag → Rotate</div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-[#060d1a]/90 border border-white/[0.07] rounded-2xl px-3 py-1.5 z-10">
        <button className="text-[10px] px-3 py-1 rounded-xl bg-[#38bdf8]/12 text-[#38bdf8]">
          Select
        </button>
        <button className="text-[10px] px-3 py-1 rounded-xl text-white/35 hover:text-white/60">
          Draw Pipe
        </button>
        <button className="text-[10px] px-3 py-1 rounded-xl text-white/35 hover:text-white/60">
          Pan
        </button>
        <div className="w-px h-4 bg-white/[0.08] mx-1" />
        <span className="text-[10px] text-white/25 font-mono">100%</span>
        <button className="text-[10px] px-2 py-0.5 rounded border border-white/[0.08] text-white/20 hover:text-white/40">
          −
        </button>
        <button className="text-[10px] px-2 py-0.5 rounded border border-white/[0.08] text-white/20 hover:text-white/40">
          +
        </button>
      </div>

      <Canvas
        shadows="soft"
        camera={{ position: [5, 5, 7], fov: 42 }}
        onPointerMissed={() => onSelect(null)}
        gl={{ antialias: true }}
        style={{ background: '#0a1525' }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight
          position={[8, 14, 8]}
          intensity={1.0}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <directionalLight position={[-5, 4, -5]} intensity={0.3} color="#a0c8ff" />

        <Environment preset="warehouse" />

        <Grid
          args={[40, 40]}
          cellSize={1}
          cellThickness={0.4}
          cellColor="#1e3a5f"
          sectionSize={5}
          sectionThickness={0.8}
          sectionColor="#254870"
          fadeDistance={40}
          fadeStrength={1.2}
          position={[0, 0, 0]}
        />

        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.01, 0]}
          receiveShadow
        >
          <planeGeometry args={[60, 60]} />
          <meshStandardMaterial color="#080f1e" roughness={1} />
        </mesh>

        <ChillerMesh
          isSelected={selected?.id === 'chiller-1'}
          onClick={() =>
            onSelect({ id: 'chiller-1', type: 'chiller', label: 'Chiller 1' })
          }
        />
        <PumpMesh
          isSelected={selected?.id === 'pump-1'}
          onClick={() =>
            onSelect({ id: 'pump-1', type: 'pump', label: 'Pump 1' })
          }
        />

        <PipeMesh />
        <ExcalidrawControls />
      </Canvas>
    </div>
  )
}