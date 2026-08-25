<script setup>
import { useRouter } from 'vue-router'
import { store, logout } from '../store.js'
import { toast } from '../toast.js'
import NavBar from '../components/NavBar.vue'
import AppIcon from '../components/AppIcon.vue'

const router = useRouter()

const SITE_THEMES = [
  { key: 'default', label: 'Default', color: '#ca279e' },
  { key: 'velvet', label: 'Velvet', color: '#dc739e' },
  { key: 'pulse', label: 'Pulse', color: '#ee806a' },
  { key: 'storyfolios', label: 'Storyfolios', color: '#2563eb' }
]

const RECHARGE_THEMES = [
  { key: 'default', label: 'Dark Purple', color: '#3a2b6b' },
  { key: 'blue', label: 'Blue', color: '#1d4ed8' },
  { key: 'rose', label: 'Rose', color: '#be123c' }
]

function onLogout() {
  logout()
  toast('Logged out')
}
</script>

<template>
  <div class="page settings">
    <NavBar title="Setting" />

    <!-- Reading -->
    <section class="settings__group">
      <h2>Reading</h2>
      <div class="settings__card">
        <div class="settings__row">
          <span class="settings__label">Auto-unlock next chapter</span>
          <button
            class="settings__switch"
            :class="{ 'settings__switch--on': store.autoUnlock }"
            @click="store.autoUnlock = !store.autoUnlock"
          >
            <span class="settings__knob" />
          </button>
        </div>
      </div>
    </section>

    <!-- Appearance -->
    <section class="settings__group">
      <h2>Appearance</h2>
      <div class="settings__card">
        <div class="settings__row settings__row--col">
          <span class="settings__label">Theme</span>
          <div class="settings__swatches">
            <button
              v-for="t in SITE_THEMES"
              :key="t.key"
              class="settings__swatch"
              :class="{ 'settings__swatch--active': store.siteTheme === t.key }"
              @click="store.siteTheme = t.key"
            >
              <span class="settings__swatch-dot" :style="{ background: t.color }" />
              {{ t.label }}
            </button>
          </div>
        </div>
        <div class="settings__row settings__row--col">
          <span class="settings__label">Recharge template color</span>
          <div class="settings__swatches">
            <button
              v-for="t in RECHARGE_THEMES"
              :key="t.key"
              class="settings__swatch"
              :class="{ 'settings__swatch--active': store.rechargeTheme === t.key }"
              @click="store.rechargeTheme = t.key"
            >
              <span class="settings__swatch-dot" :style="{ background: t.color }" />
              {{ t.label }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Account -->
    <section class="settings__group">
      <h2>Account</h2>
      <div class="settings__card">
        <button class="settings__row pressable" @click="toast('No active subscription (mock)')">
          <span class="settings__label">Subscription Management</span>
          <AppIcon name="chevron" :size="15" class="settings__arrow" />
        </button>
        <button
          v-if="store.user.loggedIn"
          class="settings__row pressable"
          @click="onLogout"
        >
          <span class="settings__label settings__label--danger">Log out</span>
        </button>
      </div>
    </section>

    <!-- About -->
    <section class="settings__group">
      <h2>About</h2>
      <div class="settings__card">
        <button class="settings__row pressable" @click="router.push('/agreement')">
          <span class="settings__label">User Agreement</span>
          <AppIcon name="chevron" :size="15" class="settings__arrow" />
        </button>
        <button class="settings__row pressable" @click="router.push('/privacy')">
          <span class="settings__label">Privacy Policy</span>
          <AppIcon name="chevron" :size="15" class="settings__arrow" />
        </button>
        <button class="settings__row pressable" @click="router.push('/acceptable-use-policy')">
          <span class="settings__label">Acceptable Use Policy</span>
          <AppIcon name="chevron" :size="15" class="settings__arrow" />
        </button>
        <div class="settings__row">
          <span class="settings__label">Version</span>
          <span class="settings__value">1.0.0 (preview)</span>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.settings__group {
  padding: 14px 16px 0;
}

.settings__group h2 {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: .4px;
  margin-bottom: 8px;
}

.settings__card {
  background: var(--bg-secondary);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xs);
  overflow: hidden;
}

.settings__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 15px 16px;
  border-bottom: 1px solid var(--border-color);
  text-align: left;
}

.settings__row:last-child {
  border-bottom: none;
}

.settings__row--col {
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.settings__label {
  font-size: 14px;
}

.settings__label--danger {
  color: var(--hot-color);
}

.settings__value {
  font-size: 13px;
  color: var(--text-secondary);
}

.settings__arrow {
  color: var(--tab-inactive);
  flex-shrink: 0;
}

/* Switch */
.settings__switch {
  width: 46px;
  height: 27px;
  border-radius: var(--radius-round);
  background: #d6dae1;
  position: relative;
  transition: background .2s ease;
  flex-shrink: 0;
}

.settings__switch--on {
  background: var(--primary-color);
}

.settings__knob {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 21px;
  height: 21px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, .25);
  transition: transform .2s ease;
}

.settings__switch--on .settings__knob {
  transform: translateX(19px);
}

/* Swatches */
.settings__swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.settings__swatch {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: var(--radius-round);
  border: 1.5px solid var(--border-color);
  font-size: 12px;
  font-weight: 600;
  background: var(--bg-main);
}

.settings__swatch--active {
  border-color: var(--primary-color);
  color: var(--primary-color);
  background: var(--tag-bg);
}

.settings__swatch-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
}
</style>
