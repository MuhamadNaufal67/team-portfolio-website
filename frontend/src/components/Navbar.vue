<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { site, navLinks } from '@/config/site'

const route = useRoute()
const isOpen = ref(false)
const toggleButton = ref(null)

// Status aktif dihitung dari path, bukan active-class bawaan vue-router:
// /projects/:id adalah route terpisah, jadi link Projects harus dicocokkan
// lewat prefix path. Link `exact` (Home) hanya aktif di path yang persis sama.
function isActive(link) {
  const path = route.path
  if (link.exact) return path === link.to
  return path === link.to || path.startsWith(`${link.to}/`)
}

function toggleMenu() {
  isOpen.value = !isOpen.value
}

function closeMenu({ restoreFocus = false } = {}) {
  if (!isOpen.value) return
  isOpen.value = false
  if (restoreFocus) toggleButton.value?.focus()
}

watch(
  () => route.fullPath,
  () => closeMenu(),
)
</script>

<template>
  <!-- Shell menempati ruang di alur halaman (tinggi = --navbar-offset);
       pill di dalamnya absolut sehingga bisa membesar tanpa menggeser konten. -->
  <header class="navbar-shell" @keydown.esc="closeMenu({ restoreFocus: true })">
    <nav class="navbar" :class="{ 'is-open': isOpen }" aria-label="Navigasi utama">
      <div class="navbar__bar">
        <RouterLink to="/" class="navbar__brand">
          <svg class="navbar__logo" viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" focusable="false">
            <circle class="navbar__logo-gold" cx="10" cy="14" r="9" />
            <circle class="navbar__logo-ink" cx="18" cy="14" r="9" />
          </svg>
          <span class="navbar__brand-name">{{ site.teamName }}</span>
        </RouterLink>

        <button
          ref="toggleButton"
          type="button"
          class="navbar__toggle"
          aria-controls="navbar-menu"
          :aria-expanded="String(isOpen)"
          @click="toggleMenu"
        >
          <span class="sr-only">{{ isOpen ? 'Tutup menu' : 'Buka menu' }}</span>
          <span class="navbar__toggle-bar" aria-hidden="true"></span>
          <span class="navbar__toggle-bar" aria-hidden="true"></span>
          <span class="navbar__toggle-bar" aria-hidden="true"></span>
        </button>
      </div>

      <div id="navbar-menu" class="navbar__menu">
        <ul class="navbar__links">
          <li v-for="link in navLinks" :key="link.to">
            <RouterLink v-slot="{ href, navigate }" :to="link.to" custom>
              <a
                :href="href"
                class="navbar__link"
                :class="{ 'is-active': isActive(link) }"
                :aria-current="isActive(link) ? 'page' : undefined"
                @click="navigate"
              >
                {{ link.label }}
              </a>
            </RouterLink>
          </li>
        </ul>

        <RouterLink to="/contact" class="navbar__cta">
          Hubungi kami
          <svg class="navbar__cta-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
            <path d="M5 11 11 5M6 5h5v5" />
          </svg>
        </RouterLink>
      </div>
    </nav>
  </header>
</template>

<style scoped>
/* ---------- Shell: penahan ruang + sticky ---------- */
.navbar-shell {
  position: sticky;
  top: var(--navbar-gap);
  z-index: 50;
  height: var(--navbar-height);
  margin-block: var(--navbar-gap);
  padding-inline: var(--navbar-gap);
}

/* ---------- Pill ---------- */
.navbar {
  position: absolute;
  top: 0;
  left: var(--navbar-gap);
  right: var(--navbar-gap);
  max-width: var(--container);
  min-height: var(--navbar-height);
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--navbar-border);
  border-radius: var(--radius-pill);
  background-color: var(--navbar-bg-solid);
  box-shadow: var(--shadow-navbar);
  transition: border-radius 0.2s ease;
}

@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
  .navbar {
    background-color: var(--navbar-bg);
    -webkit-backdrop-filter: blur(14px) saturate(1.2);
    backdrop-filter: blur(14px) saturate(1.2);
  }
}

.navbar__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  height: calc(var(--navbar-height) - 2px);
  padding-inline: var(--space-4) var(--space-2);
}

/* ---------- Brand ---------- */
.navbar__brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--tap-min);
  padding-inline: var(--space-1);
  border-radius: var(--radius-pill);
  text-decoration: none;
  color: var(--color-ink);
}

.navbar__logo {
  flex: none;
}

.navbar__logo-gold {
  fill: var(--color-gold);
}

.navbar__logo-ink {
  fill: var(--color-ink);
  mix-blend-mode: multiply;
}

.navbar__brand-name {
  font-family: var(--font-display);
  font-size: 1.1875rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

/* ---------- Hamburger (layar kecil) ---------- */
.navbar__toggle {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  width: var(--tap-min);
  height: var(--tap-min);
  padding: 0;
  border: 0;
  border-radius: var(--radius-pill);
  background-color: transparent;
  color: var(--color-ink);
  cursor: pointer;
}

.navbar__toggle:hover {
  background-color: var(--color-ink-wash-soft);
}

.navbar__toggle-bar {
  display: block;
  width: 20px;
  height: 2px;
  border-radius: 2px;
  background-color: currentColor;
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}

.navbar__toggle[aria-expanded='true'] .navbar__toggle-bar:nth-child(2) {
  transform: translateY(7px) rotate(45deg);
}

.navbar__toggle[aria-expanded='true'] .navbar__toggle-bar:nth-child(3) {
  opacity: 0;
}

.navbar__toggle[aria-expanded='true'] .navbar__toggle-bar:nth-child(4) {
  transform: translateY(-7px) rotate(-45deg);
}

/* ---------- Menu: tersembunyi di layar kecil sampai dibuka ---------- */
.navbar__menu {
  display: none;
}

.navbar.is-open {
  border-radius: var(--radius-xl);
}

.navbar.is-open .navbar__menu {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: 0 var(--space-2) var(--space-3);
}

.navbar__links {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  margin: 0;
  padding: 0;
  list-style: none;
}

.navbar__link {
  display: flex;
  align-items: center;
  min-height: var(--tap-min);
  padding-inline: 14px;
  border-radius: var(--radius-pill);
  font-weight: 500;
  text-decoration: none;
  color: var(--color-ink-muted);
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.navbar__link:hover {
  color: var(--color-ink);
  background-color: var(--color-ink-wash-soft);
}

.navbar__link.is-active {
  color: var(--color-ink);
  font-weight: 600;
  background-color: var(--color-ink-wash);
}

.navbar__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: var(--tap-min);
  padding-inline: var(--space-5);
  border-radius: var(--radius-pill);
  background-color: var(--color-ink);
  color: var(--color-cream);
  font-weight: 500;
  white-space: nowrap;
  text-decoration: none;
  transition: background-color 0.15s ease;
}

.navbar__cta:hover {
  background-color: var(--color-ink-muted);
}

.navbar__cta-icon {
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---------- Layar lebar: satu baris ---------- */
@media (min-width: 48rem) {
  .navbar {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding-right: var(--space-2);
  }

  .navbar__bar {
    padding-right: 0;
  }

  .navbar__toggle {
    display: none;
  }

  .navbar__menu,
  .navbar.is-open .navbar__menu {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: var(--space-2);
    padding: 0;
  }

  .navbar.is-open {
    border-radius: var(--radius-pill);
  }

  .navbar__links {
    flex-direction: row;
    gap: 2px;
  }
}
</style>
