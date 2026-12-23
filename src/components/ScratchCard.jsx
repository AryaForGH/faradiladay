import { useEffect, useRef, useState } from 'react'
import { CircleDollarSign, Heart, RotateCcw, Sparkles } from 'lucide-react'
import birthdayContent from '../data/birthdayContent.js'
import '../styles/scratchCard.css'

function getRevealedPercent(canvas) {
  const sample = document.createElement('canvas')
  sample.width = 36
  sample.height = 20
  const context = sample.getContext('2d', { willReadFrequently: true })
  if (!context) return 0
  context.drawImage(canvas, 0, 0, sample.width, sample.height)
  const pixels = context.getImageData(0, 0, sample.width, sample.height).data
  let cleared = 0
  for (let index = 3; index < pixels.length; index += 4) {
    if (pixels[index] < 100) cleared += 1
  }
  return (cleared / (pixels.length / 4)) * 100
}

export default function ScratchCard() {
  const canvasRef = useRef(null)
  const drawingRef = useRef(false)
  const lastPointRef = useRef(null)
  const lastMeasureRef = useRef(0)
  const dimensionsRef = useRef({ width: 0, height: 0 })
  const [resetKey, setResetKey] = useState(0)
  const [percent, setPercent] = useState(0)
  const [unlocked, setUnlocked] = useState(false)
  const content = birthdayContent.scratchCard

  useEffect(() => {
    const canvas = canvasRef.current
    const card = canvas?.parentElement
    if (!canvas || !card) return undefined

    const drawCover = () => {
      const bounds = card.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return
      const previousSize = dimensionsRef.current
      if (previousSize.width && (Math.abs(previousSize.width - bounds.width) > 1 || Math.abs(previousSize.height - bounds.height) > 1)) {
        drawingRef.current = false
        lastPointRef.current = null
        setPercent(0)
      }
      dimensionsRef.current = { width: bounds.width, height: bounds.height }
      const ratio = Math.min(window.devicePixelRatio || 1, 3)
      canvas.width = Math.round(bounds.width * ratio)
      canvas.height = Math.round(bounds.height * ratio)
      const context = canvas.getContext('2d')
      if (!context) return
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const gradient = context.createLinearGradient(0, 0, bounds.width, bounds.height)
      gradient.addColorStop(0, '#d7aeb7')
      gradient.addColorStop(.28, '#f3d9d7')
      gradient.addColorStop(.52, '#c994a5')
      gradient.addColorStop(.76, '#f4d9d5')
      gradient.addColorStop(1, '#c993a4')
      context.fillStyle = gradient
      context.fillRect(0, 0, bounds.width, bounds.height)
      const sheen = context.createLinearGradient(0, 0, 0, bounds.height)
      sheen.addColorStop(0, 'rgba(255,255,255,.62)')
      sheen.addColorStop(.2, 'rgba(255,255,255,.04)')
      sheen.addColorStop(.78, 'rgba(106,62,78,.04)')
      sheen.addColorStop(1, 'rgba(255,255,255,.38)')
      context.fillStyle = sheen
      context.fillRect(0, 0, bounds.width, bounds.height)
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillStyle = '#754d5c'
      context.font = '700 13px "DM Sans", sans-serif'
      context.fillText('SCRATCH HERE ♥', bounds.width / 2, bounds.height / 2)
      context.beginPath()
      context.arc(bounds.width - 39, bounds.height / 2, 19, 0, Math.PI * 2)
      context.fillStyle = 'rgba(255,255,255,.42)'
      context.fill()
      context.strokeStyle = 'rgba(117,77,92,.48)'
      context.lineWidth = 1.2
      context.stroke()
      context.fillStyle = '#754d5c'
      context.font = '600 16px Georgia, serif'
      context.fillText('♥', bounds.width - 39, bounds.height / 2 + 1)
    }

    drawCover()
    const observer = new ResizeObserver(drawCover)
    observer.observe(card)
    return () => observer.disconnect()
  }, [resetKey])

  const scratchAt = (event) => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    const bounds = canvas.getBoundingClientRect()
    const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
    context.globalCompositeOperation = 'destination-out'
    context.lineWidth = 35
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.beginPath()
    if (lastPointRef.current) {
      context.moveTo(lastPointRef.current.x, lastPointRef.current.y)
      context.lineTo(point.x, point.y)
    } else {
      context.moveTo(point.x, point.y)
      context.lineTo(point.x + .1, point.y + .1)
    }
    context.stroke()
    context.beginPath()
    context.arc(point.x, point.y, 17.5, 0, Math.PI * 2)
    context.fill()
    lastPointRef.current = point
  }

  const measureProgress = () => {
    if (!canvasRef.current || unlocked) return
    const nextPercent = Math.floor(getRevealedPercent(canvasRef.current))
    setPercent(nextPercent)
    if (nextPercent >= content.revealAtPercent) setUnlocked(true)
  }

  const handlePointerDown = (event) => {
    if (unlocked) return
    event.preventDefault()
    drawingRef.current = true
    lastPointRef.current = null
    event.currentTarget.setPointerCapture(event.pointerId)
    scratchAt(event)
    measureProgress()
  }

  const handlePointerMove = (event) => {
    if (!drawingRef.current || unlocked) return
    scratchAt(event)
    const now = performance.now()
    if (now - lastMeasureRef.current > 180) {
      lastMeasureRef.current = now
      measureProgress()
    }
  }

  const stopScratching = () => {
    if (!drawingRef.current) return
    drawingRef.current = false
    lastPointRef.current = null
    measureProgress()
  }

  const scratchAgain = () => {
    setPercent(0)
    setUnlocked(false)
    setResetKey((key) => key + 1)
  }

  return (
    <section className="scratch-section section-wrap reveal" id="scratch-card">
      <div className="section-heading">
        <span className="section-eyebrow"><span /> A TINY SECRET IS WAITING <span /></span>
        <h2>{content.title}</h2>
        <p>{content.subtitle}</p>
      </div>
      <div className={`scratch-card${unlocked ? ' scratch-is-unlocked' : ''}`}>
        <div className="scratch-message" aria-live="polite">
          <Sparkles className="scratch-message-sparkle" size={18} />
          <strong>{content.message}</strong>
          <p>{content.followUp}</p>
          <Heart size={17} fill="currentColor" />
        </div>
        <canvas
          ref={canvasRef}
          className="scratch-cover"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopScratching}
          onPointerCancel={stopScratching}
          aria-label="Scratch the card to reveal a hidden love message"
        />
        {unlocked && <div className="scratch-confetti" aria-hidden="true">{Array.from({ length: 10 }, (_, index) => <span key={index}>{index % 2 ? '♡' : '♥'}</span>)}</div>}
      </div>
      <p className="scratch-instruction"><CircleDollarSign size={17} /> {content.instruction}</p>
      <p className={`scratch-status${unlocked ? ' scratch-status-unlocked' : ''}`} aria-live="polite">
        {unlocked ? <><Sparkles size={14} /> SURPRISE UNLOCKED</> : `${percent}% revealed · keep going to uncover your message`}
      </p>
      {unlocked && <button className="scratch-again-button" onClick={scratchAgain}><RotateCcw size={14} /> Scratch Again</button>}
    </section>
  )
}
