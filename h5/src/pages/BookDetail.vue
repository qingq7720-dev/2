<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getBook, getBookChapters } from '../data/mock.js'
import { store, toggleShelf, inShelf, isUnlocked } from '../store.js'
import { toast } from '../toast.js'
import AppIcon from '../components/AppIcon.vue'
import BookCover from '../components/BookCover.vue'
import BottomSheet from '../components/BottomSheet.vue'

const route = useRoute()
const router = useRouter()

const book = computed(() => getBook(route.params.id))
const chapters = computed(() => (book.value ? getBookChapters(book.value.id) : []))
const previewChapters = computed(() => chapters.value.slice(0, 6))

const descExpanded = ref(false)
const showAllChapters = ref(false)

const continueChapter = computed(() => {
  const h = store.history.find((x) => x.bookId === book.value?.id)
  return h ? h.chapterId : chapters.value[0]?.id
})

function onShelf() {
  const added = toggleShelf(book.value.id)
  toast(added ? 'Added to Bookshelf' : 'Removed from Bookshelf')
}

function openChapter(ch) {
  router.push(`/read/${ch.id}`)
}
</script>

<template>
  <div v-if="book" class="page detail">
    <!-- Blurred hero -->
    <div class="detail__hero" :style="{ background: book.cover }">
      <div class="detail__hero-blur" />
      <header class="detail__nav">
        <button class="detail__nav-btn pressable" @click="router.back()">
          <AppIcon name="back" :size="20" />
        </button>
      </header>
    </div>

    <!-- Content card -->
    <div class="detail__card">
      <div class="detail__head">
        <div class="detail__cover">
          <BookCover :book="book" />
        </div>
        <div class="detail__headinfo">
          <h1 class="clamp-2">{{ book.title }}</h1>
          <p class="detail__author">
            <span class="detail__avatar">{{ book.author[0] }}</span>
            {{ book.author }}
          </p>
          <div class="detail__tags">
            <span v-for="t in book.tags" :key="t" class="detail__tag">{{ t }}</span>
          </div>
          <p class="detail__status">{{ book.status }} · {{ book.chaptersCount }} chapters</p>
        </div>
      </div>

      <!-- Stats -->
      <div class="detail__stats">
        <div class="detail__stat">
          <strong>{{ book.readers }}</strong>
          <span>Readers</span>
        </div>
        <div class="detail__stat">
          <strong>{{ book.rating }}<i class="detail__star">★</i></strong>
          <span>Rating</span>
        </div>
        <div class="detail__stat">
          <strong>{{ book.chaptersCount }}</strong>
          <span>Chapters</span>
        </div>
      </div>

      <!-- Description -->
      <section class="detail__section">
        <h2>Description</h2>
        <p class="detail__desc" :class="{ 'clamp-3': !descExpanded }">{{ book.blurb }}</p>
        <button class="detail__expand pressable" @click="descExpanded = !descExpanded">
          {{ descExpanded ? 'Collapse' : 'Expand' }}
          <span class="detail__expand-arrow" :class="{ 'detail__expand-arrow--up': descExpanded }">▾</span>
        </button>
      </section>

      <!-- Table of chapters -->
      <section class="detail__section">
        <div class="detail__section-head">
          <h2>Table of Chapters</h2>
          <button class="detail__viewall pressable" @click="showAllChapters = true">
            View All
            <AppIcon name="chevron" :size="13" />
          </button>
        </div>
        <ul class="detail__chapters">
          <li
            v-for="ch in previewChapters"
            :key="ch.id"
            class="detail__chapter pressable"
            @click="openChapter(ch)"
          >
            <span class="clamp-1">{{ ch.title }}</span>
            <AppIcon
              v-if="ch.locked && !isUnlocked(ch.id)"
              name="lock"
              :size="14"
              class="detail__lock"
            />
          </li>
        </ul>
      </section>
    </div>

    <!-- Fixed bottom actions -->
    <footer class="detail__footer">
      <button class="detail__shelf pressable" @click="onShelf">
        <AppIcon :name="inShelf(book.id) ? 'check' : 'plus'" :size="18" />
        <span>{{ inShelf(book.id) ? 'On Shelf' : 'Shelf' }}</span>
      </button>
      <button
        class="detail__read pressable"
        @click="router.push(`/read/${continueChapter}`)"
      >
        Start Reading
      </button>
    </footer>

    <!-- View All chapters sheet -->
    <BottomSheet
      :show="showAllChapters"
      :title="`All Chapters (${chapters.length})`"
      @close="showAllChapters = false"
    >
      <ul class="detail__all-list">
        <li
          v-for="ch in chapters"
          :key="ch.id"
          class="detail__all-item pressable"
          @click="showAllChapters = false; openChapter(ch)"
        >
          <span class="clamp-1">{{ ch.title }}</span>
          <AppIcon
            v-if="ch.locked && !isUnlocked(ch.id)"
            name="lock"
            :size="14"
            class="detail__lock"
          />
        </li>
      </ul>
    </BottomSheet>
  </div>
