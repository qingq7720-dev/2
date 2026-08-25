<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { HOME, getBook } from '../data/mock.js'
import AppIcon from '../components/AppIcon.vue'
import BookCover from '../components/BookCover.vue'
import BannerSwiper from '../components/BannerSwiper.vue'

const router = useRouter()
const activeTab = ref('hot')

const recommendA = HOME.recommendA.ids.map(getBook)
const recommendB = HOME.recommendB.ids.map(getBook)
const forYou = HOME.forYou.ids.map(getBook)
const newBooks = HOME.newIds.map(getBook)

const tabs = [
  { key: 'hot', label: 'Hot' },
  { key: 'new', label: 'New' },
  { key: 'genres', label: 'Genres' }
]

function onTab(key) {
  if (key === 'genres') {
    router.push('/genres')
    return
  }
  activeTab.value = key
}

const policyLinks = [
  { label: 'User Agreement', to: '/agreement' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Acceptable Use Policy', to: '/acceptable-use-policy' }
]
</script>

<template>
  <div class="page page--tab home">
    <!-- Top tabs + search -->
    <header class="home__top">
      <nav class="home__tabs">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          class="home__tab"
          :class="{ 'home__tab--active': activeTab === tab.key }"
          @click="onTab(tab.key)"
        >
          {{ tab.label }}
          <span v-if="activeTab === tab.key" class="home__tab-underline" />
        </button>
      </nav>
      <button class="home__search pressable" @click="router.push('/search')">
        <AppIcon name="search" :size="16" />
        <span>Search for novel</span>
      </button>
    </header>

    <!-- HOT tab -->
    <template v-if="activeTab === 'hot'">
      <section class="home__section">
        <BannerSwiper :book-ids="HOME.banners" />
      </section>

      <!-- Recommend A: horizontal scroll -->
      <section class="home__section">
        <div class="home__section-head">
          <h2>{{ HOME.recommendA.title }}</h2>
        </div>
        <div class="home__hscroll">
          <div
            v-for="book in recommendA"
            :key="book.id"
            class="home__hcard pressable"
            @click="router.push(`/book/${book.id}`)"
          >
            <BookCover :book="book" />
            <p class="home__hcard-title clamp-2">{{ book.title }}</p>
            <p class="home__hcard-genre clamp-1">{{ book.genre }}</p>
          </div>
        </div>
      </section>

      <!-- Recommend B: vertical list -->
      <section class="home__section">
        <div class="home__section-head">
          <h2>{{ HOME.recommendB.title }}</h2>
        </div>
        <div class="home__vlist">
          <div
            v-for="book in recommendB"
            :key="book.id"
            class="home__vcard pressable"
            @click="router.push(`/book/${book.id}`)"
          >
            <div class="home__vcover">
              <BookCover :book="book" radius="var(--radius-md)" />
            </div>
            <div class="home__vinfo">
              <h3 class="clamp-1">{{ book.title }}</h3>
              <p class="clamp-3">{{ book.blurb }}</p>
              <div class="home__vmeta">
                <span class="home__avatar">{{ book.author[0] }}</span>
                <span class="home__author clamp-1">{{ book.author }}</span>
                <span class="home__tag">{{ book.genre }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- For You: 2-col grid -->
      <section class="home__section">
        <div class="home__section-head">
          <h2>{{ HOME.forYou.title }}</h2>
        </div>
        <div class="home__grid">
          <div
            v-for="book in forYou"
            :key="book.id"
            class="home__gcard pressable"
            @click="router.push(`/book/${book.id}`)"
          >
            <BookCover :book="book" />
            <p class="home__gtitle clamp-1">{{ book.title }}</p>
            <p class="home__glikes">
              <AppIcon name="fire" :size="13" />
              {{ book.likes }} likes
            </p>
          </div>
        </div>
      </section>
    </template>

    <!-- NEW tab -->
    <template v-else>
      <section class="home__section">
        <div class="home__vlist">
          <div
            v-for="book in newBooks"
            :key="book.id"
            class="home__vcard pressable"
            @click="router.push(`/book/${book.id}`)"
          >
            <div class="home__vcover">
              <BookCover :book="book" radius="var(--radius-md)" />
            </div>
            <div class="home__vinfo">
              <h3 class="clamp-1">{{ book.title }}</h3>
              <p class="clamp-3">{{ book.blurb }}</p>
              <div class="home__vmeta">
                <span class="home__avatar">{{ book.author[0] }}</span>
                <span class="home__author clamp-1">{{ book.author }}</span>
                <span class="home__tag">{{ book.genre }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </template>

    <!-- Footer -->
    <footer class="home__footer">
      <div class="home__brand">
        <span class="home__brand-logo">N</span>
        <span class="home__brand-name">NovelPreview</span>
      </div>
      <p class="home__brand-slogan">Read hot web novels anytime, anywhere.</p>
      <nav class="home__policies">
        <router-link v-for="l in policyLinks" :key="l.to" :to="l.to">
          {{ l.label }}
        </router-link>
      </nav>
      <p class="home__copyright">© 2026 NovelPreview. All rights reserved.</p>
    </footer>
  </div>
</template>

<style scoped>
.home__top {
  position: sticky;
  top: 0;
  z-index: 40;
  padding: 12px 16px 10px;
  background: var(--surface-card);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.home__tabs {
  display: flex;
  gap: 22px;
}

.home__tab {
  position: relative;
  font-size: 17px;
  font-weight: 600;
  color: var(--tab-inactive);
  padding-bottom: 8px;
}

.home__tab--active {
  font-size: 19px;
  color: var(--text-main);
}

.home__tab-underline {
  position: absolute;
  left: 50%;
  bottom: 2px;
  transform: translateX(-50%);
  width: 22px;
  height: 4px;
  border-radius: var(--radius-round);
  background: var(--primary-gradient);
}

.home__search {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 38px;
  margin-top: 6px;
  padding: 0 14px;
  border-radius: var(--radius-round);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  font-size: 13px;
  box-shadow: var(--shadow-xs);
}

.home__section {
  padding: 14px 16px 0;
}

.home__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.home__section-head h2 {
  font-size: 18px;
  font-weight: 700;
}

/* Recommend A */
.home__hscroll {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  margin: 0 -16px;
  padding: 0 16px 4px;
}

.home__hcard {
  flex: 0 0 100px;
  width: 100px;
}

.home__hcard-title {
  margin-top: 8px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.35;
}

.home__hcard-genre {
  margin-top: 2px;
  font-size: 11px;
  color: var(--text-secondary);
}

/* Recommend B */
.home__vlist {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.home__vcard {
  display: flex;
  gap: 12px;
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: 12px;
  box-shadow: var(--shadow-xs);
}

.home__vcover {
  flex: 0 0 76px;
  width: 76px;
}

.home__vcover :deep(.cover) {
  height: 104px;
  aspect-ratio: auto;
}

.home__vinfo {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.home__vinfo h3 {
  font-size: 15px;
  font-weight: 600;
}

.home__vinfo p {
  margin-top: 4px;
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.5;
  flex: 1;
}

.home__vmeta {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
}

.home__avatar {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--primary-gradient);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.home__author {
  font-size: 11px;
  color: var(--text-secondary);
  max-width: 110px;
}

.home__tag {
  margin-left: auto;
  font-size: 10px;
  font-weight: 600;
  color: var(--primary-color);
  background: var(--tag-bg);
  padding: 2px 8px;
  border-radius: var(--radius-round);
}

/* For You */
.home__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.home__gtitle {
  margin-top: 8px;
  font-size: 13px;
  font-weight: 600;
}

.home__glikes {
  display: flex;
  align-items: center;
  gap: 3px;
  margin-top: 3px;
  font-size: 11px;
  color: var(--hot-color);
}

/* Footer */
.home__footer {
  margin-top: 28px;
  padding: 22px 16px 16px;
  border-top: 1px solid var(--border-color);
  text-align: center;
}

.home__brand {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.home__brand-logo {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: var(--primary-gradient);
  color: #fff;
  font-weight: 800;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.home__brand-name {
  font-size: 15px;
  font-weight: 700;
}

.home__brand-slogan {
  margin-top: 6px;
  font-size: 12px;
  color: var(--text-secondary);
}

.home__policies {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px 14px;
  margin-top: 10px;
}

.home__policies a {
  font-size: 11px;
  color: var(--text-secondary);
  text-decoration: underline;
}

.home__copyright {
  margin-top: 10px;
  font-size: 11px;
  color: var(--tab-inactive);
}
</style>
