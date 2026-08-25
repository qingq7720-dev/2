<script setup>
import { computed } from 'vue'

// Pure-CSS gradient cover placeholder with title initials.
const props = defineProps({
  book: { type: Object, required: true },
  radius: { type: String, default: 'var(--radius-lg)' }
})

const initials = computed(() =>
  props.book.title
    .split(' ')
    .filter((w) => w[0] && /[A-Za-z]/.test(w[0]))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
)
</script>

<template>
  <div class="cover" :style="{ background: props.book.cover, borderRadius: props.radius }">
    <span class="cover__initials">{{ initials }}</span>
    <span class="cover__title clamp-2">{{ props.book.title }}</span>
    <span class="cover__shine" />
  </div>
</template>

<style scoped>
.cover {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: var(--shadow-xs);
}

.cover__initials {
  font-size: 26px;
  font-weight: 800;
  letter-spacing: 1px;
  opacity: .95;
  text-shadow: 0 2px 8px rgba(0, 0, 0, .25);
}

.cover__title {
  margin-top: 4px;
  padding: 0 8px;
  font-size: 9px;
  font-weight: 600;
  text-align: center;
  opacity: .85;
  line-height: 1.3;
}

.cover__shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(120deg, rgba(255, 255, 255, .22) 0%, transparent 38%);
  pointer-events: none;
}
</style>
