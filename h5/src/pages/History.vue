<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { getBook, getChapter } from '../data/mock.js'
import { store } from '../store.js'
import NavBar from '../components/NavBar.vue'
import AppIcon from '../components/AppIcon.vue'
import BookCover from '../components/BookCover.vue'

const router = useRouter()

const items = computed(() =>
  store.history
    .map((h) => ({ ...h, book: getBook(h.bookId), chapter: getChapter(h.chapterId) }))
    .filter((x) => x.book && x.chapter)
)

function fmtTime(ts) {
  const d = new Date(ts)
  return `${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} ${d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`
}
</script>

<template>
  <div class="page history">
    <NavBar title="Reading History" />

    <div v-if="items.length" class="history__list">
      <div
        v-for="item in items"
        :key="item.bookId"
        class="history__row pressable"
        @click="router.push(`/read/${item.chapterId}`)"
      >
        <div class="history__cover">
          <BookCover :book="item.book" radius="var(--radius-md)" />
        </div>
        <div class="history__info">
          <h3 class="clamp-1">{{ item.book.title }}</h3>
          <p class="clamp-1">{{ item.chapter.title }}</p>
          <span class="history__time">{{ fmtTime(item.time) }}</span>
        </div>
        <span class="history__continue">Continue</span>
      </div>
    </div>

    <div v-else class="history__empty">
      <AppIcon name="history" :size="42" />
      <p>No reading history yet</p>
      <button class="history__browse pressable" @click="router.push('/')">
        Find something to read
      </button>
    </div>
  </div>
</template>

<style scoped>
.history__list {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.history__row {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: 10px;
  box-shadow: var(--shadow-xs);
}

.history__cover {
  flex: 0 0 52px;
  width: 52px;
}

.history__info {
  flex: 1;
  min-width: 0;
}

.history__info h3 {
  font-size: 14px;
  font-weight: 600;
}

.history__info p {
  margin-top: 2px;
  font-size: 12px;
  color: var(--text-secondary);
}

.history__time {
  display: block;
  margin-top: 4px;
  font-size: 10.5px;
  color: var(--tab-inactive);
}

.history__continue {
  flex-shrink: 0;
  height: 30px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  border-radius: var(--radius-round);
  background: var(--primary-gradient);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

.history__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 70px 0;
  color: var(--tab-inactive);
}

.history__empty p {
  font-size: 13px;
  color: var(--text-secondary);
}

.history__browse {
  margin-top: 6px;
  height: 38px;
  padding: 0 24px;
  border-radius: var(--radius-round);
  background: var(--primary-gradient);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
}
</style>
