import { useRef, useEffect, useCallback } from 'react'
import createGlobe from 'cobe'

const MARKERS = [
  { location: [37.78, -122.44], size: 0.04, id: 'sf' },
  { location: [40.71, -74.01], size: 0.04, id: 'nyc' },
  { location: [51.51, -0.13], size: 0.04, id: 'london' },
  { location: [35.68, 139.65], size: 0.04, id: 'tokyo' },
  { location: [48.86, 2.35], size: 0.04, id: 'paris' },
  { location: [-33.87, 151.21], size: 0.04, id: 'sydney' },
  { location: [1.35, 103.82], size: 0.04, id: 'singapore' },
  { location: [19.08, 72.88], size: 0.04, id: 'mumbai' },
  { location: [55.76, 37.62], size: 0.04, id: 'moscow' },
  { location: [-23.55, -46.63], size: 0.04, id: 'saopaulo' },
]

const ARCS = [
  { from: [37.78, -122.44], to: [51.51, -0.13], color: [0.2, 0.4, 0.9] },
  { from: [51.51, -0.13], to: [35.68, 139.65], color: [0.2, 0.4, 0.9] },
  { from: [35.68, 139.65], to: [40.71, -74.01], color: [0.2, 0.4, 0.9] },
  { from: [40.71, -74.01], to: [37.78, -122.44], color: [0.2, 0.4, 0.9] },
  { from: [1.35, 103.82], to: [35.68, 139.65], color: [0.3, 0.5, 1] },
  { from: [19.08, 72.88], to: [1.35, 103.82], color: [0.3, 0.5, 1] },
  { from: [48.86, 2.35], to: [40.71, -74.01], color: [0.3, 0.5, 1] },
  { from: [-33.87, 151.21], to: [1.35, 103.82], color: [0.3, 0.5, 1] },
]

export default function Globe() {
  const canvasRef = useRef(null)
  const globeRef = useRef(null)
  const phiRef = useRef(0)
  const isDraggingRef = useRef(false)
  const lastXRef = useRef(0)
  const rafRef = useRef(null)

  const animate = useCallback(() => {
    if (!globeRef.current) return
    if (!isDraggingRef.current) {
      phiRef.current += 0.003
    }
    globeRef.current.update({ phi: phiRef.current })
    rafRef.current = requestAnimationFrame(animate)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const width = canvas.offsetWidth
    const height = canvas.offsetHeight

    globeRef.current = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: height * 2,
      phi: 0,
      theta: 0.3,
      dark: 1,                    // ← dark mode
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      mapBaseBrightness: 0.05,
      // baseColor: [0.1, 0.1, 0.15],
      // markerColor: [0.2, 0.5, 1],
      // glowColor: [0.15, 0.2, 0.4],
      baseColor: [0.1, 0.1, 0.15],
      markerColor: [251 / 255, 100 / 255, 21 / 255],
      glowColor: [1, 1, 1],
      scale: 1.2,
      offset: [0, 0],
      opacity: 1,
      markerElevation: 0.02,
      markers: MARKERS,
      arcs: ARCS,
      arcColor: [0.2, 0.4, 0.9],
      arcWidth: 0.3,
      arcHeight: 0.25,
    })

    rafRef.current = requestAnimationFrame(animate)

    const handleResize = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      globeRef.current?.update({ width: w * 2, height: h * 2 })
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', handleResize)
      globeRef.current?.destroy()
      globeRef.current = null
    }
  }, [animate])

  // Drag handlers using pointer events (mouse + touch)
  const handlePointerDown = useCallback((e) => {
    isDraggingRef.current = true
    lastXRef.current = e.clientX
  }, [])

  const handlePointerMove = useCallback((e) => {
    if (!isDraggingRef.current) return
    const delta = e.clientX - lastXRef.current
    phiRef.current += delta * 0.005
    lastXRef.current = e.clientX
  }, [])

  const handlePointerUp = useCallback(() => {
    isDraggingRef.current = false
  }, [])

  useEffect(() => {
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [handlePointerMove, handlePointerUp])

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        className="w-[600px] h-[600px] max-w-[90vw] max-h-[90vw] cursor-grab active:cursor-grabbing"
      />

    </div>
  )
}