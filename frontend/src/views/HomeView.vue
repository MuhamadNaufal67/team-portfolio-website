<script setup>
import MemberCard from '@/components/MemberCard.vue'
import { members } from '@/data/members'

// Posisi kipas per kartu (urut kiri ke kanan).
const FAN = [
  { rotate: -12, shift: 36 },
  { rotate: -7, shift: 10 },
  { rotate: -2.5, shift: 0 },
  { rotate: 2.5, shift: 0 },
  { rotate: 7, shift: 10 },
  { rotate: 12, shift: 36 },
]

function fanStyle(index) {
  const pos = FAN[index] ?? { rotate: 0, shift: 0 }
  return {
    '--fan-rotate': `${pos.rotate}deg`,
    '--fan-shift': `${pos.shift}px`,
    '--fan-order': index,
  }
}
</script>

<template>
  <section class="hero surface-sunrise" aria-labelledby="hero-title">
    <div class="hero__intro container">
      <p class="chip">TIM 6 ORANG · UI LANJUT · TELKOM UNIVERSITY</p>
      <h1 id="hero-title" class="hero__title">Portofolio Kelompok 7.</h1>
      <p class="hero__lead">
        Tiap kartu adalah satu anggota. Pilih satu untuk melihat peran dan fitur yang dipegangnya.
      </p>
    </div>

    <ul class="hero__deck" aria-label="Anggota tim">
      <li
        v-for="(member, index) in members"
        :key="member.id"
        class="hero__slot"
        :style="fanStyle(index)"
      >
        <MemberCard :member="member" />
      </li>
    </ul>

    <p class="hero__hint">
      <span class="hero__hint-touch">Geser untuk melihat semua kartu <span aria-hidden="true">→</span></span>
      <span class="hero__hint-fan">Pilih kartu <span aria-hidden="true">↑</span></span>
    </p>
  </section>
</template>

<style scoped>
.hero {
  /* Hero ditarik ke atas sejauh ruang navbar, supaya gradient terlihat di balik navbar pill. */
  margin-top: calc(-1 * var(--navbar-offset));
  padding-top: var(--navbar-offset);
  padding-bottom: var(--space-6);
  /* Pengaman: kartu yang berputar tidak boleh memicu scroll horizontal halaman. */
  overflow-x: clip;
}

.hero__intro {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: var(--space-6);
  text-align: center;
}

/* Chip muat satu baris di layar 360px. */
.hero__intro .chip {
  margin-bottom: var(--space-3);
  font-size: clamp(0.625rem, 2.9vw, 0.8125rem);
  letter-spacing: 0.04em;
  white-space: nowrap;
}

.hero__title {
  max-width: 14ch;
  margin-bottom: var(--space-3);
  font-size: clamp(2.25rem, 6vw, 3.75rem);
  line-height: 1.02;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.hero__lead {
  max-width: 34rem;
  margin: 0;
  font-size: clamp(1rem, 2.2vw, 1.125rem);
  line-height: 1.5;
  color: var(--color-ink);
  text-wrap: pretty;
}

.hero__hint {
  margin: calc(-1 * var(--space-4)) 0 0;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-align: center;
  text-transform: uppercase;
  color: var(--color-ink);
}

.hero__hint-fan {
  display: none;
}

/* ---------- Di bawah 1024px: baris kartu yang bisa digeser, tanpa rotasi ---------- */
.hero__deck {
  display: flex;
  gap: var(--space-4);
  margin: var(--space-4) 0 0;
  /* Ruang atas untuk kartu yang diangkat 16px, ruang bawah untuk bayangan kartu
     (area scroll memotong apa pun di luar padding). */
  padding: var(--space-6) var(--space-4) calc(var(--space-8) + var(--space-4));
  list-style: none;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: var(--space-4);
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  /* Tepi memudar: isyarat bahwa masih ada kartu di luar layar. */
  mask-image: linear-gradient(90deg, transparent 0, black var(--space-4), black calc(100% - var(--space-8)), transparent 100%);
}

.hero__deck::-webkit-scrollbar {
  display: none;
}

.hero__slot {
  flex: none;
  scroll-snap-align: start;
}

/* ---------- 1024px ke atas: kipas ---------- */
@media (min-width: 64rem) {
  .hero__intro {
    padding-top: var(--space-8);
  }

  /* Judul satu baris di layar lebar: menghemat tinggi agar kipas terlihat utuh. */
  .hero__title {
    max-width: none;
  }

  .hero__deck {
    justify-content: center;
    gap: 0;
    margin-top: var(--space-2);
    padding: var(--space-6) var(--space-4) 56px;
    overflow: visible;
    scroll-snap-type: none;
    mask-image: none;
    /* Lebar kipas ±1120px (6 × 200 − 5 × 40 + kemiringan): dikecilkan sedikit di 1024–1151px. */
    zoom: 0.88;
  }

  .hero__slot {
    position: relative;
    /* Kartu kanan menumpuk di atas kartu kiri: sisi kiri (nomor, peran, nama) tiap kartu selalu terlihat. */
    z-index: calc(var(--fan-order) + 1);
    transform-origin: bottom center;
    transform: translateY(var(--fan-shift)) rotate(var(--fan-rotate));
    animation: deal 0.7s cubic-bezier(0.2, 0.75, 0.25, 1) backwards;
    animation-delay: calc(var(--fan-order) * 70ms + 120ms);
  }

  .hero__slot + .hero__slot {
    margin-left: -40px;
  }

  /* Kartu diluruskan & diangkat di dalam slot yang diam, jadi area hover tidak ikut
     bergeser (tidak berkedip di tepi kartu). */
  .hero__slot .member-card {
    transform-origin: bottom center;
  }

  .hero__slot:focus-within {
    z-index: 10;
  }

  .hero__slot:focus-within .member-card {
    transform: rotate(calc(-1 * var(--fan-rotate))) translateY(-16px);
    box-shadow: var(--shadow-member-raised);
  }

  .hero__hint-touch {
    display: none;
  }

  .hero__hint-fan {
    display: inline;
  }
}

@media (min-width: 64rem) and (hover: hover) {
  .hero__slot:hover {
    z-index: 10;
  }

  .hero__slot:hover .member-card {
    transform: rotate(calc(-1 * var(--fan-rotate))) translateY(-16px);
    box-shadow: var(--shadow-member-raised);
  }
}

@media (min-width: 72rem) {
  .hero__deck {
    zoom: 1;
  }
}

/* Momen pembuka: kartu "dibagikan" dari tumpukan ke posisi kipas. */
@keyframes deal {
  from {
    opacity: 0;
    transform: translateY(140px) rotate(0deg);
  }
}
</style>
