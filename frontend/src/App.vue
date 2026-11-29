<script setup>
// Navigasi sementara untuk development. Diganti oleh komponen Navbar (SCRUM-19).
</script>

<template>
  <nav class="dev-nav">
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/about">About</RouterLink>
    <RouterLink to="/projects">Projects</RouterLink>
    <RouterLink to="/contact">Contact</RouterLink>
  </nav>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
.dev-nav {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #ddd;
}
</style>
