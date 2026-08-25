<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getChapter, getBook, getBookChapters, COIN_PACKS } from '../data/mock.js'
import {
  store,
  recordHistory,
  isUnlocked,
  unlockChapter,
  purchasePack
} from '../store.js'
import { toast } from '../toast.js'
import AppIcon from '../components/AppIcon.vue'

const route = useRoute()
const router = useRouter()

const chapter = computed(() => getChapter(route.params.chapterId))
const book = computed(() => (chapter.value ? getBook(chapter.value.bookId) : null))
const chapters = computed(() => (book.value ? getBookChapters(book.value.id) : []))

const chromeVisible = ref(false)
const settingsVisible = ref(false)
const catalogueVisible = ref(false)
const selectedCoinPack = ref(COIN_PACKS[0].id)

const READER_THEMES = [
  { key: 'paper', label: 'Paper', bg: '#f5efdf', text: '#3d3427' },
  { key: 'white', label: 'White', bg: '#ffffff', text: '#1b2433' },
  { key: 'green', label: 'Green', bg: '#e3efdc', text: '#2c3a2a' },
  { key: 'grey', label: 'Grey', bg: '#e8eaee', text: '#333a45' },
  { key: 'dark', label: 'Dark', bg: '#181a1f', text: '#b8bcc4' }
]

const activeTheme = computed(
  () => READER_THEMES.find((t) => t.key === store.readerTheme) || READER_THEMES[0]
)

const unlocked = computed(() => (chapter.value ? isUnlocked(chapter.value.id) : true))

const prevChapter = computed(() => {
  if (!chapter.value) return null
  return chapters.value.find((c) => c.number === chapter.value.number - 1) || null
})

const nextChapter = computed(() => {
  if (!chapter.value) return null
  return chapters.value.find((c) => c.number === chapter.value.number + 1) || null
})

const walletTotal = computed(() => store.coins + store.bonus)
const canAfford = computed(() => chapter.value && walletTotal.value >= chapter.value.price)

function enterChapter() {
  if (!chapter.value) return
  if (
    chapter.value.locked &&
    !isUnlocked(chapter.value.id) &&
    store.autoUnlock &&
    canAfford.value
  ) {
    unlockChapter(chapter.value.id)
    toast(`Auto-unlocked for ${chapter.value.price} coins`)
  }
  if (isUnlocked(chapter.value.id)) recordHistory(chapter.value.id)
}

watch(() => route.params.chapterId, enterChapter, { immediate: true })

function toggleChrome() {
  if (settingsVisible.value) {
    settingsVisible.value = false
    return
  }
  chromeVisible.value = !chromeVisible.value
}

function goChapter(ch) {
  if (!ch) return
  catalogueVisible.value = false
  settingsVisible.value = false
  router.replace(`/read/${ch.id}`)
}

function doUnlock() {
  if (unlockChapter(chapter.value.id)) {
    toast('Chapter unlocked')
    recordHistory(chapter.value.id)
  } else {
    toast('Not enough coins')
  }
}

function payAndUnlock() {
  const pack = COIN_PACKS.find((p) => p.id === selectedCoinPack.value)
  purchasePack(pack)
  toast(`Purchased ${pack.coins + pack.bonus} coins (mock)`)
  if (store.autoUnlock) doUnlock()
}

function backToBook() {
  router.push(`/book/${book.value.id}`)
}
</script>

