'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function FloatingObjects() {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame(({ clock }) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = clock.getElapsedTime() * 0.5;
            meshRef.current.rotation.y = clock.getElapsedTime() * 0.3;
            meshRef.current.position.y = Math.sin(clock.getElapsedTime()) * 0.5;
        }
    });

    return (
        <group>
            <Sphere ref={meshRef} args={[1, 100, 200]} scale={1.5} position={[0, 0, 0]}>
                <MeshDistortMaterial
                    color="#3b82f6"
                    attach="material"
                    distort={0.5}
                    speed={2}
                    roughness={0}
                    transparent
                    opacity={0.8}
                />
            </Sphere>
            <Sphere args={[0.5, 50, 100]} scale={0.8} position={[3, 1, -2]}>
                <MeshDistortMaterial
                    color="#06b6d4"
                    attach="material"
                    distort={0.3}
                    speed={1.5}
                    roughness={0}
                    transparent
                    opacity={0.6}
                />
            </Sphere>
            <Sphere args={[0.3, 30, 60]} scale={0.6} position={[-2, -1, -1]}>
                <MeshDistortMaterial
                    color="#8b5cf6"
                    attach="material"
                    distort={0.4}
                    speed={1.8}
                    roughness={0}
                    transparent
                    opacity={0.7}
                />
            </Sphere>
        </group>
    );
}

function ThreeBackground() {
    return (
        <div className="absolute inset-0 -z-10">
            <Canvas camera={{ position: [0, 0, 5] }}>
                <ambientLight intensity={0.4} />
                <directionalLight position={[10, 10, 5]} intensity={0.8} />
                <FloatingObjects />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
        </div>
    );
}

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
            <ThreeBackground />

            {/* Background Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-blue-900/80 to-purple-900/90" />

            <motion.div
                className="relative z-10 text-center px-4 max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                {/* Animated 404 */}
                <motion.div
                    className="mb-8"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <h1 className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
                        404
                    </h1>
                    <motion.div
                        className="w-32 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: 128 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                    />
                </motion.div>

                {/* Main Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Oops! Trang không tồn tại
                    </h2>
                    <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
                        Trang bạn đang tìm kiếm có thể đã được di chuyển, xóa hoặc không bao giờ tồn tại.
                        Hãy quay lại trang chủ để khám phá các sản phẩm tuyệt vời của chúng tôi.
                    </p>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <Link href="/">
                        <Button
                            size="lg"
                            className="gradient-primary hover:scale-105 transition-all duration-300 neon-glow px-8 py-4 text-lg min-w-[200px]"
                        >
                            🏠 Về trang chủ
                        </Button>
                    </Link>
                    <Link href="/products">
                        <Button
                            variant="outline"
                            size="lg"
                            className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300 px-8 py-4 text-lg min-w-[200px]"
                        >
                            🛍️ Xem sản phẩm
                        </Button>
                    </Link>
                </motion.div>

                {/* Quick Navigation */}
                <motion.div
                    className="glass-effect p-6 rounded-lg max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    <h3 className="text-xl font-semibold text-white mb-4">Liên kết hữu ích</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Link
                            href="/"
                            className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 py-2"
                        >
                            📍 Trang chủ
                        </Link>
                        <Link
                            href="/about"
                            className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 py-2"
                        >
                            ℹ️ Giới thiệu
                        </Link>
                        <Link
                            href="/products"
                            className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 py-2"
                        >
                            🛍️ Sản phẩm
                        </Link>
                        <Link
                            href="/admin"
                            className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 py-2"
                        >
                            ⚙️ Admin
                        </Link>
                    </div>
                </motion.div>

                {/* Error Code Display */}
                <motion.div
                    className="mt-12 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                >
                    <div className="inline-flex items-center gap-2 text-gray-400">
                        <span className="text-sm">Error Code:</span>
                        <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400 font-mono">HTTP 404</code>
                    </div>
                </motion.div>

                {/* Floating Elements */}
                <div className="absolute top-20 left-10 opacity-20">
                    <motion.div
                        className="w-4 h-4 bg-blue-400 rounded-full"
                        animate={{
                            y: [-10, 10, -10],
                            x: [-5, 5, -5],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </div>
                <div className="absolute top-40 right-20 opacity-20">
                    <motion.div
                        className="w-6 h-6 bg-purple-400 rounded-full"
                        animate={{
                            y: [10, -10, 10],
                            x: [5, -5, 5],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1
                        }}
                    />
                </div>
                <div className="absolute bottom-40 left-20 opacity-20">
                    <motion.div
                        className="w-3 h-3 bg-cyan-400 rounded-full"
                        animate={{
                            y: [-5, 15, -5],
                            x: [-3, 7, -3],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 2
                        }}
                    />
                </div>
            </motion.div>
        </div>
    );
}
