<template>
  <div>
    <div class="text-content">

      <section class="im-new">
        <header class="intro">
          <div class="intro-main">
            <h1>I'm New</h1>

            <nav class="jump" aria-label="On this page">
              <a href="#accessibility">Accessibility</a>
              <a href="#sunday-morning">Sunday morning</a>
              <a href="#children">Children</a>
            </nav>
          </div>

          <NuxtLink class="faq-card" to="/faq/">
            <span class="faq-title">Not sure what to expect?</span>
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
          On a Sunday morning you will be greeted by some of our Church members, who will be more than happy to help you.
        </p>
        <p class="description">
          If you would like to learn more about Christianity, please speak to our Pastor.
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

        <section id="sunday-morning" class="block template-sunday-morning" aria-labelledby="sunday-heading">
          <h2 id="sunday-heading">What generally happens on a Sunday morning</h2>
          <p class="description">
            If you have never been to a church service before, do not worry. Here is what happens, step by step.
            Our service is traditional in style. You are welcome to join in as much as you feel comfortable.
          </p>

          <ul class="access-list">
            <li>
              <strong>Welcome</strong>
              <span>Someone will greet you at the door and help you find a seat. The service begins with a short welcome and a prayer.</span>
            </li>
            <li>
              <strong>Singing hymns</strong>
              <span>A hymn is a song of praise to God. We sing several hymns together during the service, generally a mix of old and modern. The words are about who God is and what he has done. We tend to stand to sing and sit to listen. If you are not sure what to do, just follow the lead of those around you.</span>
            </li>
            <li>
              <strong>Bible reading</strong>
              <span>The Bible is the book that Christians believe is God's word. A short part of it is read out loud, and you are welcome to follow along in your own Bible or in a Bible that belongs to the Church. The page number of the Church Bible is often announced before the reading.</span>
            </li>
            <li>
              <strong>Prayer</strong>
              <span>Prayer means talking to God. One person prays out loud and everyone else listens quietly. Many people close their eyes and bow their heads, but you can simply sit quietly. At the end, people often say "Amen", which means "let it be so".</span>
            </li>
            <li>
              <strong>Children's talk</strong>
              <span>This is a short talk aimed at the children, explaining something from the Bible in a simple way. Everyone is welcome to listen.</span>
            </li>
            <li>
              <strong>Notices</strong>
              <span>These are short announcements about what is happening in the life of the church, such as meetings and events during the week. You do not need to do anything. If something sounds interesting, feel free to ask someone about it afterwards.</span>
            </li>
            <li id="children" class="children-step">
              <strong>Children during the third hymn</strong>
              <span>Children are very welcome at Enon. While we sing the third hymn, children can leave the room—if you are not sure where to go, ask someone and they will be glad to help.</span>
            </li>
          </ul>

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

          <ul class="access-list">
            <li>
              <strong>The sermon</strong>
              <span>A sermon is a talk. The preacher explains the part of the Bible that was read, in plain words, and shows what it means for our lives. It is the main part of the service. You do not need to know the Bible already to listen.</span>
            </li>
            <li>
              <strong>Closing</strong>
              <span>The service often ends with a closing hymn and a final prayer.</span>
            </li>
            <li>
              <strong>Afterwards</strong>
              <span>Light refreshments are available, and it is a good time to say hello. Questions are very welcome. If you would like to know more about Christianity, please speak to our Pastor.</span>
            </li>
          </ul>

          <p class="additional-info">
            Feeling unsure at any point? Just ask one of our church members. They will be happy to help.
          </p>
        </section>

      </section>

    </div>
  </div>
</template>

<script setup>
import { useHead } from 'nuxt/app'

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

/* Jump links */
.jump {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0;
}

.jump a {
  padding: 0.25rem 0.8rem;
  border: 1px solid #e2e8f0;
  border-radius: 999px;
  color: #1a202c;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
}

.jump a:hover,
.jump a:focus-visible {
  background-color: #f8fafc;
  text-decoration: underline;
}

/* Sections */
.block {
  margin-top: 2rem;
  /* keeps the heading clear of a fixed site header when jumping */
  scroll-margin-top: 6rem;
}

.template-sunday-morning {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.5rem;
}

.block h2 {
  font-size: 1.4rem;
  margin: 0 0 0.5rem;
  color: #1a202c;
}

.description {
  margin: 0 0 0.75rem;
}

.additional-info {
  margin: 1rem 0 0;
  color: #4a5568;
}

.additional-info a {
  color: #1a202c;
  font-weight: 700;
}

/* Simple lists (Sunday morning, Accessibility) */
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

.children-step {
  scroll-margin-top: 6rem;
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