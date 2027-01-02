<template>
  <div>
    <div class="text-content">

      <section class="im-new">
        <header class="intro">
          <div class="intro-main">
            <h1>I'm New</h1>
          </div>

          <NuxtLink class="faq-card" to="/faq/">
            <span class="faq-title">Not sure what to expect?</span>
            <span class="faq-title">Still have questions?</span>
            <span class="faq-text">Read our frequently asked questions</span>
          </NuxtLink>
        </header>

        <p class="description">
          Whether it is your first time at Enon or you are new to Christianity, you are very welcome to attend our meetings.
        </p>
        <p class="description">
          We have many different activities across the week for different people, but if it is your first time, we would encourage you to come on a Sunday morning.
        </p>
        <p class="description">
          On a Sunday morning you will be greeted by someone from the Church, who will be more than happy to help you.
        </p>

        <section id="accessibility" class="block" aria-labelledby="access-heading">
          <h2 id="access-heading">Accessibility</h2>

          <ul class="access-list">
            <li>
              <strong>Ramp access</strong>
              <span>A ramp is available for Sunday services.</span>
            </li>
            <li>
              <strong>Accessible toilet</strong>
              <span>There is a disabled toilet just to your left as you enter the building.</span>
            </li>
          </ul>

          <p class="additional-info">
            Any questions about access? Check our <NuxtLink to="/faq/">FAQs</NuxtLink> or
            <NuxtLink to="/contact-us/">get in touch</NuxtLink>.
          </p>
        </section>

        <div id="tabs" class="tabs" role="tablist" aria-label="Which describes you?">
          <button
            v-for="(tab, index) in tabs"
            :id="`tab-${tab.id}`"
            :key="tab.id"
            type="button"
            role="tab"
            class="tab"
            :aria-selected="active === tab.id"
            :aria-controls="tab.id"
            :tabindex="active === tab.id ? 0 : -1"
            @click="active = tab.id"
            @keydown="onKeydown($event, index)"
          >
            <span class="tab-title">{{ tab.title }}</span>
            <span class="tab-text">{{ tab.text }}</span>
          </button>
        </div>

        <section v-show="active === 'new-to-church'" id="new-to-church" class="panel" role="tabpanel" aria-labelledby="tab-new-to-church">
          <p class="description">
            If you have never been to a church service before, do not worry.
          </p>
          <p class="description">
              You are welcome to join in as much as you feel comfortable.
          </p>

          <h2 id="sunday-morning">What generally happens on a Sunday morning</h2>

          <ol class="timeline">
            <li class="step">
              <div class="step-header">
                <span class="step-marker" aria-hidden="true" />
                <h3 class="step-title">Welcome</h3>
              </div>
              <div class="step-body">
                <p>Someone will greet you at the door and help you find a seat. The service begins with a short welcome and a prayer.</p>
              </div>
            </li>
            <li class="step">
              <div class="step-header">
                <span class="step-marker" aria-hidden="true" />
                <h3 class="step-title">Singing hymns</h3>
              </div>
              <div class="step-body">
                <p>A hymn is a song of praise to God. We sing several hymns together during the service, generally a mix of old and modern. The words are about who God is and what he has done. We tend to stand to sing and sit to listen. If you are not sure what to do, just follow the lead of those around you.</p>
              </div>
            </li>
            <li class="step">
              <div class="step-header">
                <span class="step-marker" aria-hidden="true" />
                <h3 class="step-title">Bible reading</h3>
              </div>
              <div class="step-body">
                <p>The Bible is the book that we believe is God's word (where he primarily speaks to us). A short part of it is read out loud, and you are welcome to follow along in your own Bible or in a Bible that belongs to the Church. The page number of the Church Bible is often announced before the reading.</p>
              </div>
            </li>
            <li class="step">
              <div class="step-header">
                <span class="step-marker" aria-hidden="true" />
                <h3 class="step-title">Prayer</h3>
              </div>
              <div class="step-body">
                <p>Prayer means talking to God. One person prays out loud and everyone else listens quietly. Many people close their eyes and bow their heads, but you can simply sit quietly. At the end, people often say "Amen", which means "let it be so".</p>
              </div>
            </li>
            <li class="step">
              <div class="step-header">
                <span class="step-marker" aria-hidden="true" />
                <h3 class="step-title">Children's talk</h3>
              </div>
              <div class="step-body">
                <p>This is a short talk aimed at the children, explaining something from the Bible in a simple way. Everyone is welcome to listen.</p>
              </div>
            </li>
            <li class="step">
              <div class="step-header">
                <span class="step-marker" aria-hidden="true" />
                <h3 class="step-title">Notices</h3>
              </div>
              <div class="step-body">
                <p>These are short announcements about what is happening in the life of the church, such as meetings and events during the week. You do not need to do anything. If something sounds interesting, feel free to ask someone about it afterwards.</p>
              </div>
            </li>
            <li class="step">
              <div class="step-header">
                <span class="step-marker" aria-hidden="true" />
                <h3 class="step-title">Children during the third hymn</h3>
              </div>
              <div class="step-body">
                <p>While we sing the third hymn, there are options for children. <a href="#children">More about children</a>.</p>
              </div>
            </li>
            <li class="step">
              <div class="step-header">
                <span class="step-marker" aria-hidden="true" />
                <h3 class="step-title">The sermon</h3>
              </div>
              <div class="step-body">
                <p>A sermon is a talk. The preacher explains the part of the Bible that was read, in plain words, and shows what it means for our lives. It is the main part of the service. You do not need to know the Bible already. We do ask that you listen respectfully and keep distractions to a minimum.</p>
                <p>If you have any questions, please ask the man preaching after the service has finished.</p>
              </div>
            </li>
            <li class="step">
              <div class="step-header">
                <span class="step-marker" aria-hidden="true" />
                <h3 class="step-title">Closing</h3>
              </div>
              <div class="step-body">
                <p>The service often ends with a closing hymn and a final prayer.</p>
              </div>
            </li>
            <li class="step">
              <div class="step-header">
                <span class="step-marker" aria-hidden="true" />
                <h3 class="step-title">Afterwards</h3>
              </div>
              <div class="step-body">
                <p>Light refreshments are available, and it is a good time to say hello. Questions are very welcome.</p>
              </div>
            </li>
          </ol>

          <p class="additional-info">
            If you would like to learn more about Christianity, please speak to our Pastor.
          </p>
        </section>

        <section v-show="active === 'new-to-enon'" id="new-to-enon" class="panel" role="tabpanel" aria-labelledby="tab-new-to-enon">
          <p class="description">
            Already used to church? Our Sunday services are traditional in style, with a mix of old and modern hymns.
          </p>
          <p class="additional-info">
            Have a question about the church? Please have a look at our <NuxtLink to="/faq/">FAQs</NuxtLink> or <NuxtLink to="/contact-us/">get in touch</NuxtLink>.
          </p>
        </section>

        <section id="children" class="children" aria-labelledby="children-heading">
          <h2 id="children-heading">Children</h2>
          <p class="description">
            Children are very welcome at Enon. While we sing the third hymn, the little ones can be cared for in the crèche and older children can participate in the service through a worksheet. If you are not sure where to go, ask someone and they will be glad to help.
          </p>

          <ul class="card-grid">
            <li class="card">
              <p class="tag">Little ones</p>
              <h3>Crèche</h3>
              <p>A crèche is available in the room just behind the pastor, which you are welcome to use during the service if you need it.</p>
            </li>
            <li class="card">
              <p class="tag">Older children</p>
              <h3>Sermon worksheets</h3>
              <p>Worksheets are given out in the side room during the third hymn to help children follow what is being taught. There will often be a queue of children picking these up—your child can simply follow them around and re-enter the main hall through the other door.</p>
            </li>
          </ul>
        </section>

      </section>

    </div>
  </div>
