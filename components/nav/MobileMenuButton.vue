<script setup lang="ts">
defineProps<{
  mobileMenuOpen: boolean
  toggleMenu: () => void
}>()
</script>

<template>
  <div class="mobile-menu-button">
    <button
      type="button"
      class="burger-button"
      :aria-label="mobileMenuOpen ? 'Close menu' : 'Open menu'"
      :aria-expanded="mobileMenuOpen"
      @click="toggleMenu"
    >
      <svg
        v-if="!mobileMenuOpen"
        class="burger-icon"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
      <svg
        v-else
        class="burger-icon"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.mobile-menu-button {
  display: block;
}

.burger-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  border-radius: 0.375rem;
  border: none;
  background: transparent;
  color: var(--nav-text-color);
  cursor: pointer;
  transition: background-color 0.3s;
}

.burger-icon {
  height: 1.5rem;
  width: 1.5rem;
}

/* Must match DesktopNav and MobileMenu */
@media (min-width: 1200px) {
  .mobile-menu-button {
    display: none;
  }
}
</style>