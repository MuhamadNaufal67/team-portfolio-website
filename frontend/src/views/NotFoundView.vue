<script setup>
import PageHero from '@/components/PageHero.vue'
</script>

<template>
  <PageHero
    eyebrow="404"
    title="Halaman tidak ditemukan."
    lead="Alamat yang kamu buka tidak ada atau sudah dipindahkan."
  >
    <RouterLink to="/" class="btn btn--primary">Kembali ke Home</RouterLink>
  </PageHero>
</template>
