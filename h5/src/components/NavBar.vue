<script setup>
import { useRouter } from 'vue-router'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  title: { type: String, default: '' },
  back: { type: Boolean, default: true },
  transparent: { type: Boolean, default: false }
})

const router = useRouter()

function goBack() {
  if (window.history.length > 1) router.back()
  else router.push('/')
}
</script>

<template>
  <header class="navbar" :class="{ 'navbar--transparent': props.transparent }">
    <button v-if="props.back" class="navbar__btn pressable" @click="goBack">
      <AppIcon name="back" :size="20" />
    </button>
    <div v-else class="navbar__btn" />
    <h1 class="navbar__title clamp-1">{{ props.title }}</h1>
    <div class="navbar__right">
      <slot name="right" />
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  height: 48px;
  padding: 0 6px;
  background: var(--surface-card);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-light);
}

.navbar--transparent {
  background: transparent;
  border-bottom: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

.navbar__btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-main);
  flex-shrink: 0;
}

.navbar__title {
  flex: 1;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
}

.navbar__right {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
</style>
