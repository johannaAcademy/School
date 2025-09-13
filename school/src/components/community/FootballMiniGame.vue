<script setup lang="ts">
import { onMounted, onUnmounted, ref, reactive, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{ avatars?: string[]; count?: number }>()
const { t, tm } = useI18n()

const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let raf = 0

// Field
const W = 720
const H = 380

// Physics
const friction = 0.985
const speedBot = 0.40

type Player = { x: number; y: number; r: number; vx: number; vy: number; name: string; avatar: string; isUser: boolean; score: number; isGoalie?: boolean }
const names = ['Alex','Mia','Leo','Ava','Noah','Liam','Zoe','Kai','Ella','Eli','Nora','Hugo']
function avatarAt(i: number) { return props.avatars?.[i] ?? `https://i.pravatar.cc/40?img=${(i%70)+1}` }

const players = reactive<Player[]>([])
const you = reactive<Player>({ x: 140, y: H/2, r: 18, vx: 0, vy: 0, name: 'You', avatar: avatarAt(0), isUser: true, score: 0 })
const ball = reactive({ x: W/2 - 100, y: H/2, r: 14, vx: 0, vy: 0 })
let lastTouch: Player | null = null

const keys: Record<string, boolean> = {}
function keydown(e: KeyboardEvent) { keys[e.key.toLowerCase()] = true }
function keyup(e: KeyboardEvent) { keys[e.key.toLowerCase()] = false }

// Chat
type ChatMsg = { user: string; text: string }
const chat = ref<ChatMsg[]>([
  { user: 'System', text: 'Welcome! Move with WASD or arrows.' }
])
const chatBox = ref<HTMLDivElement | null>(null)
const input = ref('')
function send() { if (!input.value.trim()) return; chat.value.push({ user: 'You', text: input.value.trim() }); input.value = '' }

// Limit auto messages from others to max 5 per session
let botMessagesSent = 0
function addBotMessage(text: string) {
  if (botMessagesSent >= 5) return
  const i = Math.floor(Math.random()*players.length)
  const u = players[i]?.name ?? 'Teammate'
  chat.value.push({ user: u, text })
  botMessagesSent++
}
let chatTimer: number | undefined

function spawnBots() {
  // Cap total players (including you) to 3
  const n = Math.max(0, Math.min(2, (props.count ?? 1) - 1))
  for (let i = 0; i < n; i++) {
    const isGoalie = i === 0 // first bot acts as goalie
    const x = isGoalie ? W - 55 : (360 + Math.random()*260)
    const y = isGoalie ? H/2 : (40 + Math.random()*(H-80))
    players.push({ x, y, r: 18, vx: 0, vy: 0, name: names[i%names.length], avatar: avatarAt(i+1), isUser: false, score: 0, isGoalie })
  }
  players.unshift(you)
}

function resetBall() { ball.x = W/2 - 100; ball.y = H/2; ball.vx = 0; ball.vy = 0; lastTouch = null }

function drawField(c: CanvasRenderingContext2D) {
  c.fillStyle = '#0a3d18'; c.fillRect(0,0,W,H)
  c.strokeStyle = '#fff'; c.lineWidth = 2
  c.strokeRect(10,10,W-20,H-20)
  c.beginPath(); c.moveTo(W/2,10); c.lineTo(W/2,H-10); c.stroke()
  c.strokeRect(W-30, H/2-40, 20, 80)
  c.font = '12px Inter, system-ui'; c.fillStyle = '#fff'; c.fillText(t('game.goalArrow') as string, W-110, H/2-48)
}

function clamp(v: number, min: number, max: number) { return Math.max(min, Math.min(max, v)) }

function polygon(c: CanvasRenderingContext2D, cx: number, cy: number, r: number, sides: number, rot = 0) {
  c.beginPath()
  for (let i = 0; i < sides; i++) {
    const a = rot + i * (Math.PI * 2 / sides)
    const x = cx + Math.cos(a) * r
    const y = cy + Math.sin(a) * r
    if (i === 0) c.moveTo(x, y); else c.lineTo(x, y)
  }
  c.closePath()
}

function drawSoccerBall(c: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  // base
  c.fillStyle = '#ffffff'
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill()
  c.strokeStyle = '#111'; c.lineWidth = 1.5; c.stroke()

  // center pentagon
  c.fillStyle = '#111'
  polygon(c, cx, cy, r * 0.35, 5, -Math.PI / 2)
  c.fill()

  // surrounding patches
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3
    const px = cx + Math.cos(a) * r * 0.68
    const py = cy + Math.sin(a) * r * 0.68
    polygon(c, px, py, r * 0.18, 5, a)
    c.fill()
    // seams
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, py); c.stroke()
  }
}

