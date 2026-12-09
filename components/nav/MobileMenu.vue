<script setup lang="ts">
import navItems from '../../data/NavigationLinks'

defineProps<{
  mobileMenuOpen: boolean
  mobileSubmenuOpen: string | null
  toggleMobileSubmenu: (title: string) => void
  closeMobileMenu: () => void
}>()
</script>

<template>
  <Transition name="mobile-menu">
    <div v-if="mobileMenuOpen" class="mobile-menu">
      <div class="mobile-menu-content">
        <div
          v-for="item in navItems"
          :key="item.title"
          class="mobile-nav-item"
        >
          <!-- Normal link -->
          <NuxtLink
            v-if="!item.submenu"
            :to="item.link"
            prefetch
            class="mobile-nav-link"
            @click="closeMobileMenu"
          >
            {{ item.title }}
          </NuxtLink>

          <!-- Link with submenu -->
          <div v-else>
            <div class="mobile-submenu-row">
              <NuxtLink
                :to="item.link"
                prefetch
                class="mobile-nav-link-submenu"
                @click="closeMobileMenu"
              >
                {{ item.title }}
              </NuxtLink>
              <button
                type="button"
                class="arrow-container"
                :aria-label="`Toggle ${item.title} submenu`"
                :aria-expanded="mobileSubmenuOpen === item.title"
                @click="toggleMobileSubmenu(item.title)"
              >
                <svg
                  class="submenu-arrow"
                  :class="{ 'submenu-arrow-open': mobileSubmenuOpen === item.title }"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>

            <div v-if="mobileSubmenuOpen === item.title" class="mobile-submenu">
              <NuxtLink
                v-for="subitem in item.submenu"
                :key="subitem.title"
                :to="subitem.link"
                prefetch
                class="mobile-submenu-link"
                @click="closeMobileMenu"
              >
                {{ subitem.title }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.mobile-menu {
  background-color: var(--nav-mobile-bg, #fff);
}

.mobile-menu-content {
  padding: 0 0 0.25rem 0;
}

.mobile-nav-item {
  margin-bottom: 0.25rem;
}

.mobile-nav-item .mobile-nav-link {
  display: block;
  padding: 0.5rem 0.75rem;
  font-size: 1rem;
  font-weight: 500;
  color: var(--nav-text-color);
  text-decoration: none;
  border-bottom: 1px solid #ccc;
}

/* Remove border for the last top-level link in the menu */
.mobile-menu-content > .mobile-nav-item:last-of-type > .mobile-nav-link {
  border-bottom: none;
  padding-bottom: 0;
}

/* Row containing the title link and the arrow button */
.mobile-submenu-row {
  display: flex;
  align-items: stretch;
  border-bottom: 1px solid #ccc;
}

.mobile-nav-link-submenu {
  flex: 1;
  display: block;
  padding: 0.5rem 0.75rem;
  font-size: 1rem;
  font-weight: 500;
  color: var(--nav-text-color);
  text-decoration: none;
}

.arrow-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.75rem;
  background: transparent;
  border: none;
  border-left: 1px solid #bbb;
  color: var(--nav-text-color);
  cursor: pointer;
}

.submenu-arrow {
  height: 1.25rem;
  width: 1.25rem;
  transition: transform 0.3s;
}

.submenu-arrow-open {
  transform: rotate(180deg);
}

.mobile-submenu {
  padding-left: 1rem;
}

.mobile-submenu-link {
  display: block;
  padding: 0.75rem;
  font-size: 0.875rem;
  text-decoration: none;
  color: var(--nav-text-color);
  border-bottom: 1px solid #ccc;
}

/* Transition */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Must match DesktopNav and MobileMenuButton */
@media (min-width: 1200px) {
  .mobile-menu {
    display: none;
  }
}
</style>