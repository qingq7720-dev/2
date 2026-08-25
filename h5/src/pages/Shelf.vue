<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { getBook, getChapter } from '../data/mock.js'
import { store } from '../store.js'
import AppIcon from '../components/AppIcon.vue'
import BookCover from '../components/BookCover.vue'

const router = useRouter()

const continueReading = computed(() =>
  store.history
    .map((h) => ({ ...h, book: getBook(h.bookId), chapter: getChapter(h.chapterId) }))
    .filter((x) => x.book && x.chapter)
    .slice(0, 10)
)

const shelfBooks = computed(() => store.shelfIds.map(getBook).filter(Boolean))
</script>

<template>
  <div class="page page--tab shelf">
    <header class="shelf__top">
      <h1>Bookshelf</h1>
      <button class="shelf__search pressable" @click="router.push('/search')">
        <AppIcon name="search" :size="20" />
      </button>
    </header>

    <!-- Continue Reading -->
    <section v-if="continueReading.length" class="shelf__section">
      <h2>Continue Reading</h2>
      <div class="shelf__continue">
        <div
          v-for="item in continueReading"
          :key="item.bookId"
          class="shelf__continue-card pressable"
          @click="router.push(`/read/${item.chapterId}`)"
        >
          <div class="shelf__continue-cover">
            <BookCover :book="item.book" radius="var(--radius-md)" />
          </div>
          <div class="shelf__continue-info">
            <h3 class="clamp-1">{{ item.book.title }}</h3>
            <p class="clamp-1">{{ item.chapter.title }}</p>
            <span class="shelf__continue-cta">
              Continue
              <AppIcon name="chevron" :size="12" />
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Bookshelf grid -->
    <section class="shelf__section">
      <h2>My Books</h2>
      <div v-if="shelfBooks.length" class="shelf__grid">
        <div
          v-for="book in shelfBooks"
          :key="book.id"
          class="shelf__gcard pressable"
          @click="router.push(`/book/${book.id}`)"
        >
          <BookCover :book="book" />
          <p class="clamp-1">{{ book.title }}</p>
        </div>
        <div class="shelf__gcard shelf__add pressable" @click="router.push('/')">
          <div class="shelf__add-box">
            <AppIcon name="plus" :size="24" />
          </div>
          <p>Add books</p>
        </div>
      </div>
      <div v-else class="shelf__empty">
        <AppIcon name="shelf" :size="42" />
        <p>Your bookshelf is empty</p>
        <button class="shelf__browse pressable" @click="router.push('/')">
          Browse Books
        </button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.shelf__top {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px 10px;
  background: var(--surface-card);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.shelf__top h1 {
  font-size: 22px;
  font-weight: 800;
}

.shelf__search {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-main);
}

.shelf__section {
  padding: 14px 16px 0;
}

.shelf__section h2 {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 12px;
}

.shelf__continue {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  margin: 0 -16px;
  padding: 0 16px 4px;
}

.shelf__continue-card {
  flex: 0 0 240px;
  display: flex;
  gap: 10px;
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: 10px;
  box-shadow: var(--shadow-xs);
}

.shelf__continue-cover {
  flex: 0 0 52px;
  width: 52px;
}

.shelf__continue-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 2px 0;
}

.shelf__continue-info h3 {
  font-size: 13px;
  font-weight: 600;
}

.shelf__continue-info p {
  font-size: 11px;
  color: var(--text-secondary);
}

.shelf__continue-cta {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 11px;
  font-weight: 700;
  color: var(--primary-color);
}

.shelf__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px 12px;
}

.shelf__gcard p {
  margin-top: 6px;
  font-size: 12px;
  font-weight: 600;
  text-align: center;
}

.shelf__add-box {
  aspect-ratio: 3 / 4;
  border-radius: var(--radius-lg);
  border: 1.5px dashed var(--tab-inactive);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--tab-inactive);
  background: var(--bg-secondary);
}

.shelf__add p {
  color: var(--text-secondary);
  font-weight: 400;
}

.shelf__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 48px 0;
  color: var(--tab-inactive);
}

.shelf__empty p {
  font-size: 13px;
  color: var(--text-secondary);
}

.shelf__browse {
  margin-top: 6px;
  height: 38px;
  padding: 0 26px;
  border-radius: var(--radius-round);
  background: var(--primary-gradient);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
}
</style>
