<script setup>
import { site, navLinks } from '@/config/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer__inner container">
      <div class="footer__identity">
        <p class="footer__team">{{ site.teamName }}</p>
        <p class="footer__meta">{{ site.course }} · {{ site.campus }}</p>
      </div>

      <nav aria-label="Navigasi footer">
        <ul class="footer__links">
          <li v-for="link in navLinks" :key="link.to">
            <RouterLink :to="link.to" class="footer__link">{{ link.label }}</RouterLink>
          </li>
        </ul>
      </nav>
    </div>

    <div class="footer__bottom container">
      <p>© {{ year }} {{ site.teamName }}. Dibuat untuk mata kuliah {{ site.course }}.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: var(--space-8);
  padding-block: var(--space-8) var(--space-6);
  background-color: var(--color-ink);
  color: var(--color-footer-text);
}

.footer__inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.footer__team {
  margin: 0 0 var(--space-1);
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-cream);
}

.footer__meta {
  margin: 0;
}

.footer__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1) var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__link {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap-min);
  min-width: var(--tap-min);
  padding-inline: var(--space-2);
  border-radius: var(--radius-sm);
  color: var(--color-footer-text);
  text-decoration: none;
}

.footer__link:hover {
  color: var(--color-gold);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.footer__link:focus-visible {
  outline-color: var(--color-gold);
}

.footer__bottom {
  margin-top: var(--space-6);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-footer-divider);
  font-size: 0.875rem;
}

.footer__bottom p {
  margin: 0;
}

@media (min-width: 48rem) {
  .footer__inner {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
