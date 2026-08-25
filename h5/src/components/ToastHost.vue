<script setup>
import { toastState } from '../toast.js'
</script>

<template>
  <div class="toast-host">
    <transition-group name="toast">
      <div v-for="t in toastState.items" :key="t.id" class="toast">{{ t.message }}</div>
    </transition-group>
  </div>
</template>

<style scoped>
.toast-host {
  position: fixed;
  left: 50%;
  bottom: 110px;
  transform: translateX(-50%);
  z-index: 999;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
  width: max-content;
  max-width: 80vw;
}

.toast {
  background: rgba(17, 24, 39, .88);
  color: #fff;
  font-size: 13px;
  padding: 10px 18px;
  border-radius: var(--radius-round);
  box-shadow: var(--shadow-soft);
  text-align: center;
}

.toast-enter-active,
.toast-leave-active {
  transition: all .25s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
