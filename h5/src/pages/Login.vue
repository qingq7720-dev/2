<script setup>
import { useRouter } from 'vue-router'
import { login } from '../store.js'
import { toast } from '../toast.js'
import NavBar from '../components/NavBar.vue'
import AppIcon from '../components/AppIcon.vue'

const router = useRouter()

function loginWithGoogle() {
  login('Dana Reader')
  toast('Signed in as Dana Reader (mock)')
  if (window.history.length > 1) router.back()
  else router.push('/mine')
}
</script>

<template>
  <div class="page login">
    <NavBar title="" transparent />

    <div class="login__body">
      <div class="login__logo">D</div>
      <h1>Welcome back</h1>
      <p class="login__sub">Sign in to sync your bookshelf, coins and reading progress.</p>

      <button class="login__google pressable" @click="loginWithGoogle">
        <AppIcon name="google" :size="18" />
        Continue with Google
      </button>

      <p class="login__terms">
        By continuing you agree to our
        <router-link to="/agreement">User Agreement</router-link>
        and
        <router-link to="/privacy">Privacy Policy</router-link>.
      </p>
    </div>
  </div>
</template>

<style scoped>
.login__body {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 56px 32px 0;
  text-align: center;
}

.login__logo {
  width: 84px;
  height: 84px;
  border-radius: 26px;
  background: var(--primary-gradient);
  color: #fff;
  font-size: 42px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-soft);
}

.login__body h1 {
  margin-top: 22px;
  font-size: 24px;
  font-weight: 800;
}

.login__sub {
  margin-top: 8px;
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.login__google {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  max-width: 320px;
  height: 48px;
  margin-top: 36px;
  border-radius: var(--radius-round);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-xs);
  font-size: 15px;
  font-weight: 600;
}

.login__terms {
  margin-top: 22px;
  font-size: 11px;
  color: var(--tab-inactive);
  line-height: 1.7;
}

.login__terms a {
  color: var(--primary-color);
  text-decoration: underline;
}
</style>
