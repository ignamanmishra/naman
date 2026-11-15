import { useEffect, useState, useRef } from 'react'

export const AnimatedCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [isHovering] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
    }

    const handleMouseDown = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${pos.x - 8}px, ${pos.y - 8}px) scale(0.7)`
      }
    }

    const handleMouseUp = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${pos.x - 8}px, ${pos.y - 8}px) scale(1)`
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [pos])

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = `
      * { cursor: none !important; }
      a, button, [role="button"], input, label, .clickable { cursor: none !important; }
    `
    document.head.appendChild(style)
    return () => {
      document.head.removeChild(style)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      className={`fixed pointer-events-none z-50 rounded-full border-2 ${isHovering ? 'bg-cyan-400/30 border-cyan-400 scale-150 mix-blend-difference' : 'bg-white/10 border-white/20 backdrop-blur-sm mix-blend-difference'} transition-transform duration-100 outline-none`}
      style={{ left: pos.x - 8, top: pos.y - 8, width: 16, height: 16 }}
      aria-hidden="true"
    />
  )
}