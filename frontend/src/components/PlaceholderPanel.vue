<script setup>
// Penanda area konten yang belum dikerjakan. Hapus saat tiket terkait selesai.
defineProps({
  ticket: { type: String, default: '' },
})
</script>

<template>
  <div class="placeholder-panel container">
    <div class="placeholder-panel__box">
      <p class="eyebrow">Sedang disiapkan<template v-if="ticket"> · {{ ticket }}</template></p>
      <p class="placeholder-panel__text"><slot /></p>
    </div>
  </div>
</template>

<style scoped>
.placeholder-panel {
  padding-block: calc(var(--space-8) * 2);
}

.placeholder-panel__box {
  max-width: 44rem;
  margin-inline: auto;
  padding: var(--space-8) var(--space-6);
  border: 2px dashed var(--color-line);
  border-radius: var(--radius-md);
  background-color: var(--color-sand);
  text-align: center;
}

.placeholder-panel__text {
  margin: 0;
  color: var(--color-ink-muted);
}
</style>
