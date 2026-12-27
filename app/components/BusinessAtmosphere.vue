<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
const canvas = ref<HTMLCanvasElement | null>(null)
let cleanup = () => {}
onMounted(() => {
  const element = canvas.value
  const root = element?.closest<HTMLElement>('.business-page')
  const ctx = element?.getContext('2d')
  if (!element || !root || !ctx) return
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const mouse = window.matchMedia('(hover: hover) and (pointer: fine)')
  let frame = 0
  let active: HTMLElement | null = null
  let last = 0
  let clock = 0
  let targetX = window.innerWidth / 2
  let targetY = window.innerHeight / 3
  let x = targetX
  let y = targetY
  let particles: { x: number; y: number; vx: number; vy: number; life: number; size: number }[] = []
  const resetCard = () => {
    active?.classList.remove('is-tilting')
    active?.style.removeProperty('--tilt-x')
    active?.style.removeProperty('--tilt-y')
    active = null
  }
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
    element.width = window.innerWidth * ratio
    element.height = window.innerHeight * ratio
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  }
  const tick = (now: number) => {
    frame = 0
    if (motion.matches || !mouse.matches) return
    const delta = Math.min(32, now - (clock || now)) / 16.67
    clock = now
    x += (targetX - x) * 0.16
    y += (targetY - y) * 0.16
    root.style.setProperty('--pointer-x', `${x}px`)
    root.style.setProperty('--pointer-y', `${y}px`)
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    particles = particles.filter((p) => p.life > 0)
    for (const p of particles) {
      p.life -= 0.025 * delta
      p.x += p.vx * delta
      p.y += p.vy * delta
      ctx.globalAlpha = Math.max(0, p.life) * 0.65
      ctx.strokeStyle = '#b58a44'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(p.x - p.size, p.y)
      ctx.lineTo(p.x + p.size, p.y)
      ctx.moveTo(p.x, p.y - p.size)
      ctx.lineTo(p.x, p.y + p.size)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    if (particles.length || Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5)
      frame = requestAnimationFrame(tick)
  }
  const move = (event: PointerEvent) => {
    if (motion.matches || !mouse.matches || event.pointerType !== 'mouse') {
      stop()
      return
    }
    targetX = event.clientX
    targetY = event.clientY
    root.classList.add('art-pointer-active')
    root.style.setProperty('--pointer-nx', String((targetX / window.innerWidth - 0.5) * 2))
    root.style.setProperty('--pointer-ny', String((targetY / window.innerHeight - 0.5) * 2))
    const card = (event.target as Element).closest<HTMLElement>(
      '.business-card, .radar-card, .persona-card, .growth-lab',
    )
    if (card !== active) {
      resetCard()
      active = card
    }
    if (active) {
      const rect = active.getBoundingClientRect()
      const nx = Math.max(-1, Math.min(1, ((targetX - rect.left) / rect.width) * 2 - 1))
      const ny = Math.max(-1, Math.min(1, ((targetY - rect.top) / rect.height) * 2 - 1))
      active.style.setProperty('--tilt-x', `${-ny * 4}deg`)
      active.style.setProperty('--tilt-y', `${nx * 5}deg`)
      active.style.setProperty('--shine-x', `${(nx + 1) * 50}%`)
      active.style.setProperty('--shine-y', `${(ny + 1) * 50}%`)
      active.classList.add('is-tilting')
    }
    if (event.timeStamp - last > 32) {
      last = event.timeStamp
      if (particles.length < 32)
        particles.push({
          x: targetX,
          y: targetY,
          vx: (Math.random() - 0.5) * 1.5,
          vy: -Math.random() * 1.8 - 0.2,
          life: 1,
          size: Math.random() * 2 + 1,
        })
    }
    if (!frame) {
      clock = 0
      frame = requestAnimationFrame(tick)
    }
  }
  const leave = () => {
    resetCard()
    root.classList.remove('art-pointer-active')
    root.style.setProperty('--pointer-nx', '0')
    root.style.setProperty('--pointer-ny', '0')
  }
  const stop = () => {
    leave()
    particles = []
    cancelAnimationFrame(frame)
    frame = 0
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
  }
  resize()
  root.addEventListener('pointermove', move, { passive: true })
  root.addEventListener('pointerleave', leave)
  window.addEventListener('scroll', leave, { passive: true })
  window.addEventListener('resize', resize)
  motion.addEventListener('change', stop)
  mouse.addEventListener('change', stop)
  cleanup = () => {
    stop()
    root.removeEventListener('pointermove', move)
    root.removeEventListener('pointerleave', leave)
    window.removeEventListener('scroll', leave)
    window.removeEventListener('resize', resize)
    motion.removeEventListener('change', stop)
    mouse.removeEventListener('change', stop)
  }
})
onBeforeUnmount(() => cleanup())
</script>
<template>
  <div class="business-art-backdrop" aria-hidden="true">
    <i class="art-cloud art-cloud-one"></i><i class="art-cloud art-cloud-two"></i
    ><i class="art-cloud art-cloud-three"></i>
    <div class="art-grain"></div>
  </div>
  <div class="business-pointer-aura" aria-hidden="true"></div>
  <canvas ref="canvas" class="business-stardust" aria-hidden="true"></canvas>
</template>
