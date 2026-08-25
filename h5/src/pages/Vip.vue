<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { VIP_PACKS, COIN_PACKS, getPack } from '../data/mock.js'
import { store, purchasePack } from '../store.js'
import NavBar from '../components/NavBar.vue'
import AppIcon from '../components/AppIcon.vue'

const router = useRouter()

const selectedPack = computed(() => getPack(store.selectedPackId) || VIP_PACKS[0])

const tips = [
  'a. Coins and Bonus never expire and can be used on all books.',
  'b. VIP unlocks every locked chapter during the validity period.',
  'c. Bonus coins are consumed before paid coins.',
  'd. Payments are processed securely by our payment partners.',
  'e. For any purchase issue, contact us via Mine > Contact us.'
]

function subscribe() {
  const pack = selectedPack.value
  purchasePack(pack)
  router.push({ path: '/pay/return', query: { status: 'success', pack: pack.id } })
}
</script>

<template>
  <div class="page vip">
    <NavBar title="Top up" />

    <!-- Wallet -->
    <section class="vip__wallet">
      <div class="vip__wallet-item">
        <AppIcon name="coin" :size="18" class="vip__coin-icon" />
        <strong>{{ store.coins }}</strong>
        <span>Coins</span>
      </div>
      <div class="vip__wallet-item">
        <AppIcon name="coin" :size="18" class="vip__coin-icon vip__coin-icon--bonus" />
        <strong>{{ store.bonus }}</strong>
        <span>Bonus</span>
      </div>
    </section>

    <!-- VIP packs -->
    <section class="vip__section">
      <h2>VIP Membership</h2>
      <div class="vip__grid">
        <button
          v-for="pack in VIP_PACKS"
          :key="pack.id"
          class="vip__card"
          :class="{ 'vip__card--active': store.selectedPackId === pack.id }"
          @click="store.selectedPackId = pack.id"
        >
          <span
            v-if="pack.badge"
            class="vip__badge"
            :class="{ 'vip__badge--best': pack.badge === 'Best' }"
          >
            {{ pack.badge }}
          </span>
          <span v-if="pack.firstTime" class="vip__offer">FIRST-TIME OFFER</span>
          <AppIcon name="crown" :size="20" class="vip__crown" />
          <strong class="vip__name">{{ pack.name }}</strong>
          <span class="vip__duration">{{ pack.duration }}</span>
          <span class="vip__price">${{ pack.price }}</span>
          <s class="vip__original">${{ pack.original }}</s>
        </button>
      </div>
    </section>

    <!-- Coin packs -->
    <section class="vip__section">
      <h2>Coins</h2>
      <div class="vip__grid">
        <button
          v-for="pack in COIN_PACKS"
          :key="pack.id"
          class="vip__coin-card"
          :class="{ 'vip__coin-card--active': store.selectedPackId === pack.id }"
          @click="store.selectedPackId = pack.id"
        >
          <span class="vip__extra">{{ pack.extra }}</span>
          <strong class="vip__coins">
            <AppIcon name="coin" :size="16" class="vip__coin-icon" />
            {{ pack.coins.toLocaleString() }}
          </strong>
          <span class="vip__bonus">+{{ pack.bonus.toLocaleString() }} Bonus</span>
          <span class="vip__coin-price">${{ pack.price }}</span>
        </button>
      </div>
    </section>

    <!-- Tips -->
    <section class="vip__tips">
      <h3>Tips</h3>
      <p v-for="tip in tips" :key="tip">{{ tip }}</p>
    </section>

    <!-- Fixed footer -->
    <footer class="vip__footer">
      <div class="vip__channels">
        <button
          class="vip__channel"
          :class="{ 'vip__channel--active': store.payChannel === 'paypal' }"
          @click="store.payChannel = 'paypal'"
        >
          <span class="vip__channel-logo vip__channel-logo--pp">P</span>
          PayPal
        </button>
        <button
          class="vip__channel"
          :class="{ 'vip__channel--active': store.payChannel === 'airwallex' }"
          @click="store.payChannel = 'airwallex'"
        >
          <span class="vip__channel-logo vip__channel-logo--aw">A</span>
          Airwallex
        </button>
      </div>
      <button class="vip__subscribe pressable" @click="subscribe">
        {{ selectedPack.type === 'vip' ? 'Subscribe' : 'Buy Now' }} · ${{ selectedPack.price }}
      </button>
    </footer>
  </div>
