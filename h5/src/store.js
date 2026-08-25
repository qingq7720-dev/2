import { reactive, watch } from 'vue'
import { getChapter } from './data/mock.js'

const STORAGE_KEY = 'novelpreview-h5'

const defaults = {
  user: {
    loggedIn: false,
    name: 'Guest',
    id: '80231657'
  },
  coins: 200,
  bonus: 50,
  shelfIds: ['b2', 'b5'],
  // history: [{ chapterId, bookId, time }]
  history: [],
  unlockedChapterIds: [],
  // transactions: [{ id, label, amount, coins, time, kind }]
  transactions: [],
  searchHistory: [],
  autoUnlock: true,
  siteTheme: 'default', // default | velvet | pulse | storyfolios
  rechargeTheme: 'default', // default | blue | rose
  fontSize: 17,
  readerTheme: 'paper', // paper | white | green | grey | dark
  payChannel: 'paypal', // paypal | airwallex
  selectedPackId: 'vip-day'
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...defaults }
    const saved = JSON.parse(raw)
    return { ...defaults, ...saved, user: { ...defaults.user, ...(saved.user || {}) } }
  } catch {
    return { ...defaults }
  }
}

export const store = reactive(load())

watch(
  () => store,
  (val) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
    } catch {
      /* storage full or unavailable — preview keeps working in-memory */
    }
  },
  { deep: true }
)

// Apply theme attributes to <html> whenever they change
function applyThemes() {
  document.documentElement.setAttribute('data-site-theme', store.siteTheme)
  document.documentElement.setAttribute('data-recharge-theme', store.rechargeTheme)
}
applyThemes()
watch(() => [store.siteTheme, store.rechargeTheme], applyThemes)

// ---------------- actions ----------------

export function toggleShelf(bookId) {
  const i = store.shelfIds.indexOf(bookId)
  if (i >= 0) store.shelfIds.splice(i, 1)
  else store.shelfIds.unshift(bookId)
  return i < 0
}

export function inShelf(bookId) {
  return store.shelfIds.includes(bookId)
}

export function recordHistory(chapterId) {
  const ch = getChapter(chapterId)
  if (!ch) return
  store.history = store.history.filter((h) => h.bookId !== ch.bookId)
  store.history.unshift({ chapterId, bookId: ch.bookId, time: Date.now() })
  if (store.history.length > 50) store.history.length = 50
}

export function isUnlocked(chapterId) {
  const ch = getChapter(chapterId)
  if (!ch || !ch.locked) return true
  return store.unlockedChapterIds.includes(chapterId)
}

export function unlockChapter(chapterId) {
  const ch = getChapter(chapterId)
  if (!ch || isUnlocked(chapterId)) return true
  const total = store.coins + store.bonus
  if (total < ch.price) return false
  // spend bonus first
  const fromBonus = Math.min(store.bonus, ch.price)
  store.bonus -= fromBonus
  store.coins -= ch.price - fromBonus
  store.unlockedChapterIds.push(chapterId)
  store.transactions.unshift({
    id: 'tx' + Date.now(),
    kind: 'unlock',
    label: ch.title,
    amount: -ch.price,
    coins: -ch.price,
    time: Date.now()
  })
  return true
}

export function purchasePack(pack) {
  store.transactions.unshift({
    id: 'tx' + Date.now(),
    kind: pack.type === 'vip' ? 'vip' : 'coins',
    label: pack.type === 'vip' ? pack.name : `${pack.coins} Coins + ${pack.bonus} Bonus`,
    amount: pack.price,
    coins: pack.type === 'coin' ? pack.coins + pack.bonus : 0,
    time: Date.now()
  })
  if (pack.type === 'coin') {
    store.coins += pack.coins
    store.bonus += pack.bonus
  }
}

export function login(name = 'Google User') {
  store.user.loggedIn = true
  store.user.name = name
}

export function logout() {
  store.user.loggedIn = false
  store.user.name = 'Guest'
}

export function addSearchHistory(term) {
  const t = term.trim()
  if (!t) return
  store.searchHistory = [t, ...store.searchHistory.filter((s) => s !== t)].slice(0, 10)
}
