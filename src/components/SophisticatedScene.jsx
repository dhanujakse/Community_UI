import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars, Grid, Sphere, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function NeuralNodes({ count = 40 }) {
    const points = useMemo(() => {
        const p = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            p[i * 3] = (Math.random() - 0.5) * 15
            p[i * 3 + 1] = (Math.random() - 0.5) * 15
            p[i * 3 + 2] = (Math.random() - 0.5) * 15
        }
        return p
    }, [count])

    const meshRef = useRef()
    useFrame((state) => {
        meshRef.current.rotation.y += 0.001
        meshRef.current.rotation.x += 0.0005
    })

    return (
        <group ref={meshRef}>
            <Points positions={points} stride={3}>
                <PointMaterial
                    transparent
                    color="#3b82f6"
                    size={0.15}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </Points>
            {/* Dynamic connections can be added here with Line components if needed */}
        </group>
    )
}

function FloatingShapes() {
    return (
        <>
            {[...Array(6)].map((_, i) => (
                <Float key={i} speed={1.5} rotationIntensity={2} floatIntensity={2} position={[(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10]}>
                    <mesh opacity={0.1} transparent>
                        <octahedronGeometry args={[Math.random() * 0.5, 0]} />
                        <meshStandardMaterial color="#22d3ee" wireframe transparent opacity={0.2} />
                    </mesh>
                </Float>
            ))}
        </>
    )
}

export default function SophisticatedScene() {
    return (
        <div className="canvas-bg">
            <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
                <color attach="background" args={['#030712']} />
                <fog attach="fog" args={['#030712', 10, 25]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#3b82f6" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                <NeuralNodes />
                <FloatingShapes />

                <Grid
                    infiniteGrid
                    fadeDistance={30}
                    fadeStrength={5}
                    cellSize={1}
                    sectionSize={3}
                    sectionColor="#3b82f6"
                    sectionThickness={1}
                    cellColor="#1e293b"
                    cellThickness={0.5}
                />

                <mesh position={[0, 0, -5]}>
                    <Sphere args={[4, 64, 64]}>
                        <MeshDistortMaterial
                            color="#1e1b4b"
                            attach="material"
                            distort={0.3}
                            speed={2}
                            roughness={0}
                            emissive="#3b82f6"
                            emissiveIntensity={0.1}
                            transparent
                            opacity={0.3}
                        />
                    </Sphere>
                </mesh>
            </Canvas>
        </div>
    )
}
