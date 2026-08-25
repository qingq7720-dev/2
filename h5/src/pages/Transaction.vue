<script setup>
import { computed } from 'vue'
import { store } from '../store.js'
import NavBar from '../components/NavBar.vue'
import AppIcon from '../components/AppIcon.vue'

const items = computed(() => store.transactions)

function fmtTime(ts) {
  const d = new Date(ts)
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const KIND_META = {
  vip: { icon: 'crown', label: 'VIP Purchase' },
  coins: { icon: 'coin', label: 'Coins Purchase' },
  unlock: { icon: 'lock', label: 'Chapter Unlock' }
}
</script>

<template>
  <div class="page tx">
    <NavBar title="Transaction History" />

    <div v-if="items.length" class="tx__list">
      <div v-for="t in items" :key="t.id" class="tx__row">
        <span class="tx__icon" :class="`tx__icon--${t.kind}`">
          <AppIcon :name="KIND_META[t.kind]?.icon || 'doc'" :size="17" />
        </span>
        <div class="tx__info">
          <h3 class="clamp-1">{{ t.label }}</h3>
          <p>{{ KIND_META[t.kind]?.label || 'Transaction' }} · {{ fmtTime(t.time) }}</p>
        </div>
        <div class="tx__amount">
          <strong v-if="t.kind === 'unlock'" class="tx__spent">{{ t.coins }} Coins</strong>
          <strong v-else class="tx__paid">-${{ t.amount }}</strong>
          <span v-if="t.kind === 'coins'" class="tx__gain">+{{ t.coins.toLocaleString() }} Coins</span>
        </div>
      </div>
    </div>

    <div v-else class="tx__empty">
      <AppIcon name="doc" :size="42" />
      <p>No transactions yet</p>
    </div>
  </div>
</template>

<style scoped>
.tx__list {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tx__row {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: 13px 14px;
  box-shadow: var(--shadow-xs);
}

.tx__icon {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #fff;
}

.tx__icon--vip {
  background: linear-gradient(135deg, var(--recharge-vip-from), var(--recharge-vip-to));
}

.tx__icon--coins {
  background: linear-gradient(135deg, #fbbf24, #d97706);
}

.tx__icon--unlock {
  background: var(--primary-gradient);
}

.tx__info {
  flex: 1;
  min-width: 0;
}

.tx__info h3 {
  font-size: 13.5px;
  font-weight: 600;
}

.tx__info p {
  margin-top: 2px;
  font-size: 11px;
  color: var(--text-secondary);
}

.tx__amount {
  flex-shrink: 0;
  text-align: right;
  display: flex;
  flex-direction: column;
}

.tx__paid {
  font-size: 14px;
  font-weight: 700;
}

.tx__spent {
  font-size: 13px;
  font-weight: 700;
  color: var(--hot-color);
}

.tx__gain {
  font-size: 10.5px;
  color: var(--recharge-bonus);
  font-weight: 600;
}

.tx__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 70px 0;
  color: var(--tab-inactive);
}

.tx__empty p {
  font-size: 13px;
  color: var(--text-secondary);
}
</style>
