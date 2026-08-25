<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { getBook } from '../data/mock.js'
import BookCover from './BookCover.vue'

const props = defineProps({
  bookIds: { type: Array, required: true }
})

const router = useRouter()
const current = ref(0)
let timer = null
let touchStartX = 0

const books = props.bookIds.map((id) => getBook(id)).filter(Boolean)

function next() {
  current.value = (current.value + 1) % books.length
}

function startAutoplay() {
  stopAutoplay()
  timer = setInterval(next, 3800)
}

function stopAutoplay() {
  if (timer) clearInterval(timer)
  timer = null
}

function onTouchStart(e) {
  stopAutoplay()
  touchStartX = e.touches[0].clientX
}

function onTouchEnd(e) {
  const dx = e.changedTouches[0].clientX - touchStartX
  if (dx < -40) current.value = (current.value + 1) % books.length
  else if (dx > 40) current.value = (current.value - 1 + books.length) % books.length
  startAutoplay()
}

onMounted(startAutoplay)
onBeforeUnmount(stopAutoplay)
</script>

<template>
  <div
    class="banner"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <div
      class="banner__track"
      :style="{ transform: `translateX(-${current * 100}%)` }"
    >
      <div
        v-for="book in books"
        :key="book.id"
        class="banner__slide pressable"
        :style="{ background: book.cover }"
        @click="router.push(`/book/${book.id}`)"
      >
        <div class="banner__cover">
          <BookCover :book="book" radius="var(--radius-md)" />
        </div>
        <div class="banner__overlay">
          <span class="banner__hot">HOT</span>
          <h3 class="banner__title clamp-1">{{ book.title }}</h3>
          <p class="banner__desc clamp-1">{{ book.blurb }}</p>
        </div>
      </div>
    </div>
    <div class="banner__dots">
      <span
        v-for="(book, i) in books"
        :key="book.id"
        class="banner__dot"
        :class="{ 'banner__dot--active': i === current }"
        @click="current = i"
      />
    </div>
  </div>
</template>

<style scoped>
.banner {
  position: relative;
  height: 170px;
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-soft);
}

.banner__track {
  display: flex;
  height: 100%;
  transition: transform .4s ease;
}

.banner__slide {
  position: relative;
  flex: 0 0 100%;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  overflow: hidden;
}

.banner__slide::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgba(0, 0, 0, .35), rgba(0, 0, 0, .05));
}

.banner__cover {
  position: relative;
  width: 96px;
  flex-shrink: 0;
  z-index: 1;
}

.banner__overlay {
  position: relative;
  z-index: 1;
  flex: 1;
  min-width: 0;
  color: #fff;
}

.banner__hot {
  display: inline-block;
  background: var(--hot-color);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: var(--radius-round);
  letter-spacing: .5px;
}

.banner__title {
  margin-top: 8px;
  font-size: 18px;
  font-weight: 700;
  text-shadow: 0 2px 6px rgba(0, 0, 0, .3);
}

.banner__desc {
  margin-top: 4px;
  font-size: 12px;
  opacity: .85;
}

.banner__dots {
  position: absolute;
  bottom: 10px;
  right: 16px;
  display: flex;
  gap: 5px;
  z-index: 2;
}

.banner__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, .5);
  transition: all .3s ease;
  cursor: pointer;
}

.banner__dot--active {
  width: 16px;
  border-radius: var(--radius-round);
  background: #fff;
}
</style>