<template>
  <div
    v-if="chapter && book"
    class="reader"
    :style="{ background: activeTheme.bg, color: activeTheme.text }"
  >
    <!-- Top chrome -->
    <transition name="drop">
      <header v-if="chromeVisible" class="reader__top">
        <button class="reader__top-btn pressable" @click="backToBook">
          <AppIcon name="back" :size="20" />
        </button>
        <span class="clamp-1 reader__top-title">{{ book.title }}</span>
        <div class="reader__top-btn" />
      </header>
    </transition>

    <!-- Body -->
    <main class="reader__body" @click="toggleChrome">
      <h1 class="reader__chapter-title" :style="{ fontSize: store.fontSize + 3 + 'px' }">
        {{ chapter.title }}
      </h1>

      <template v-if="unlocked">
        <p
          v-for="(p, i) in chapter.paragraphs"
          :key="i"
          class="reader__para"
          :style="{ fontSize: store.fontSize + 'px' }"
        >
          {{ p }}
        </p>
        <p class="reader__end">— End of chapter —</p>
      </template>

      <!-- Locked: blurred preview + paywall -->
      <template v-else>
        <div class="reader__locked-preview">
          <p
            v-for="(p, i) in chapter.paragraphs.slice(0, 2)"
            :key="i"
            class="reader__para"
            :style="{ fontSize: store.fontSize + 'px' }"
          >
            {{ p }}
          </p>
          <div class="reader__fadeout" :style="{ background: `linear-gradient(transparent, ${activeTheme.bg})` }" />
        </div>

        <div class="paywall" @click.stop>
          <div class="paywall__head">
            <AppIcon name="lock" :size="18" />
            <span>This chapter is locked</span>
          </div>

          <div class="paywall__row">
            <span>Price</span>
            <strong class="paywall__price">
              <AppIcon name="coin" :size="15" class="paywall__coin" />
              {{ chapter.price }} Coins
            </strong>
          </div>
          <div class="paywall__row">
            <span>My Wallet</span>
            <span class="paywall__wallet">
              {{ store.coins }} Coins · {{ store.bonus }} Bonus
            </span>
          </div>

          <label class="paywall__auto">
            <input v-model="store.autoUnlock" type="checkbox" />
            <span>Auto-unlock next locked chapter</span>
          </label>

          <button v-if="canAfford" class="paywall__unlock pressable" @click="doUnlock">
            Unlock Now
          </button>

          <template v-else>
            <p class="paywall__need">Not enough coins — top up to continue reading</p>
            <div class="paywall__packs">
              <button
                v-for="pack in COIN_PACKS"
                :key="pack.id"
                class="paywall__pack"
                :class="{ 'paywall__pack--active': selectedCoinPack === pack.id }"
                @click="selectedCoinPack = pack.id"
              >
                <span class="paywall__pack-extra">{{ pack.extra }}</span>
                <strong class="paywall__pack-coins">
                  <AppIcon name="coin" :size="14" class="paywall__coin" />
                  {{ pack.coins.toLocaleString() }}
                </strong>
                <span class="paywall__pack-bonus">+{{ pack.bonus.toLocaleString() }} Bonus</span>
                <span class="paywall__pack-price">${{ pack.price }}</span>
              </button>
            </div>
            <button class="paywall__pay pressable" @click="payAndUnlock">
              Pay & Unlock (mock)
            </button>
          </template>
        </div>
      </template>
    </main>

    <!-- Bottom chrome: prev / catalogue / next + settings entry -->
    <transition name="rise">
      <footer v-if="chromeVisible" class="reader__bottom">
        <div class="reader__navrow">
          <button
            class="reader__navbtn pressable"
            :disabled="!prevChapter"
            @click="goChapter(prevChapter)"
          >
            Prev
          </button>
          <button class="reader__navbtn pressable" @click="catalogueVisible = true">
            <AppIcon name="menu" :size="16" />
            Catalogue
          </button>
          <button class="reader__navbtn pressable" @click="settingsVisible = !settingsVisible">
            <AppIcon name="settings" :size="16" />
            Aa
          </button>
          <button
            class="reader__navbtn pressable"
            :disabled="!nextChapter"
            @click="goChapter(nextChapter)"
          >
            Next
          </button>
        </div>

        <!-- Settings panel -->
        <div v-if="settingsVisible" class="reader__settings">
          <div class="reader__setting-row">
            <span class="reader__setting-label">Font Size</span>
            <div class="reader__font-controls">
              <button
                class="reader__font-btn pressable"
                @click="store.fontSize = Math.max(13, store.fontSize - 1)"
              >
                A-
              </button>
              <span class="reader__font-val">{{ store.fontSize }}</span>
              <button
                class="reader__font-btn pressable"
                @click="store.fontSize = Math.min(26, store.fontSize + 1)"
              >
                A+
              </button>
              <button class="reader__font-default pressable" @click="store.fontSize = 17">
                Default
              </button>
            </div>
          </div>
          <div class="reader__setting-row">
            <span class="reader__setting-label">Theme</span>
            <div class="reader__themes">
              <button
                v-for="t in READER_THEMES"
                :key="t.key"
                class="reader__theme-circle"
                :class="{ 'reader__theme-circle--active': store.readerTheme === t.key }"
                :style="{ background: t.bg, color: t.text }"
                @click="store.readerTheme = t.key"
              >
                A
              </button>
            </div>
          </div>
        </div>
      </footer>
    </transition>

    <!-- Catalogue drawer -->
    <transition name="fade">
      <div
        v-if="catalogueVisible"
        class="reader__drawer-mask"
        @click="catalogueVisible = false"
      />
    </transition>
    <transition name="slide">
      <aside v-if="catalogueVisible" class="reader__drawer">
        <h2 class="clamp-1">{{ book.title }}</h2>
        <p class="reader__drawer-sub">{{ chapters.length }} chapters · {{ book.status }}</p>
        <ul class="reader__drawer-list">
          <li
            v-for="ch in chapters"
            :key="ch.id"
            class="reader__drawer-item"
            :class="{ 'reader__drawer-item--current': ch.id === chapter.id }"
            @click="goChapter(ch)"
          >
            <span class="clamp-1">{{ ch.title }}</span>
            <AppIcon
              v-if="ch.locked && !isUnlocked(ch.id)"
              name="lock"
              :size="13"
              class="reader__drawer-lock"
            />
          </li>
        </ul>
      </aside>
    </transition>
  </div>
