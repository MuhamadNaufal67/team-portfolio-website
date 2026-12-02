<script setup>
import PageHero from '@/components/PageHero.vue'
import PlaceholderPanel from '@/components/PlaceholderPanel.vue'

defineProps({
  id: { type: String, required: true },
})
</script>

<template>
  <PageHero eyebrow="PROJECT DETAIL" :title="`Proyek #${id}`">
    <RouterLink to="/projects" class="btn btn--ghost">
      <span aria-hidden="true">←</span> Kembali ke daftar proyek
    </RouterLink>
  </PageHero>
  <PlaceholderPanel ticket="SCRUM-22, SCRUM-66">Detail proyek dengan id {{ id }}.</PlaceholderPanel>
</template>
