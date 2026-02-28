import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function PointsAndLines({ count = 50 }) {
    const pointsRef = useRef()
    const linesRef = useRef()

    const [positions, connections] = useMemo(() => {
        const pos = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 10
            pos[i * 3 + 1] = (Math.random() - 0.5) * 10
            pos[i * 3 + 2] = (Math.random() - 0.5) * 10
        }

        const indices = []
        for (let i = 0; i < count; i++) {
            for (let j = i + 1; j < count; j++) {
                const dx = pos[i * 3] - pos[j * 3]
                const dy = pos[i * 3 + 1] - pos[j * 3 + 1]
                const dz = pos[i * 3 + 2] - pos[j * 3 + 2]
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)
                if (dist < 3) {
                    indices.push(i, j)
                }
            }
        }
        return [pos, new Uint16Array(indices)]
    }, [count])

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        pointsRef.current.rotation.y = t * 0.05
        pointsRef.current.rotation.x = t * 0.02
        linesRef.current.rotation.y = t * 0.05
        linesRef.current.rotation.x = t * 0.02
    })

    return (
        <group>
            <points ref={pointsRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        array={positions}
                        count={positions.length / 3}
                        itemSize={3}
                    />
                </bufferGeometry>
                <pointsMaterial color="#00f5ff" size={0.05} />
            </points>
            <lineSegments ref={linesRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        array={positions}
                        count={positions.length / 3}
                        itemSize={3}
                    />
                    <bufferAttribute
                        attach="index"
                        array={connections}
                        count={connections.length}
                        itemSize={1}
                    />
                </bufferGeometry>
                <lineBasicMaterial color="#00f5ff" transparent opacity={0.2} />
            </lineSegments>
        </group>
    )
}

export default function CyberNet() {
    return (
        <div style={{ height: '100%', width: '100%' }}>
            <Canvas camera={{ position: [0, 0, 8] }}>
                <ambientLight intensity={0.5} />
                <PointsAndLines count={80} />
            </Canvas>
        </div>
    )
}
