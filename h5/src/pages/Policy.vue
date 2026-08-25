<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import NavBar from '../components/NavBar.vue'

const route = useRoute()

const DOCS = {
  agreement: {
    title: 'User Agreement',
    updated: 'Last updated: January 15, 2026',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: 'By accessing or using NovelPreview (the "Service"), you agree to be bound by this User Agreement. If you do not agree to these terms, please do not use the Service. This is a demonstration document for a preview build; it does not constitute a real legal agreement.'
      },
      {
        heading: '2. Accounts',
        body: 'You may browse as a guest or sign in with a supported identity provider. You are responsible for maintaining the confidentiality of your account and for all activities that occur under it. We reserve the right to suspend accounts that violate these terms.'
      },
      {
        heading: '3. Virtual Items',
        body: 'Coins, Bonus and VIP passes are virtual items with no cash value. They cannot be transferred, exchanged or refunded except where required by applicable law. Prices shown in this preview are placeholders.'
      },
      {
        heading: '4. Content',
        body: 'All book titles, descriptions and chapter texts in this preview are original placeholder content created for demonstration purposes. Any resemblance to real works is coincidental.'
      },
      {
        heading: '5. Changes',
        body: 'We may modify this agreement at any time. Continued use of the Service after changes take effect constitutes acceptance of the revised terms.'
      }
    ]
  },
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: January 15, 2026',
    sections: [
      {
        heading: '1. Data We Collect',
        body: 'This preview build stores your reading progress, bookshelf, wallet balance and preferences locally in your browser (localStorage). No data is transmitted to any server.'
      },
      {
        heading: '2. How We Use Data',
        body: 'Locally stored data is used solely to restore your session between visits — for example, remembering your reader theme, font size and unlocked chapters.'
      },
      {
        heading: '3. Cookies & Tracking',
        body: 'The preview does not use cookies, analytics or third-party trackers. In a production build, this section would describe such technologies in detail.'
      },
      {
        heading: '4. Data Deletion',
        body: 'You can erase all stored data at any time by clearing your browser storage for this site.'
      },
      {
        heading: '5. Contact',
        body: 'For privacy questions about this demonstration, use the Contact us page in the app.'
      }
    ]
  },
  aup: {
    title: 'Acceptable Use Policy',
    updated: 'Last updated: January 15, 2026',
    sections: [
      {
        heading: '1. Prohibited Conduct',
        body: 'You agree not to misuse the Service, including attempting to bypass chapter locks, scraping content, reverse engineering payment flows, or interfering with other users\' experience.'
      },
      {
        heading: '2. User Submissions',
        body: 'Feedback submitted through the app must not contain unlawful, defamatory, or infringing material. We may remove submissions that violate this policy.'
      },
      {
        heading: '3. Fair Usage',
        body: 'Automated access, bulk downloading, and excessive request rates are not permitted. The Service is intended for personal, non-commercial reading.'
      },
      {
        heading: '4. Enforcement',
        body: 'Violations of this policy may result in warnings, feature restrictions, or account termination, at our discretion.'
      }
    ]
  }
}

const doc = computed(() => DOCS[route.meta.policy] || DOCS.agreement)
</script>

<template>
  <div class="page policy">
    <NavBar :title="doc.title" />

    <article class="policy__doc">
      <h1>{{ doc.title }}</h1>
      <p class="policy__updated">{{ doc.updated }}</p>
      <section v-for="s in doc.sections" :key="s.heading">
        <h2>{{ s.heading }}</h2>
        <p>{{ s.body }}</p>
      </section>
    </article>
  </div>
</template>

<style scoped>
.policy__doc {
  padding: 20px 16px 40px;
  background: var(--bg-secondary);
  margin: 12px 16px;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xs);
}

.policy__doc h1 {
  font-size: 19px;
  font-weight: 800;
}

.policy__updated {
  margin-top: 4px;
  font-size: 11px;
  color: var(--tab-inactive);
}

.policy__doc section {
  margin-top: 18px;
}

.policy__doc h2 {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 6px;
}

.policy__doc p {
  font-size: 12.5px;
  line-height: 1.75;
  color: var(--text-secondary);
}
</style>