</template>

<style scoped>
.reader {
  min-height: 100vh;
  transition: background .25s ease, color .25s ease;
}

.reader__top {
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 600px;
  height: 48px;
  display: flex;
  align-items: center;
  padding: 0 6px;
  background: rgba(24, 26, 31, .92);
  color: #fff;
  z-index: 60;
}

.reader__top-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.reader__top-title {
  flex: 1;
  text-align: center;
  font-size: 15px;
  font-weight: 600;
}

.reader__body {
  padding: 26px 20px 90px;
  min-height: 100vh;
}

.reader__chapter-title {
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: 20px;
}

.reader__para {
  line-height: 1.9;
  margin-bottom: 16px;
  text-indent: 0;
}

.reader__end {
  text-align: center;
  opacity: .5;
  font-size: 12px;
  margin-top: 28px;
}

.reader__locked-preview {
  position: relative;
  max-height: 180px;
  overflow: hidden;
  filter: blur(2px);
}

.reader__fadeout {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 110px;
}

/* Paywall */
.paywall {
  margin-top: 18px;
  background: var(--bg-secondary);
  color: var(--text-main);
  border-radius: var(--radius-xl);
  padding: 18px 16px;
  box-shadow: var(--shadow-soft);
}

.paywall__head {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 14px;
}

.paywall__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: var(--text-secondary);
  padding: 6px 0;
}

.paywall__price {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--text-main);
  font-size: 15px;
}

.paywall__coin {
  color: var(--recharge-coin-icon);
}

.paywall__wallet {
  color: var(--text-main);
  font-weight: 600;
}

.paywall__auto {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-secondary);
  margin: 10px 0 14px;
}

.paywall__auto input {
  accent-color: var(--primary-color);
  width: 15px;
  height: 15px;
}

.paywall__unlock {
  width: 100%;
  height: 44px;
  border-radius: var(--radius-round);
  background: var(--primary-gradient);
  color: #fff;
  font-size: 15px;
  font-weight: 700;
}

.paywall__need {
  font-size: 12px;
  color: var(--hot-color);
  margin-bottom: 10px;
}

.paywall__packs {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 12px;
}