</template>

<style scoped>
.vip {
  padding-bottom: 150px;
}

.vip__wallet {
  display: flex;
  gap: 12px;
  margin: 12px 16px 0;
  background: var(--bg-secondary);
  border-radius: var(--radius-xl);
  padding: 14px 16px;
  box-shadow: var(--shadow-xs);
}

.vip__wallet-item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
}

.vip__wallet-item strong {
  font-size: 18px;
  font-weight: 800;
}

.vip__wallet-item span {
  font-size: 12px;
  color: var(--text-secondary);
}

.vip__coin-icon {
  color: var(--recharge-coin-icon);
}

.vip__coin-icon--bonus {
  opacity: .6;
}

.vip__section {
  margin: 18px 16px 0;
}

.vip__section h2 {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 12px;
}

.vip__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

/* VIP dark card */
.vip__card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 20px 10px 14px;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--recharge-vip-from), var(--recharge-vip-to));
  color: var(--recharge-vip-text);
  border: 2px solid transparent;
  overflow: visible;
}

.vip__card--active {
  border-color: var(--recharge-gold);
  box-shadow: var(--shadow-soft);
}

.vip__badge {
  position: absolute;
  top: -9px;
  right: 10px;
  background: var(--recharge-badge);
  color: #fff;
  font-size: 10px;
  font-weight: 800;
  padding: 2px 9px;
  border-radius: var(--radius-round);
}

.vip__badge--best {
  background: linear-gradient(to right, var(--recharge-badge-best-from), var(--recharge-badge-best-to));
}

.vip__offer {
  position: absolute;
  top: -9px;
  left: 10px;
  background: linear-gradient(to right, var(--recharge-offer-from), var(--recharge-offer-to));
  color: #7c2d12;
  font-size: 9px;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: var(--radius-round);
  letter-spacing: .3px;
}

.vip__crown {
  color: var(--recharge-gold);
}

.vip__name {
  font-size: 15px;
  font-weight: 800;
  color: var(--recharge-gold);
}

.vip__duration {
  font-size: 11px;
  opacity: .75;
}

.vip__price {
  margin-top: 6px;
  font-size: 20px;
  font-weight: 800;
}

.vip__original {
  font-size: 11px;
  opacity: .55;
}

/* Coin light card */
.vip__coin-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 20px 10px 14px;
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
  border: 2px solid var(--border-color);
  overflow: visible;
}

.vip__coin-card--active {
  border-color: var(--primary-color);
  background: var(--recharge-coin-selected-bg);
}

.vip__extra {
  position: absolute;
  top: -9px;
  right: 10px;
  background: var(--recharge-badge);
  color: #fff;
  font-size: 10px;
  font-weight: 800;
  padding: 2px 9px;
  border-radius: var(--radius-round);
}

.vip__coins {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 17px;
  font-weight: 800;
}

.vip__bonus {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--recharge-bonus);
}

.vip__coin-price {
  margin-top: 6px;
  font-size: 17px;
  font-weight: 800;
}

/* Tips */
.vip__tips {
  margin: 20px 16px 0;
}

.vip__tips h3 {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 6px;
}

.vip__tips p {
  font-size: 11.5px;
  color: var(--text-secondary);
  line-height: 1.7;
}

/* Footer */
.vip__footer {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 600px;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  padding: 10px 16px calc(12px + env(safe-area-inset-bottom));
  z-index: 50;
}

.vip__channels {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}

.vip__channel {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  border-radius: var(--radius-lg);
  border: 1.5px solid var(--border-color);
  font-size: 13px;
  font-weight: 600;
  background: var(--bg-secondary);
}

.vip__channel--active {
  border-color: var(--recharge-channel-active-border);
  background: var(--recharge-coin-selected-bg);
}

.vip__channel-logo {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 11px;
  font-weight: 800;
}

.vip__channel-logo--pp {
  background: #003087;
}

.vip__channel-logo--aw {
  background: #ff4f00;
}

.vip__subscribe {
  width: 100%;
  height: 48px;
  border-radius: var(--radius-round);
  background: linear-gradient(to right, var(--recharge-pay-from), var(--recharge-pay-to));
  color: var(--recharge-pay-text);
  font-size: 16px;
  font-weight: 800;
  box-shadow: var(--shadow-soft);
}
</style>
