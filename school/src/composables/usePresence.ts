import { ref, onMounted, onUnmounted } from 'vue'

function makeAvatars(n: number) {
  const arr: string[] = []
  for (let i = 0; i < n; i++) {
    const id = (i % 70) + 1
    arr.push(`https://i.pravatar.cc/40?img=${id}`)
  }
  return arr
}

export function usePresence() {
  const coffeeCount = ref(0)
  const fieldCount = ref(0)
  const coffeeAvatars = ref<string[]>([])
  const fieldAvatars = ref<string[]>([])
  const gymCount = ref(0)
  const gymAvatars = ref<string[]>([])
  const psychCount = ref(0)
  const psychAvatars = ref<string[]>([])
  const helpCount = ref(0)
  const helpAvatars = ref<string[]>([])

  let timer: number | undefined

  const tick = () => {
    coffeeCount.value = 5 + Math.floor(Math.random() * 20)
    fieldCount.value = 3 + Math.floor(Math.random() * 5)
    gymCount.value = 2 + Math.floor(Math.random() * 18)
    psychCount.value = 1 + Math.floor(Math.random() * 6)
    coffeeAvatars.value = makeAvatars(Math.min(coffeeCount.value, 6))
    fieldAvatars.value = makeAvatars(Math.min(fieldCount.value, 6)).reverse()
    gymAvatars.value = makeAvatars(Math.min(gymCount.value, 8))
    psychAvatars.value = makeAvatars(Math.min(psychCount.value, 6))
    helpCount.value = 1 + Math.floor(Math.random() * 5)
    helpAvatars.value = makeAvatars(Math.min(helpCount.value, 6))
  }

  onMounted(() => {
    tick()
    timer = setInterval(tick, 6000) as unknown as number
  })
  onUnmounted(() => { if (timer) clearInterval(timer) })

  return { coffeeCount, fieldCount, coffeeAvatars, fieldAvatars, gymCount, gymAvatars, psychCount, psychAvatars, helpCount, helpAvatars }
}