function collideBallWithPlayer(p: Player) {
  const dx = ball.x - p.x; const dy = ball.y - p.y
  const dist = Math.hypot(dx, dy)
  const minDist = ball.r + p.r
  if (dist < minDist && dist > 0) {
    const nx = dx / dist, ny = dy / dist
    // push ball out of overlap
    const overlap = minDist - dist
    ball.x += nx * overlap
    ball.y += ny * overlap
    // transfer some velocity (kick)
    const kick = 0.8
    ball.vx += nx * kick + p.vx * 0.5
    ball.vy += ny * kick + p.vy * 0.5
    lastTouch = p
  }
}

function updateUser() {
  // Match bot speed characteristics
  const acc = speedBot
  if (keys['arrowup'] || keys['w']) you.vy -= acc
  if (keys['arrowdown'] || keys['s']) you.vy += acc
  if (keys['arrowleft'] || keys['a']) you.vx -= acc
  if (keys['arrowright'] || keys['d']) you.vx += acc
  // Apply similar damping as bots (friction squared each frame)
  you.vx *= (friction * friction); you.vy *= (friction * friction)
  // Small deadzone to avoid drift
  if (Math.abs(you.vx) < 0.04) you.vx = 0
  if (Math.abs(you.vy) < 0.04) you.vy = 0
  you.x = clamp(you.x + you.vx, 12+you.r, W-12-you.r)
  you.y = clamp(you.y + you.vy, 12+you.r, H-12-you.r)
}

function updateBots() {
  for (let i = 1; i < players.length; i++) {
    const p = players[i]
    if (p.isGoalie) {
      // keep x anchored near the goal, follow ball's y slightly within goal box
      p.x = W - 55
      const targetY = clamp(ball.y, H/2 - 60, H/2 + 60)
      const ay = (targetY - p.y) * 0.05
      p.vy += ay
      p.vx *= friction; p.vy *= friction
    } else {
      // chase ball lightly
      const dx = ball.x - p.x, dy = ball.y - p.y
      const d = Math.hypot(dx,dy) || 1
      const ux = dx/d, uy = dy/d
      p.vx += ux * speedBot * (d>40?1:0)
      p.vy += uy * speedBot * (d>40?1:0)
    }
    p.vx *= friction; p.vy *= friction
    p.x = clamp(p.x + p.vx, 12+p.r, W-12-p.r)
    p.y = clamp(p.y + p.vy, 12+p.r, H-12-p.r)
  }
}

function step() {
  if (!ctx) return

  // Update
  updateUser(); updateBots()
  // Ball integration
  ball.vx *= friction; ball.vy *= friction
  ball.x += ball.vx; ball.y += ball.vy
  // Keep the ball strictly inside the white lines
  enforceBounds()

  // Collisions ball<->players
  for (const p of players) collideBallWithPlayer(p)
  // After collision resolution, enforce bounds again to prevent any push-through over the lines
  enforceBounds()

  // Goal detection
  if (ball.x + ball.r > W-30 && ball.y > H/2-40 && ball.y < H/2+40) {
    // Credit last toucher; if none (edge case), credit nearest player
    let scorer = lastTouch as Player | null
    if (!scorer) {
      let best: { p: Player; d: number } | null = null
      for (const p of players) {
        const d = (p.x - ball.x) * (p.x - ball.x) + (p.y - ball.y) * (p.y - ball.y)
        if (!best || d < best.d) best = { p, d }
      }
      scorer = best?.p ?? you
    }
    scorer.score += 1
    chat.value.push({ user: 'System', text: (t('game.goalMessage', { name: scorer.name }) as string) })
    resetBall()
  }

  // Render
  drawField(ctx!)
  // players
  for (const p of players) {
    // body
    ctx!.fillStyle = p.isUser ? '#ffd54a' : '#2563eb'
    ctx!.beginPath(); ctx!.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx!.fill()
    // name
    ctx!.font = '12px Inter, system-ui'; ctx!.fillStyle = '#000'
    ctx!.fillText(p.name, p.x - p.r, p.y - p.r - 6)
  }
  // ball (soccer style)
  drawSoccerBall(ctx!, ball.x, ball.y, ball.r)

  raf = requestAnimationFrame(step)
}