</template>

<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'
import { useHead, useRoute } from 'nuxt/app'

const tabs = [
  { id: 'new-to-church', title: 'New to church?', text: "I haven't been to church much, or at all" },
  { id: 'new-to-enon', title: 'New to Enon?', text: "I know church, but I'm new here" },
]

const active = ref(tabs[0].id)

// links such as #sunday-morning open the right tab first
const hashTabs = {
  '#new-to-church': 'new-to-church',
  '#sunday-morning': 'new-to-church',
  '#new-to-enon': 'new-to-enon',
}

async function openHash(hash) {
  const tab = hashTabs[hash]
  if (!tab) return
  active.value = tab
  await nextTick()
  const target = hash === `#${tab}` ? 'tabs' : hash.slice(1)
  document.getElementById(target)?.scrollIntoView()
}

function onKeydown(event, index) {
  const moves = {
    ArrowLeft: index - 1,
    ArrowRight: index + 1,
    Home: 0,
    End: tabs.length - 1,
  }
  if (!(event.key in moves)) return
  event.preventDefault()
  const next = tabs[(moves[event.key] + tabs.length) % tabs.length]
  active.value = next.id
  document.getElementById(`tab-${next.id}`)?.focus()
}

const route = useRoute()
onMounted(() => openHash(route.hash))
watch(() => route.hash, openHash)

useHead({
  title: "I'm New | Enon Baptist Church",
  meta: [
    {
      name: 'description',
      content:
        'New to Enon or to Christianity? Find out what to expect on a Sunday morning, including provision for children and accessibility.',
    }
  ]
})
</script>

