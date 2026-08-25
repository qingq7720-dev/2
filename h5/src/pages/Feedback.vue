<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from '../toast.js'
import NavBar from '../components/NavBar.vue'

const router = useRouter()
const type = ref('Suggestion')
const content = ref('')
const email = ref('')

const types = ['Suggestion', 'Bug Report', 'Payment Issue', 'Content Issue', 'Other']

function submit() {
  if (!content.value.trim()) {
    toast('Please describe your feedback')
    return
  }
  toast('Feedback submitted, thank you!')
  content.value = ''
  email.value = ''
  setTimeout(() => router.back(), 900)
}
</script>

<template>
  <div class="page feedback">
    <NavBar title="Contact us" />

    <div class="feedback__body">
      <section class="feedback__group">
        <h2>Type</h2>
        <div class="feedback__types">
          <button
            v-for="t in types"
            :key="t"
            class="feedback__type"
            :class="{ 'feedback__type--active': type === t }"
            @click="type = t"
          >
            {{ t }}
          </button>
        </div>
      </section>

      <section class="feedback__group">
        <h2>Description</h2>
        <textarea
          v-model="content"
          class="feedback__textarea"
          rows="6"
          maxlength="500"
          placeholder="Tell us what happened or what could be better…"
        />
        <span class="feedback__count">{{ content.length }}/500</span>
      </section>

      <section class="feedback__group">
        <h2>Contact email (optional)</h2>
        <input
          v-model="email"
          type="email"
          class="feedback__input"
          placeholder="you@example.com"
        />
      </section>

      <button class="feedback__submit pressable" @click="submit">Submit</button>
    </div>
  </div>
</template>

<style scoped>
.feedback__body {
  padding: 16px;
}

.feedback__group {
  margin-bottom: 18px;
}

.feedback__group h2 {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.feedback__types {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.feedback__type {
  padding: 8px 14px;
  border-radius: var(--radius-round);
  border: 1.5px solid var(--border-color);
  background: var(--bg-secondary);
  font-size: 12px;
  font-weight: 600;
}

.feedback__type--active {
  border-color: var(--primary-color);
  color: var(--primary-color);
  background: var(--tag-bg);
}

.feedback__textarea {
  width: 100%;
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  padding: 12px 14px;
  font-size: 13px;
  line-height: 1.6;
  resize: none;
  box-shadow: var(--shadow-xs);
}

.feedback__count {
  display: block;
  text-align: right;
  font-size: 11px;
  color: var(--tab-inactive);
  margin-top: 4px;
}

.feedback__input {
  width: 100%;
  height: 44px;
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  padding: 0 14px;
  font-size: 13px;
  box-shadow: var(--shadow-xs);
}

.feedback__submit {
  width: 100%;
  height: 46px;
  margin-top: 8px;
  border-radius: var(--radius-round);
  background: var(--primary-gradient);
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  box-shadow: var(--shadow-soft);
}
</style>