function enforceBounds() {
  // Bounds (robust, avoid corner glitches)
  let hitX = 0, hitY = 0
  if (ball.x - ball.r < 12) { ball.x = 12 + ball.r; ball.vx = Math.abs(ball.vx) * 0.6; hitX = -1 }
  if (ball.x + ball.r > W - 12) { ball.x = W - 12 - ball.r; ball.vx = -Math.abs(ball.vx) * 0.6; hitX = 1 }
  if (ball.y - ball.r < 12) { ball.y = 12 + ball.r; ball.vy = Math.abs(ball.vy) * 0.6; hitY = -1 }
  if (ball.y + ball.r > H - 12) { ball.y = H - 12 - ball.r; ball.vy = -Math.abs(ball.vy) * 0.6; hitY = 1 }
  // If stuck in a corner with low speed, nudge outward
  const spd = Math.hypot(ball.vx, ball.vy)
  if (hitX !== 0 && hitY !== 0 && spd < 0.5) {
    ball.vx += hitX * 1.2
    ball.vy += hitY * 1.2
  }
}

function reset() {
  for (const p of players) { p.x = Math.random()*(W-120)+60; p.y = Math.random()*(H-120)+60; p.vx=0; p.vy=0 }
  resetBall()
}

onMounted(() => {
  ctx = canvas.value?.getContext('2d') ?? null
  spawnBots(); reset()
  if (ctx) raf = requestAnimationFrame(step)
  window.addEventListener('keydown', keydown)
  window.addEventListener('keyup', keyup)
  chatTimer = setInterval(() => {
    const lines = (tm('game.autoMessages') as unknown as string[]) || []
    if (lines.length) {
      addBotMessage(lines[Math.floor(Math.random()*lines.length)])
    }
    if (botMessagesSent >= 5 && chatTimer) { clearInterval(chatTimer); chatTimer = undefined as unknown as number }
  }, 5000) as unknown as number
})
onUnmounted(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('keydown', keydown)
  window.removeEventListener('keyup', keyup)
  if (chatTimer) clearInterval(chatTimer)
})

// Auto-scroll chat to bottom on new messages
watch(chat, async () => {
  await nextTick()
  const el = chatBox.value
  if (el) { el.scrollTop = el.scrollHeight }
}, { deep: true })
</script>

<template>
  <div class="game-layout">
    <div class="left">
      <div class="canvas-wrap">
        <canvas ref="canvas" :width="720" :height="380" />
      </div>
      <div class="podium card">
        <div class="podium-title">{{ $t('game.podium') }}</div>
        <div class="rows">
          <div v-for="p in [...players].sort((a,b)=>b.score-a.score).slice(0,3)" :key="p.name" class="row">
            <img :src="p.avatar" alt="avatar" />
            <span class="name">{{ p.name }}</span>
            <span class="score">{{ p.score }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="side card">
      <div class="chat-title">{{ $t('game.liveChat') }}</div>
      <div class="chat" ref="chatBox">
        <div v-for="(m,i) in chat" :key="i" class="msg">
          <strong>{{ m.user }}:</strong> <span>{{ m.text }}</span>
        </div>
      </div>
      <div class="chat-input">
        <input v-model="input" @keyup.enter="send" :placeholder="$t('game.inputPlaceholder') as string" />
        <button class="btn-primary" @click="send">{{ $t('nav.demo') }}</button>
      </div>
      <div class="controls">
        <button class="btn-outline" @click="reset">{{ $t('game.resetField') }}</button>
      </div>
      <div class="help muted">{{ $t('game.help') }}</div>
    </div>
  </div>
</template>

<style scoped>
.game-layout { display: grid; grid-template-columns: 1fr 320px; gap: 12px; }
.left { display: grid; gap: 10px; align-content: start; }
.canvas-wrap { position: relative; }
canvas { width: 100%; max-width: 100%; border-radius: 12px; border: 1px solid var(--color-border); background: #0a3d18; display:block; }
.podium { padding: 10px; width: 100%; border-radius: 12px; }
.podium-title { font-weight: 700; margin-bottom: 6px; }
.rows { display: grid; gap: 6px; }
.row { display: grid; grid-template-columns: 24px 1fr auto; gap: 8px; align-items: center; }
.row img { width: 24px; height: 24px; border-radius: 999px; }
.row .score { font-weight: 700; }

.side { padding: 10px; display: grid; grid-template-rows: auto 1fr auto auto auto; gap: 8px; }
.chat-title { font-weight: 700; }
.chat { max-height: 220px; overflow: auto; display: grid; gap: 6px; padding-right: 6px; }
.chat-input { display: grid; grid-template-columns: 1fr auto; gap: 8px; }
.chat-input input { padding: 10px 12px; border-radius: 10px; border: 1px solid var(--color-border); background: var(--color-card); color: var(--color-ink); }
.controls { display: flex; justify-content: flex-end; }
.help { font-size: 12px; }

@media (max-width: 900px) {
  .game-layout { grid-template-columns: 1fr; }
}
</style>
