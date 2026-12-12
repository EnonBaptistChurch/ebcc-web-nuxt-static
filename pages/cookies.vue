<script setup lang="ts">
useSeoMeta({
  title: 'Cookie Notice | Enon Baptist Church',
  description:
    'How the Enon Baptist Church website uses cookies and similar technologies. We set no non-essential cookies unless you choose to load an optional feature.',
})

// TODO: update this whenever the page is reviewed
const reviewed = '28 November 2026'
</script>

<!--
  BEFORE PUBLISHING, verify in browser DevTools (Application > Cookies / Local storage, and Network):
  1. Load the home page in a fresh private window. Are any cookies or local storage items set?
  2. Does the sermon audio player (Spotify/Anchor/CloudFront) set anything, or only load audio?
  3. Does the contact form (Netlify Forms or a function) set anything?
  4. Fonts, analytics, or any other third-party scripts?
  Then adjust the "What we use" table to match reality.
-->

<template>
  <main class="cookie-notice">
    <h1>Cookie Notice</h1>
    <p><small>Last reviewed: {{ reviewed }}</small></p>

    <h2>The short version</h2>
    <p>
      We do not use cookies to track you, to show adverts, or to build a profile of our
      visitors. Because we do not set any non-essential cookies when you visit, we do not show a
      cookie banner.
    </p>
    <p>
      A few optional features, such as an interactive map, are provided by other companies.
      They stay switched off until you click to turn them on. If you never click, nothing from
      those companies is loaded.
    </p>

    <h2>What are cookies?</h2>
    <p>
      Cookies are small text files that a website stores on your device. Similar technologies,
      such as local storage, do the same job. Some are needed for a site to work. Others are
      used to remember choices, measure visits or show advertising.
    </p>
    <p>
      In the UK, the Privacy and Electronic Communications Regulations (PECR) say we must ask
      for your consent before using cookies or similar technologies that are not strictly
      necessary. Our approach is to avoid them unless you ask for a feature that needs them.
    </p>

    <h2>What we use</h2>

    <table>
      <thead>
        <tr>
          <th scope="col">Feature</th>
          <th scope="col">When it loads</th>
          <th scope="col">What may happen</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">This website</th>
          <td>Always</td>
          <td>
            We do not set cookies for tracking, advertising or analytics. Our hosting provider
            (Netlify) keeps standard server logs, which can include your IP address, for
            security and to keep the site running.
          </td>
        </tr>
        <tr>
          <th scope="row">Google Maps (Find Us page and home page)</th>
          <td>Only after you click <strong>Show map</strong></td>
          <td>
            Google may set cookies and will receive your IP address and device information.
            See
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer"
              >Google’s Privacy Policy</a
            >.
          </td>
        </tr>
        <tr>
          <th scope="row">Sermon audio player</th>
          <td>When you press play</td>
          <td>
            Audio is delivered by our podcast host (Spotify for Podcasters) through Amazon CloudFront. 
            Pressing play makes your device contact these services, which will receive your IP address and device details. 
            We have found no cookies set by this.
          </td>
        </tr>
        <tr>
          <th scope="row">Contact form</th>
          <td>When you send a message</td>
          <td>
            We use Cloudflare Turnstile to check that a message is sent by a person and not an automated bot. 
            This means Cloudflare receives your IP address, browser details and our website address when the form is shown. 
            We have found no cookies set by this.
            When you send a message, your name, email address and message are sent securely to our email provider (Mailjet) and delivered to our church leadership so we can reply. We do not store them on the website itself.
          </td>
        </tr>
      </tbody>
    </table>

    <h2>Links to other websites</h2>
    <p>
      Our site links to other services, including Zoom for our evening service, Spotify and
      other Christian organisations. These are separate websites with their own cookies and
      privacy policies. Once you follow a link, we are not responsible for how that site works.
    </p>

    <h2>Your choices</h2>
    <ul>
      <li>Do not click to load optional features, and nothing extra is loaded.</li>
      <li>
        You can delete or block cookies in your browser settings. The ICO explains how at
        <a
          href="https://ico.org.uk/for-the-public/online/cookies/"
          target="_blank"
          rel="noopener noreferrer"
          >ico.org.uk</a
        >.
      </li>
      <li>
        If you reload the page, optional features go back to being switched off.
      </li>
    </ul>

    <h2>Changes to this notice</h2>
    <p>
      If we add a feature that uses cookies or similar technologies, we will update this notice
      and make sure it is switched off until you choose to use it.
    </p>
  </main>
</template>

<style scoped>
.cookie-notice {
  max-width: 48rem;
  margin: 0 auto;
  padding: 1.5rem 1rem 3rem;
  line-height: 1.6;
}
.cookie-notice h2 {
  margin-top: 2rem;
}
.cookie-notice table {
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
}
.cookie-notice th,
.cookie-notice td {
  padding: 0.6rem;
  text-align: left;
  vertical-align: top;
  border: 1px solid currentColor;
}
@media (max-width: 40rem) {
  .cookie-notice table {
    display: block;
    overflow-x: auto;
  }
}
a {
  color: var(--accent);
  font-weight: 600;
} 
</style>