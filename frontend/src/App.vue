<script setup>
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
</script>

<template>
  <!-- Kolom setinggi layar: <main> mengisi sisa ruang sehingga footer selalu di dasar,
       juga di halaman yang isinya pendek. -->
  <div class="app-shell">
    <a href="#konten" class="skip-link">Lewati ke konten utama</a>
    <Navbar />
    <main id="konten" class="app-shell__main" tabindex="-1">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* fallback browser tanpa dukungan dvh */
  min-height: 100dvh;
}

.app-shell__main {
  flex: 1 0 auto;
}

.skip-link {
  position: absolute;
  top: var(--space-2);
  left: var(--space-2);
  z-index: 100;
  display: inline-flex;
  align-items: center;
  min-height: var(--tap-min);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-sm);
  background-color: var(--color-ink);
  color: var(--color-cream);
  font-weight: 600;
  text-decoration: none;
  transform: translateY(-200%);
}

.skip-link:focus {
  transform: translateY(0);
}

main:focus {
  outline: none;
}
</style>
