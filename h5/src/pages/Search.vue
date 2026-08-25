<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { BOOKS, SEARCH_POPULAR, getBook } from '../data/mock.js'
import { store, addSearchHistory } from '../store.js'
import AppIcon from '../components/AppIcon.vue'
import BookCover from '../components/BookCover.vue'

const router = useRouter()
const query = ref('')
const submitted = ref(false)

const popular = SEARCH_POPULAR.map(getBook)

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return []
  return BOOKS.filter(
    (b) =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.genre.toLowerCase().includes(q)
  )
})

function onSubmit() {
  if (!query.value.trim()) return
  addSearchHistory(query.value)
  submitted.value = true
}

function useChip(term) {
  query.value = term
  submitted.value = true
}

function clearHistory() {
  store.searchHistory = []
}

function goBack() {
  if (window.history.length > 1) router.back()
  else router.push('/')
}
</script>

<template>
  <div class="page search">
    <header class="search__bar">
      <button class="search__back pressable" @click="goBack">
        <AppIcon name="back" :size="20" />
      </button>
      <div class="search__input-wrap">
        <AppIcon name="search" :size="16" />
        <input
          v-model="query"
          type="search"
          placeholder="Search for novel"
          @keyup.enter="onSubmit"
          @input="submitted = false"
        />
        <button v-if="query" class="search__clear" @click="query = ''; submitted = false">✕</button>
      </div>
      <button class="search__cancel pressable" @click="goBack">Cancel</button>
    </header>

    <!-- Results -->
    <section v-if="query && (submitted || results.length)" class="search__section">
      <h2 class="search__heading">Results</h2>
      <div v-if="results.length" class="search__results">
        <div
          v-for="book in results"
          :key="book.id"
          class="search__row pressable"
          @click="router.push(`/book/${book.id}`)"
        >
          <div class="search__cover">
            <BookCover :book="book" radius="var(--radius-md)" />
          </div>
          <div class="search__info">
            <h3 class="clamp-1">{{ book.title }}</h3>
            <p class="clamp-2">{{ book.blurb }}</p>
            <span class="search__tag">{{ book.genre }}</span>
          </div>
        </div>
      </div>
      <p v-else class="search__empty">No results for “{{ query }}”.</p>
    </section>

    <template v-else>
      <!-- History chips -->
      <section v-if="store.searchHistory.length" class="search__section">
        <div class="search__heading-row">
          <h2 class="search__heading">History</h2>
          <button class="search__trash pressable" @click="clearHistory">Clear</button>
        </div>
        <div class="search__chips">
          <button
            v-for="term in store.searchHistory"
            :key="term"
            class="search__chip pressable"
            @click="useChip(term)"
          >
            {{ term }}
          </button>
        </div>
      </section>

      <!-- Most Popular -->
      <section class="search__section">
        <h2 class="search__heading">Most Popular</h2>
        <ol class="search__rank">
          <li
            v-for="(book, i) in popular"
            :key="book.id"
            class="search__rank-item pressable"
            @click="router.push(`/book/${book.id}`)"
          >
            <span class="search__rank-num" :class="{ 'search__rank-num--top': i < 3 }">
              {{ i + 1 }}
            </span>
            <div class="search__rank-cover">
              <BookCover :book="book" radius="6px" />
            </div>
            <div class="search__rank-info">
              <h3 class="clamp-1">{{ book.title }}</h3>
              <p class="clamp-1">{{ book.genre }} · {{ book.readers }} readers</p>
            </div>
            <AppIcon name="fire" :size="15" class="search__rank-fire" />
          </li>
        </ol>
      </section>
    </template>
  </div>
</template>

<style scoped>
.search__bar {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: var(--surface-card);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-light);
}

.search__back {
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.search__input-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 12px;
  border-radius: var(--radius-round);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
}

.search__input-wrap input {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  color: var(--text-main);
}

.search__input-wrap input::placeholder {
  color: var(--tab-inactive);
}

.search__clear {
  font-size: 12px;
  color: var(--tab-inactive);
}

.search__cancel {
  flex-shrink: 0;
  font-size: 14px;
  color: var(--primary-color);
  font-weight: 600;
}

.search__section {
  padding: 16px;
}

.search__heading {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 12px;
}

.search__heading-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.search__trash {
  font-size: 12px;
  color: var(--text-secondary);
}

.search__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.search__chip {
  padding: 7px 14px;
  border-radius: var(--radius-round);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  font-size: 12px;
  color: var(--text-main);
  box-shadow: var(--shadow-xs);
}

.search__rank {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.search__rank-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.search__rank-num {
  flex: 0 0 22px;
  font-size: 15px;
  font-weight: 800;
  font-style: italic;
  color: var(--tab-inactive);
  text-align: center;
}

.search__rank-num--top {
  color: var(--hot-color);
}

.search__rank-cover {
  flex: 0 0 44px;
  width: 44px;
}

.search__rank-info {
  flex: 1;
  min-width: 0;
}

.search__rank-info h3 {
  font-size: 14px;
  font-weight: 600;
}

.search__rank-info p {
  font-size: 11px;
  color: var(--text-secondary);
  margin-top: 2px;
}

.search__rank-fire {
  color: var(--hot-color);
  flex-shrink: 0;
}

.search__results {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.search__row {
  display: flex;
  gap: 12px;
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: 10px;
  box-shadow: var(--shadow-xs);
}

.search__cover {
  flex: 0 0 62px;
  width: 62px;
}

.search__info {
  flex: 1;
  min-width: 0;
}

.search__info h3 {
  font-size: 14px;
  font-weight: 600;
}

.search__info p {
  margin-top: 3px;
  font-size: 11.5px;
  color: var(--text-secondary);
}

.search__tag {
  display: inline-block;
  margin-top: 6px;
  font-size: 10px;
  font-weight: 600;
  color: var(--primary-color);
  background: var(--tag-bg);
  padding: 2px 8px;
  border-radius: var(--radius-round);
}

.search__empty {
  text-align: center;
  color: var(--text-secondary);
  font-size: 13px;
  padding: 30px 0;
}
</style>
