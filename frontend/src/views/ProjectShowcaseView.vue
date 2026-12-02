<script setup>
import PageHero from '@/components/PageHero.vue'
import PlaceholderPanel from '@/components/PlaceholderPanel.vue'
</script>

<template>
  <PageHero
    eyebrow="PROJECTS"
    title="Proyek yang kami kerjakan."
    lead="Kumpulan proyek tim, lengkap dengan kategori dan teknologi yang dipakai."
  />
  <PlaceholderPanel ticket="SCRUM-28, SCRUM-33">
    Grid ProjectCard, pencarian, dan filter kategori.
  </PlaceholderPanel>
</template>
