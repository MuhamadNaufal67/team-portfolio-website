<script setup>
import { computed } from 'vue'

const props = defineProps({
  member: {
    type: Object,
    required: true,
  },
})

// Warna identitas anggota adalah data (members.js), diteruskan sebagai CSS variable.
const cardVars = computed(() => ({
  '--photo-tint': props.member.photoTint,
  '--dot-color': props.member.dotColor,
}))
</script>

<template>
  <RouterLink to="/about" class="member-card" :style="cardVars">
    <div class="member-card__photo">
      <img
        v-if="member.photo"
        :src="member.photo"
        :alt="`Foto ${member.nama}`"
        class="member-card__img"
        loading="lazy"
      />
      <div v-else class="member-card__placeholder" aria-hidden="true">
        <svg class="member-card__silhouette" viewBox="0 0 24 24" width="44" height="44" focusable="false">
          <circle cx="12" cy="8" r="4.5" />
          <path d="M3 22c0-5 4-8.5 9-8.5s9 3.5 9 8.5z" />
        </svg>
        <span class="member-card__placeholder-text">[Foto]</span>
      </div>

      <span class="member-card__number">{{ member.nomor }}</span>
      <span class="member-card__dot" aria-hidden="true"></span>
    </div>

    <span class="member-card__role">{{ member.peran }}</span>
    <span class="member-card__name">{{ member.nama }}</span>
    <span class="member-card__tag">{{ member.tag }}</span>

    <span class="member-card__corner" aria-hidden="true">{{ member.nomor }}</span>
  </RouterLink>
</template>

<style scoped>
.member-card {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 200px;
  height: 296px;
  padding: 10px;
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-card);
  background-color: var(--color-card);
  color: var(--color-ink);
  box-shadow: var(--shadow-member);
  text-decoration: none;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

/* Hover hanya di perangkat ber-mouse, supaya kartu tidak "nyangkut" terangkat setelah di-tap. */
@media (hover: hover) {
  .member-card:hover {
    transform: translateY(-16px);
    box-shadow: var(--shadow-member-raised);
  }
}

.member-card:focus-visible {
  transform: translateY(-16px);
  box-shadow: var(--shadow-member-raised);
  outline-offset: 4px;
}

/* ---------- Foto ---------- */
.member-card__photo {
  position: relative;
  flex: none;
  width: 100%;
  height: 150px;
  border-radius: var(--radius-photo);
  overflow: hidden;
  background-color: var(--photo-tint);
}

.member-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.member-card__placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  height: 100%;
  background-image: linear-gradient(
    135deg,
    var(--photo-tint) 0%,
    color-mix(in srgb, var(--photo-tint) 55%, var(--color-highlight)) 100%
  );
  /* Siluet & teks: versi gelap dari tint, bukan abu-abu netral. */
  color: color-mix(in srgb, var(--photo-tint) 45%, var(--color-ink));
}

.member-card__silhouette {
  fill: currentColor;
  opacity: 0.7;
}

.member-card__placeholder-text {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.member-card__number {
  position: absolute;
  top: var(--space-2);
  left: var(--space-2);
  padding: 3px var(--space-2);
  border-radius: var(--radius-pill);
  background-color: var(--color-ink);
  color: var(--color-cream);
  font-family: var(--font-display);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
}

.member-card__dot {
  position: absolute;
  top: var(--space-2);
  right: var(--space-2);
  width: 12px;
  height: 12px;
  border-radius: var(--radius-pill);
  background-color: var(--dot-color);
  box-shadow: 0 0 0 2px var(--color-cream);
}

/* ---------- Teks ---------- */
.member-card__role {
  margin-top: var(--space-3);
  padding-inline: var(--space-1);
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  white-space: nowrap;
}

.member-card__name {
  margin-top: var(--space-2);
  padding-inline: var(--space-1);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.3;
}

.member-card__tag {
  margin-top: 2px;
  padding-inline: var(--space-1);
  font-size: 12px;
  line-height: 1.3;
  color: var(--color-ink-muted);
}

/* Nomor kecil terbalik di pojok kanan bawah, seperti indeks kartu remi. */
.member-card__corner {
  position: absolute;
  right: var(--space-3);
  bottom: var(--space-2);
  font-family: var(--font-display);
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  color: var(--color-ink-muted);
  transform: rotate(180deg);
  /* Garis bawah penanda arah baca: tanpa ini "06" terbalik terbaca "90". */
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;
}
</style>
