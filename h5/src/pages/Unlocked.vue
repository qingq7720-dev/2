<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { getBook, getChapter } from '../data/mock.js'
import { store } from '../store.js'
import NavBar from '../components/NavBar.vue'
import AppIcon from '../components/AppIcon.vue'
import BookCover from '../components/BookCover.vue'

const router = useRouter()

const groups = computed(() => {
  const byBook = {}
  for (const chId of store.unlockedChapterIds) {
    const ch = getChapter(chId)
    if (!ch) continue
    if (!byBook[ch.bookId]) byBook[ch.bookId] = { book: getBook(ch.bookId), chapters: [] }
    byBook[ch.bookId].chapters.push(ch)
  }
  return Object.values(byBook).filter((g) => g.book)
})
</script>

<template>
  <div class="page unlocked">
    <NavBar title="Chapters Unlocked" />

    <div v-if="groups.length" class="unlocked__list">
      <section v-for="g in groups" :key="g.book.id" class="unlocked__group">
        <div class="unlocked__book pressable" @click="router.push(`/book/${g.book.id}`)">
          <div class="unlocked__cover">
            <BookCover :book="g.book" radius="var(--radius-md)" />
          </div>
          <div class="unlocked__book-info">
            <h3 class="clamp-1">{{ g.book.title }}</h3>
            <p>{{ g.chapters.length }} chapter{{ g.chapters.length > 1 ? 's' : '' }} unlocked</p>
          </div>
          <AppIcon name="chevron" :size="15" class="unlocked__arrow" />
        </div>
        <ul>
          <li
            v-for="ch in g.chapters"
            :key="ch.id"
            class="unlocked__chapter pressable"
            @click="router.push(`/read/${ch.id}`)"
          >
            <span class="clamp-1">{{ ch.title }}</span>
            <span class="unlocked__price">
              <AppIcon name="coin" :size="12" />
              {{ ch.price }}
            </span>
          </li>
        </ul>
      </section>
    </div>

    <div v-else class="unlocked__empty">
      <AppIcon name="lock" :size="42" />
      <p>No unlocked chapters yet</p>
    </div>
  </div>
</template>

<style scoped>
.unlocked__list {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.unlocked__group {
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: 12px 14px;
  box-shadow: var(--shadow-xs);
}

.unlocked__book {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border-color);
}

.unlocked__cover {
  flex: 0 0 40px;
  width: 40px;
}

.unlocked__book-info {
  flex: 1;
  min-width: 0;
}

.unlocked__book-info h3 {
  font-size: 14px;
  font-weight: 700;
}

.unlocked__book-info p {
  font-size: 11px;
  color: var(--text-secondary);
}

.unlocked__arrow {
  color: var(--tab-inactive);
  flex-shrink: 0;
}

.unlocked__chapter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 0;
  font-size: 12.5px;
  border-bottom: 1px solid var(--border-color);
}

.unlocked__chapter:last-child {
  border-bottom: none;
}

.unlocked__price {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  color: var(--recharge-coin-icon);
  font-weight: 700;
  flex-shrink: 0;
}

.unlocked__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 70px 0;
  color: var(--tab-inactive);
}

.unlocked__empty p {
  font-size: 13px;
  color: var(--text-secondary);
}
</style>
