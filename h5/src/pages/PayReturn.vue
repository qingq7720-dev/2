<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getPack } from '../data/mock.js'
import NavBar from '../components/NavBar.vue'

const route = useRoute()
const router = useRouter()

const status = computed(() => {
  const s = String(route.query.status || 'processing')
  return ['success', 'processing', 'declined'].includes(s) ? s : 'processing'
})

const pack = computed(() => (route.query.pack ? getPack(String(route.query.pack)) : null))

const meta = computed(() => {
  switch (status.value) {
    case 'success':
      return {
        icon: '✓',
        cls: 'ok',
        title: 'Payment Successful',
        desc: 'Your purchase has been credited to your account.'
      }
    case 'declined':
      return {
        icon: '✕',
        cls: 'bad',
        title: 'Payment Declined',
        desc: 'The payment was not completed. No charge was made.'
      }
    default:
      return {
        icon: '⟳',
        cls: 'wait',
        title: 'Payment Processing',
        desc: 'We are confirming your payment. This may take a few moments.'
      }
  }
})

function setStatus(s) {
  router.replace({ path: '/pay/return', query: { ...route.query, status: s } })
}
</script>

<template>
  <div class="page payreturn">
    <NavBar title="Payment Result" />

    <div class="payreturn__body">
      <div class="payreturn__icon" :class="`payreturn__icon--${meta.cls}`">
        {{ meta.icon }}
      </div>
      <h1>{{ meta.title }}</h1>
      <p class="payreturn__desc">{{ meta.desc }}</p>

      <div v-if="pack" class="payreturn__pack">
        <span>Item</span>
        <strong>
          {{ pack.type === 'vip' ? pack.name : `${pack.coins.toLocaleString()} Coins + ${pack.bonus.toLocaleString()} Bonus` }}
        </strong>
        <span>Amount</span>
        <strong>${{ pack.price }}</strong>
      </div>

      <button class="payreturn__primary pressable" @click="router.push('/')">
        Back to Home
      </button>
      <button class="payreturn__secondary pressable" @click="router.push('/vip')">
        Back to Top up
      </button>

      <!-- Mock status toggle -->
      <div class="payreturn__mock">
        <span>Mock status:</span>
        <button
          v-for="s in ['success', 'processing', 'declined']"
          :key="s"
          class="payreturn__mock-btn"
          :class="{ 'payreturn__mock-btn--active': status === s }"
          @click="setStatus(s)"
        >
          {{ s }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.payreturn__body {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 46px 24px;
  text-align: center;
}

.payreturn__icon {
  width: 76px;
  height: 76px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 34px;
  font-weight: 800;
  color: #fff;
}

.payreturn__icon--ok {
  background: linear-gradient(135deg, #34d399, #059669);
}

.payreturn__icon--bad {
  background: linear-gradient(135deg, #f87171, #dc2626);
}

.payreturn__icon--wait {
  background: linear-gradient(135deg, #fbbf24, #d97706);
}

.payreturn__body h1 {
  margin-top: 18px;
  font-size: 20px;
  font-weight: 800;
}

.payreturn__desc {
  margin-top: 8px;
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.payreturn__pack {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 16px;
  width: 100%;
  max-width: 320px;
  margin-top: 22px;
  padding: 14px 16px;
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
  box-shadow: var(--shadow-xs);
  text-align: left;
  font-size: 13px;
}

.payreturn__pack span {
  color: var(--text-secondary);
}

.payreturn__primary {
  width: 100%;
  max-width: 320px;
  height: 46px;
  margin-top: 28px;
  border-radius: var(--radius-round);
  background: var(--primary-gradient);
  color: #fff;
  font-size: 15px;
  font-weight: 700;
}

.payreturn__secondary {
  width: 100%;
  max-width: 320px;
  height: 44px;
  margin-top: 10px;
  border-radius: var(--radius-round);
  border: 1px solid var(--border-color);
  background: var(--bg-secondary);
  font-size: 14px;
  font-weight: 600;
  color: var(--text-main);
}

.payreturn__mock {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 34px;
  font-size: 11px;
  color: var(--tab-inactive);
}

.payreturn__mock-btn {
  padding: 4px 10px;
  border-radius: var(--radius-round);
  border: 1px solid var(--border-color);
  font-size: 11px;
  color: var(--text-secondary);
}

.payreturn__mock-btn--active {
  border-color: var(--primary-color);
  color: var(--primary-color);
  font-weight: 700;
}
</style>
