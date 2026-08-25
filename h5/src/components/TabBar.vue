<script setup>
import { useRoute } from 'vue-router'
import AppIcon from './AppIcon.vue'

const route = useRoute()

const tabs = [
  { name: 'home', to: '/', label: 'Home', icon: 'home' },
  { name: 'shelf', to: '/shelf', label: 'Bookshelf', icon: 'shelf' },
  { name: 'mine', to: '/mine', label: 'My', icon: 'user' }
]
</script>

<template>
  <nav class="tabbar">
    <router-link
      v-for="tab in tabs"
      :key="tab.name"
      :to="tab.to"
      class="tabbar__item pressable"
      :class="{ 'tabbar__item--active': route.name === tab.name }"
    >
      <AppIcon :name="tab.icon" :size="22" />
      <span>{{ tab.label }}</span>
    </router-link>
  </nav>
</template>

<style scoped>
.tabbar {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 600px;
  height: 60px;
  display: flex;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  z-index: 50;
  padding-bottom: env(safe-area-inset-bottom);
}

.tabbar__item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-size: 11px;
  color: var(--tabbar-inactive);
}

.tabbar__item--active {
  color: var(--primary-color);
  font-weight: 600;
}
</style>
