<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { BOOKS, GENRES } from '../data/mock.js'
import NavBar from '../components/NavBar.vue'
import AppIcon from '../components/AppIcon.vue'
import BookCover from '../components/BookCover.vue'

const router = useRouter()
const activeGenre = ref('All')
const sidebar = ['All', ...GENRES]

const books = computed(() =>
  activeGenre.value === 'All' ? BOOKS : BOOKS.filter((b) => b.genre === activeGenre.value)
)
</script>

<template>
  <div class="page genres">
    <NavBar title="Genres">
      <template #right>
        <button class="pressable genres__search" @click="router.push('/search')">
          <AppIcon name="search" :size="19" />
        </button>
      </template>
    </NavBar>

    <div class="genres__layout">
      <aside class="genres__side">
        <button
          v-for="g in sidebar"
          :key="g"
          class="genres__side-item"
          :class="{ 'genres__side-item--active': activeGenre === g }"
          @click="activeGenre = g"
        >
          {{ g }}
        </button>
      </aside>

      <main class="genres__list">
        <div
          v-for="book in books"
          :key="book.id"
          class="genres__row pressable"
          @click="router.push(`/book/${book.id}`)"
        >
          <div class="genres__cover">
            <BookCover :book="book" radius="var(--radius-md)" />
          </div>
          <div class="genres__info">
            <h3 class="clamp-1">{{ book.title }}</h3>
            <p class="clamp-2">{{ book.blurb }}</p>
            <div class="genres__meta">
              <span class="genres__tag">{{ book.genre }}</span>
              <span class="genres__status">{{ book.status }}</span>
            </div>
          </div>
        </div>
        <p v-if="!books.length" class="genres__empty">No books in this genre yet.</p>
      </main>
    </div>
  </div>
</template>

<style scoped>
.genres__search {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-main);
}

.genres__layout {
  display: flex;
  min-height: calc(100vh - 48px);
}

.genres__side {
  flex: 0 0 96px;
  background: var(--bg-secondary);
  border-right: 1px solid var(--border-color);
  padding: 8px 0;
  position: sticky;
  top: 48px;
  align-self: flex-start;
  max-height: calc(100vh - 48px);
  overflow-y: auto;
}

.genres__side-item {
  display: block;
  width: 100%;
  padding: 13px 12px;
  font-size: 13px;
  color: var(--text-secondary);
  text-align: left;
  position: relative;
}

.genres__side-item--active {
  color: var(--primary-color);
  font-weight: 700;
  background: var(--bg-main);
}

.genres__side-item--active::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 18px;
  border-radius: var(--radius-round);
  background: var(--primary-gradient);
}

.genres__list {
  flex: 1;
  min-width: 0;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.genres__row {
  display: flex;
  gap: 10px;
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: 10px;
  box-shadow: var(--shadow-xs);
}

.genres__cover {
  flex: 0 0 62px;
  width: 62px;
}

.genres__info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.genres__info h3 {
  font-size: 14px;
  font-weight: 600;
}

.genres__info p {
  margin-top: 3px;
  font-size: 11.5px;
  color: var(--text-secondary);
  line-height: 1.45;
  flex: 1;
}

.genres__meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}

.genres__tag {
  font-size: 10px;
  font-weight: 600;
  color: var(--primary-color);
  background: var(--tag-bg);
  padding: 2px 8px;
  border-radius: var(--radius-round);
}

.genres__status {
  font-size: 10px;
  color: var(--text-secondary);
}

.genres__empty {
  text-align: center;
  color: var(--text-secondary);
  padding: 40px 0;
  font-size: 13px;
}
</style>
