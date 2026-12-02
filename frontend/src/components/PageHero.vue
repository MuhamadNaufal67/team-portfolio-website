<script setup>
// Header halaman bergaya hero Home (latar gradient emas), versi lebih ringkas.
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  lead: { type: String, default: '' },
})
</script>

<template>
  <section class="page-hero surface-sunrise">
    <div class="page-hero__inner container">
      <p v-if="eyebrow" class="chip eyebrow">{{ eyebrow }}</p>
      <h1 class="page-hero__title">{{ title }}</h1>
      <p v-if="lead" class="page-hero__lead">{{ lead }}</p>
      <div v-if="$slots.default" class="page-hero__actions">
        <slot />
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Sama seperti hero Home: header ditarik ke belakang navbar pill, supaya gradient
   tampil di balik navbar (tanpa strip paper dan garis potong di atasnya). */
.page-hero {
  margin-top: calc(-1 * var(--navbar-offset));
  padding-top: var(--navbar-offset);
}

.page-hero__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-block: var(--space-6) calc(var(--space-8) + var(--space-4));
  text-align: center;
}

@media (min-width: 48rem) {
  .page-hero__inner {
    padding-block: var(--space-6) calc(var(--space-8) + var(--space-2));
  }
}

/* .chip menimpa warna ochre bawaan .eyebrow dengan ink (kontras ≥ 9:1 di atas gradient).
   Kelas .eyebrow dipertahankan hanya sebagai penanda semantik/test. */
.page-hero__inner .chip {
  margin-bottom: var(--space-3);
  font-size: 0.8125rem;
  letter-spacing: 0.06em;
  text-transform: none;
  color: var(--color-ink);
}

.page-hero__title {
  max-width: 22ch;
  margin-bottom: var(--space-3);
  font-size: clamp(2rem, 5.5vw, 3.25rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.page-hero__lead {
  max-width: 36rem;
  margin: 0;
  font-size: clamp(1rem, 2.2vw, 1.125rem);
  line-height: 1.5;
  color: var(--color-ink);
  text-wrap: pretty;
}

.page-hero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  margin-top: var(--space-4);
}
</style>
