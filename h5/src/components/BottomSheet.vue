<script setup>
const props = defineProps({
  show: { type: Boolean, default: false },
  title: { type: String, default: '' }
})

const emit = defineEmits(['close'])
</script>

<template>
  <teleport to="body">
    <transition name="fade">
      <div v-if="props.show" class="sheet-mask" @click.self="emit('close')" />
    </transition>
    <transition name="sheet">
      <div v-if="props.show" class="sheet">
        <div v-if="props.title" class="sheet__header">
          <span class="sheet__title">{{ props.title }}</span>
          <button class="sheet__close pressable" @click="emit('close')">✕</button>
        </div>
        <div class="sheet__body">
          <slot />
        </div>
      </div>
    </transition>
  </teleport>
</template>

<style scoped>
.sheet-mask {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, .45);
  z-index: 90;
}

.sheet {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 600px;
  max-height: 78vh;
  background: var(--bg-secondary);
  border-radius: var(--radius-2xl) var(--radius-2xl) 0 0;
  z-index: 91;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding-bottom: env(safe-area-inset-bottom);
}

/* keep centered while sliding */
.sheet.sheet-enter-from,
.sheet.sheet-leave-to {
  transform: translateX(-50%) translateY(100%);
}

.sheet__header {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 16px;
  border-bottom: 1px solid var(--border-color);
  flex-shrink: 0;
}

.sheet__title {
  font-size: 16px;
  font-weight: 600;
}

.sheet__close {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  color: var(--text-secondary);
  font-size: 14px;
}

.sheet__body {
  overflow-y: auto;
  flex: 1;
}
</style>
