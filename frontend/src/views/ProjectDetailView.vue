<script setup>
defineProps({
  id: { type: String, required: true },
})
</script>

<template>
  <section>
    <h1>Project Detail</h1>
    <p>Placeholder: detail proyek dengan id {{ id }} (SCRUM-28).</p>
    <RouterLink to="/projects">Kembali ke daftar proyek</RouterLink>
  </section>
</template>