<style scoped>
/* Base container (same as Small Groups) */
.im-new {
  max-width: 720px;
  margin: 0 auto;
  padding: 1.5rem 1rem;
  color: #222;
  line-height: 1.6;
}

.im-new h1 {
  margin-top: 0;
  margin-bottom: 0;
  font-size: 2rem;
}

/* Header: title left, FAQ card top right */
.intro {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.faq-card {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  align-self: flex-start;
  max-width: 15rem;
  padding: 0.75rem 1rem;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  color: #1a202c;
  text-decoration: none;
}

.faq-title {
  font-weight: 700;
}

.faq-text {
  font-size: 0.9rem;
  color: #4a5568;
}

.faq-card:hover .faq-text,
.faq-card:focus-visible .faq-text {
  text-decoration: underline;
}

/* Tabs */
.tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  margin-top: 1.5rem;
  scroll-margin-top: 6rem;
}

.tab {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem;
  background-color: #fff;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  color: #1a202c;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.tab:hover {
  background-color: #f8fafc;
}

.tab[aria-selected='true'] {
  background-color: #f8fafc;
  border-color: var(--nav-bar-bg-color, #1a202c);
  border-width: 3px;
}

.tab-title {
  font-size: 1.2rem;
  font-weight: 700;
}

.tab-text {
  font-size: 0.9rem;
  line-height: 1.4;
  color: #4a5568;
}

.panel {
  margin-top: 1.25rem;
}

/* Sunday morning timeline, matching the What's On calendar */
.timeline {
  --muted: #6b6b6b;
  --rule: #e3e0dc;
  --track: #d6d1ca;
  margin: 0;
  padding: 0;
  list-style: none;
}

.step + .step::before {
  content: '';
  display: block;
  height: 0.9rem;
  margin-left: 0.24rem;
  border-left: 2px dotted var(--track);
}

.step-header {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.3rem 0;
  margin-bottom: 0.35rem;
}

.step-marker {
  flex: 0 0 0.6rem;
  box-sizing: border-box;
  width: 0.6rem;
  height: 0.6rem;
  border: 2px solid var(--muted);
  border-radius: 50%;
  background-color: #fff;
}

.step-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}

/* the line and card hang below the dot */
.step-body {
  position: relative;
  margin-left: calc(0.3rem - 1px);
  left: 0.85rem;
  width: calc(100% - 0.3rem - 0.85rem + 1px);
  font-size: 0.95rem;
  color: #4a5568;
}

.step-body::before {
  content: '';
  position: absolute;
  top: -1px;
  bottom: -1px;
  left: calc(-0.85rem - 1px);
  border-left: 2px solid var(--track);
}

.step-body p {
  margin: 0;
}

.step-body p + p {
  margin-top: 0.5rem;
}

/* Sections */
.block {
  margin-top: 2rem;
  padding: 0.5rem 1rem 0.75rem;
  border-radius: 1rem;
  border: 1px solid var(--nav-bar-bg-color, #1a202c);
  background-color: #f8fafc;
}

/* keeps headings clear of a fixed site header when jumping */
.block,
.children,
.panel h2 {
  scroll-margin-top: 6rem;
}

.block h2 {
  font-size: 1.4rem;
  margin: 0 0 0.5rem;
  color: #1a202c;
}

.children {
  margin-top: 2rem;
}

.children h2,
.panel h2 {
  font-size: 1.15rem;
  margin: 1.25rem 0 0.5rem;
  color: #1a202c;
}

.description {
  margin: 0 0 0.75rem;
}

.additional-info {
  margin: 1rem 0 0;
  color: #4a5568;
}

.additional-info a,
.timeline a {
  color: #1a202c;
  font-weight: 700;
}

/* Simple list (Accessibility) */
.access-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.access-list li {
  display: flex;
  flex-direction: column;
}

.access-list span {
  color: #4a5568;
}

/* Cards (same look as Currently Studying) */
.card {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  background-color: var(--body-bg-color);
  border: 1px solid #ede6d6;
  border-radius: 8px;
  padding: 1.25rem;
}

.card h3,
.card p {
  margin: 0;
}

.card h3 {
  font-size: 1.05rem;
}

.card-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  margin: 0.75rem 0 1rem;
  padding: 0;
  list-style: none;
}

.tag {
  align-self: flex-start;
  padding: 0.1rem 0.7rem;
  border-radius: 999px;
  background-color: #fff;
  border: 1px solid var(--nav-bar-bg-color);
  color: #1a202c;
  font-size: 0.8rem;
  font-weight: 600;
}

/* Desktop styles */
@media (min-width: 600px) {
  .intro {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }

  .card-grid {
    grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  }
}

@media (prefers-reduced-motion: no-preference) {
  :global(html) {
    scroll-behavior: smooth;
  }
}
</style>