</template>

<style scoped>
.detail {
  padding-bottom: 84px;
}

.detail__hero {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.detail__hero-blur {
  position: absolute;
  inset: -30px;
  backdrop-filter: blur(26px);
  -webkit-backdrop-filter: blur(26px);
  background: rgba(15, 23, 42, .28);
}

.detail__nav {
  position: relative;
  z-index: 2;
  padding: 8px 6px;
}

.detail__nav-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.detail__card {
  position: relative;
  z-index: 3;
  margin-top: -56px;
  background: var(--bg-secondary);
  border-radius: var(--radius-2xl) var(--radius-2xl) 0 0;
  padding: 0 16px 16px;
  min-height: 60vh;
}

.detail__head {
  display: flex;
  gap: 14px;
  padding-top: 16px;
}

.detail__cover {
  flex: 0 0 96px;
  width: 96px;
  margin-top: -48px;
}

.detail__cover :deep(.cover) {
  box-shadow: var(--shadow-soft);
}

.detail__headinfo {
  flex: 1;
  min-width: 0;
}

.detail__headinfo h1 {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
}

.detail__author {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  font-size: 12px;
  color: var(--text-secondary);
}

.detail__avatar {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--primary-gradient);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.detail__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.detail__tag {
  font-size: 10px;
  font-weight: 600;
  color: var(--primary-color);
  background: var(--tag-bg);
  padding: 2px 8px;
  border-radius: var(--radius-round);
}

.detail__status {
  margin-top: 6px;
  font-size: 11px;
  color: var(--text-secondary);
}

.detail__stats {
  display: flex;
  margin-top: 18px;
  background: var(--bg-main);
  border-radius: var(--radius-lg);
  padding: 12px 0;
}

.detail__stat {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  position: relative;
}

.detail__stat + .detail__stat::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 1px;
  height: 24px;
  background: var(--border-color);
}

.detail__stat strong {
  font-size: 16px;
  font-weight: 700;
}

.detail__star {
  font-style: normal;
  font-size: 11px;
  color: #f5b400;
  margin-left: 2px;
}

.detail__stat span {
  font-size: 11px;
  color: var(--text-secondary);
}

.detail__section {
  margin-top: 22px;
}

.detail__section h2 {
  font-size: 16px;
  font-weight: 700;
}

.detail__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.detail__viewall {
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 12px;
  color: var(--text-secondary);
}

.detail__desc {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.7;
  color: var(--text-secondary);
}

.detail__expand {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--primary-color);
}

.detail__expand-arrow {
  transition: transform .2s ease;
}

.detail__expand-arrow--up {
  transform: rotate(180deg);
}

.detail__chapters {
  margin-top: 8px;
}

.detail__chapter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 13px 0;
  font-size: 13px;
  border-bottom: 1px solid var(--border-color);
}

.detail__lock {
  color: var(--tab-inactive);
  flex-shrink: 0;
}

.detail__footer {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 600px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px calc(10px + env(safe-area-inset-bottom));
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  z-index: 50;
}

.detail__shelf {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  font-size: 11px;
  color: var(--text-secondary);
  width: 56px;
  flex-shrink: 0;
}

.detail__read {
  flex: 1;
  height: 46px;
  border-radius: var(--radius-round);
  background: var(--primary-gradient);
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  box-shadow: var(--shadow-soft);
}

.detail__all-list {
  padding: 0 16px 16px;
}

.detail__all-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 0;
  font-size: 13px;
  border-bottom: 1px solid var(--border-color);
}
</style>
