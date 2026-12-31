<template>
  <nav class="navbar">
    <div class="navbar-container">
      <div class="navbar-content">
        <!-- Logo/Brand -->
        <div class="navbar-brand">
          <NuxtLink to="/" class="brand-link" @click="closeMobileMenu">
            Enon Baptist Church
          </NuxtLink>
        </div>
        <DesktopNav />
        <MobileMenuButton
          :mobile-menu-open="mobileMenuOpen"
          :toggle-menu="toggleMobileMenu"
        />
      </div>
    </div>
    <MobileMenu
      :mobile-menu-open="mobileMenuOpen"
      :mobile-submenu-open="mobileSubmenuOpen"
      :toggle-mobile-submenu="toggleMobileSubmenu"
      :close-mobile-menu="closeMobileMenu"
    />
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import DesktopNav from './DesktopNav.vue'
import MobileMenuButton from './MobileMenuButton.vue'
import MobileMenu from './MobileMenu.vue'

const mobileMenuOpen = ref(false)
const mobileSubmenuOpen = ref<string | null>(null)

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
  if (!mobileMenuOpen.value) {
    mobileSubmenuOpen.value = null
  }
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
  mobileSubmenuOpen.value = null
}

const toggleMobileSubmenu = (title: string) => {
  mobileSubmenuOpen.value = mobileSubmenuOpen.value === title ? null : title
}
</script>

<style scoped>
nav {
  --nav-bar-bg-color: #84c4f4;
  --nav-text-color: #333;
  --nav-bar-hover-color: #125a83;
  --mobile-bg: #fff;
  --submenu-bg: #fff;
  --submenu-text: #333;
  --submenu-hover: #f3f4f6;
  --shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

/* @font-face {
  font-family: 'Inter';
  src: url('/fonts/Inter_Tight/static/InterTight-Regular.ttf') format('truetype'),
       url('/fonts/Inter_Tight/static/InterTight-Black.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
  font-display: swap;
} */

.navbar {
  background-color: var(--nav-bar-bg-color);
  color: #1f2937;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.navbar-container {
  margin: 0 auto;
  padding: 0 1rem;
}

.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-brand {
  flex-shrink: 0;
}

.brand-link {
  font-size: 1.25rem;
  font-weight: bold;
  color: #1f2937;
  text-decoration: none;
  transition: color 0.3s;
}

@media (hover: hover) {
  .brand-link:hover {
    color: #bfdbfe;
  }
}

/* Desktop/mobile visibility is owned by DesktopNav, MobileMenuButton and MobileMenu. */
</style>