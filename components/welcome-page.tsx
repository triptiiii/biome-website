"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

interface WelcomePageProps {
  onEnter: () => void
}

export default function WelcomePage({ onEnter }: WelcomePageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x09090b, 1)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 5

    // Create floating cubes
    const cubes: THREE.Mesh[] = []
    const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5)
    const material = new THREE.MeshPhongMaterial({
      color: 0x3b82f6,
      wireframe: false,
      shininess: 100,
    })

    for (let i = 0; i < 20; i++) {
      const cube = new THREE.Mesh(geometry, material)
      cube.position.set((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 15, (Math.random() - 0.5) * 15)
      cube.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0)
      scene.add(cube)
      cubes.push(cube)
    }

    // Create glowing torus
    const torusGeometry = new THREE.TorusGeometry(2, 0.5, 16, 100)
    const torusMaterial = new THREE.MeshPhongMaterial({
      color: 0x06b6d4,
      emissive: 0x06b6d4,
      shininess: 100,
    })
    const torus = new THREE.Mesh(torusGeometry, torusMaterial)
    scene.add(torus)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)

    const pointLight1 = new THREE.PointLight(0x3b82f6, 1, 100)
    pointLight1.position.set(10, 10, 10)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0x06b6d4, 1, 100)
    pointLight2.position.set(-10, -10, 10)
    scene.add(pointLight2)

    // Mouse tracking
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener("mousemove", handleMouseMove)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)

      // Rotate cubes and move toward mouse
      cubes.forEach((cube) => {
        cube.rotation.x += 0.002
        cube.rotation.y += 0.003
        cube.position.x += (mouseRef.current.x * 3 - cube.position.x) * 0.02
        cube.position.y += (mouseRef.current.y * 3 - cube.position.y) * 0.02
      })

      // Rotate torus
      torus.rotation.x += 0.002
      torus.rotation.z += 0.003

      renderer.render(scene, camera)
    }

    animate()

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div ref={containerRef} className="w-full h-full" />

      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="text-center">
          <h1 className="text-7xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 animate-pulse">
            BIOmE
          </h1>
          <p className="text-xl text-gray-400 mb-8 font-light tracking-wide">Professional Bio-Data & Resume Platform</p>
        </div>

        <button
          onClick={onEnter}
          className="pointer-events-auto mt-12 px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold text-lg text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105 border border-cyan-300/30"
        >
          Enter Platform
        </button>
      </div>
    </div>
  )
}