.paywall__pack {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 14px 8px 10px;
  border-radius: var(--radius-lg);
  border: 1.5px solid var(--border-color);
  background: var(--bg-secondary);
}

.paywall__pack--active {
  border-color: var(--primary-color);
  background: var(--recharge-coin-selected-bg);
}

.paywall__pack-extra {
  position: absolute;
  top: -8px;
  right: 8px;
  background: var(--recharge-badge);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: var(--radius-round);
}

.paywall__pack-coins {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 15px;
  font-weight: 800;
}

.paywall__pack-bonus {
  font-size: 11px;
  color: var(--recharge-bonus);
  font-weight: 600;
}

.paywall__pack-price {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 3px;
}

.paywall__pay {
  width: 100%;
  height: 44px;
  border-radius: var(--radius-round);
  background: linear-gradient(to right, var(--recharge-pay-from), var(--recharge-pay-to));
  color: var(--recharge-pay-text);
  font-size: 15px;
  font-weight: 700;
}

/* Bottom chrome */
.reader__bottom {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 600px;
  background: rgba(24, 26, 31, .94);
  color: #e5e7eb;
  z-index: 60;
  padding-bottom: env(safe-area-inset-bottom);
}

.reader__navrow {
  display: flex;
  align-items: center;
}

.reader__navbtn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 52px;
  font-size: 13px;
  color: #e5e7eb;
}

.reader__navbtn:disabled {
  opacity: .35;
}

.reader__settings {
  border-top: 1px solid rgba(255, 255, 255, .1);
  padding: 14px 16px 18px;
}

.reader__setting-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px 0;
}

.reader__setting-label {
  flex: 0 0 66px;
  font-size: 12px;
  color: #9ca3af;
}

.reader__font-controls {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
}

.reader__font-btn {
  width: 56px;
  height: 32px;
  border-radius: var(--radius-round);
  border: 1px solid rgba(255, 255, 255, .2);
  font-size: 13px;
  font-weight: 700;
  color: #e5e7eb;
}

.reader__font-val {
  min-width: 26px;
  text-align: center;
  font-size: 14px;
  font-weight: 700;
}

.reader__font-default {
  height: 32px;
  padding: 0 14px;
  border-radius: var(--radius-round);
  border: 1px solid rgba(255, 255, 255, .2);
  font-size: 12px;
  color: #e5e7eb;
}

.reader__themes {
  flex: 1;
  display: flex;
  gap: 12px;
}

.reader__theme-circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 2px solid transparent;
  font-size: 14px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, .18);
}

.reader__theme-circle--active {
  border-color: var(--primary-color);
}

/* Catalogue drawer */
.reader__drawer-mask {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, .5);
  z-index: 70;
}

.reader__drawer {
  position: fixed;
  top: 0;
  bottom: 0;
  left: max(0px, calc(50% - 300px));
  width: 78%;
  max-width: 320px;
  background: var(--bg-secondary);
  color: var(--text-main);
  z-index: 71;
  padding: 20px 16px;
  overflow-y: auto;
}

.reader__drawer h2 {
  font-size: 16px;
  font-weight: 700;
}

.reader__drawer-sub {
  font-size: 11px;
  color: var(--text-secondary);
  margin: 4px 0 12px;
}

.reader__drawer-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 0;
  font-size: 13px;
  border-bottom: 1px solid var(--border-color);
  cursor: pointer;
}

.reader__drawer-item--current {
  color: var(--primary-color);
  font-weight: 700;
}

.reader__drawer-lock {
  color: var(--tab-inactive);
  flex-shrink: 0;
}

/* transitions */
.drop-enter-active,
.drop-leave-active,
.rise-enter-active,
.rise-leave-active {
  transition: transform .22s ease, opacity .22s ease;
}

.drop-enter-from,
.drop-leave-to {
  transform: translateX(-50%) translateY(-100%);
  opacity: 0;
}

.rise-enter-from,
.rise-leave-to {
  transform: translateX(-50%) translateY(100%);
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform .24s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-105%);
}
</style>
