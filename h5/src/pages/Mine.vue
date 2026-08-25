<script setup>
import { useRouter } from 'vue-router'
import { store } from '../store.js'
import { toast } from '../toast.js'
import AppIcon from '../components/AppIcon.vue'

const router = useRouter()

const menu = [
  { icon: 'history', label: 'Reading History', action: () => router.push('/history') },
  { icon: 'doc', label: 'Transaction History', action: () => router.push('/transaction') },
  { icon: 'lock', label: 'Chapters Unlocked', action: () => router.push('/unlocked') },
  { icon: 'mail', label: 'Contact us', action: () => router.push('/feedback') },
  { icon: 'settings', label: 'Setting', action: () => router.push('/settings') },
  { icon: 'share', label: 'Add to Home Screen', action: () => toast('Use your browser menu to add to Home Screen') }
]

const SITE_THEMES = [
  { key: 'default', color: '#ca279e' },
  { key: 'velvet', color: '#dc739e' },
  { key: 'pulse', color: '#ee806a' },
  { key: 'storyfolios', color: '#2563eb' }
]
</script>

<template>
  <div class="page page--tab mine">
    <!-- Profile header -->
    <header class="mine__head">
      <div class="mine__avatar">{{ store.user.name[0].toUpperCase() }}</div>
      <div class="mine__id-wrap">
        <h1>{{ store.user.name }}</h1>
        <p>ID: {{ store.user.id }}</p>
      </div>
      <button
        v-if="!store.user.loggedIn"
        class="mine__login pressable"
        @click="router.push('/login')"
      >
        Log in
      </button>
    </header>

    <!-- Wallet card -->
    <section class="mine__wallet">
      <div class="mine__wallet-head">
        <span class="mine__wallet-title">
          <AppIcon name="wallet" :size="17" />
          My Wallet
        </span>
        <button class="mine__topup pressable" @click="router.push('/vip')">Top up</button>
      </div>
      <div class="mine__wallet-body">
        <div class="mine__wallet-item">
          <strong>{{ store.coins }}</strong>
          <span>Coins</span>
        </div>
        <div class="mine__wallet-item">
          <strong>{{ store.bonus }}</strong>
          <span>Bonus</span>
        </div>
      </div>
    </section>

    <!-- VIP banner -->
    <section class="mine__vip pressable" @click="router.push('/vip')">
      <div class="mine__vip-left">
        <AppIcon name="crown" :size="22" class="mine__vip-crown" />
        <div>
          <h2>Become VIP</h2>
          <p>Unlock all chapters &amp; read without limits</p>
        </div>
      </div>
      <span class="mine__vip-cta">GO</span>
    </section>

    <!-- Menu -->
    <section class="mine__menu">
      <button
        v-for="item in menu"
        :key="item.label"
        class="mine__menu-item pressable"
        @click="item.action()"
      >
        <AppIcon :name="item.icon" :size="19" class="mine__menu-icon" />
        <span>{{ item.label }}</span>
        <AppIcon name="chevron" :size="15" class="mine__menu-arrow" />
      </button>
    </section>

    <!-- Floating theme chip -->
    <div class="mine__theme-chip">
      <span class="mine__theme-label">Theme</span>
      <button
        v-for="t in SITE_THEMES"
        :key="t.key"
        class="mine__theme-dot"
        :class="{ 'mine__theme-dot--active': store.siteTheme === t.key }"
        :style="{ background: t.color }"
        @click="store.siteTheme = t.key"
      />
    </div>
  </div>
</template>

<style scoped>
.mine__head {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 30px 16px 18px;
}

.mine__avatar {
  width: 62px;
  height: 62px;
  border-radius: 50%;
  background: var(--primary-gradient);
  color: #fff;
  font-size: 26px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-soft);
  flex-shrink: 0;
}

.mine__id-wrap {
  flex: 1;
  min-width: 0;
}

.mine__id-wrap h1 {
  font-size: 19px;
  font-weight: 700;
}

.mine__id-wrap p {
  margin-top: 2px;
  font-size: 12px;
  color: var(--text-secondary);
}

.mine__login {
  height: 34px;
  padding: 0 18px;
  border-radius: var(--radius-round);
  background: var(--primary-gradient);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  flex-shrink: 0;
}

.mine__wallet {
  margin: 0 16px;
  background: var(--bg-secondary);
  border-radius: var(--radius-xl);
  padding: 14px 16px;
  box-shadow: var(--shadow-xs);
}

.mine__wallet-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.mine__wallet-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
}

.mine__topup {
  height: 30px;
  padding: 0 16px;
  border-radius: var(--radius-round);
  background: var(--primary-gradient);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

.mine__wallet-body {
  display: flex;
  margin-top: 12px;
}

.mine__wallet-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.mine__wallet-item strong {
  font-size: 20px;
  font-weight: 800;
}

.mine__wallet-item span {
  font-size: 11px;
  color: var(--text-secondary);
}

.mine__vip {
  margin: 14px 16px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 16px;
  border-radius: var(--radius-xl);
  background: linear-gradient(to right, var(--recharge-vip-from), var(--recharge-vip-to));
  color: var(--recharge-vip-text);
  box-shadow: var(--shadow-soft);
  cursor: pointer;
}

.mine__vip-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.mine__vip-crown {
  color: var(--recharge-gold);
}

.mine__vip h2 {
  font-size: 15px;
  font-weight: 700;
  color: var(--recharge-gold);
}

.mine__vip p {
  margin-top: 1px;
  font-size: 11px;
  opacity: .8;
}

.mine__vip-cta {
  flex-shrink: 0;
  height: 28px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  border-radius: var(--radius-round);
  background: var(--recharge-gold);
  color: var(--recharge-vip-from);
  font-size: 12px;
  font-weight: 800;
}

.mine__menu {
  margin: 14px 16px 0;
  background: var(--bg-secondary);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xs);
  overflow: hidden;
}

.mine__menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 15px 16px;
  font-size: 14px;
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}

.mine__menu-item:last-child {
  border-bottom: none;
}

.mine__menu-icon {
  color: var(--primary-color);
  flex-shrink: 0;
}

.mine__menu-item span {
  flex: 1;
}

.mine__menu-arrow {
  color: var(--tab-inactive);
  flex-shrink: 0;
}

.mine__theme-chip {
  position: fixed;
  right: 12px;
  bottom: 84px;
  z-index: 45;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 8px 12px;
  border-radius: var(--radius-round);
  background: var(--surface-card);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: var(--shadow-soft);
  border: 1px solid var(--border-light);
}

.mine__theme-label {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-secondary);
}

.mine__theme-dot {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid transparent;
  transition: transform .15s ease;
}

.mine__theme-dot--active {
  border-color: var(--text-main);
  transform: scale(1.15);
}
</style>
