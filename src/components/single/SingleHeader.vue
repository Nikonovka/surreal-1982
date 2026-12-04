
<script setup lang="ts">
defineProps<{
  prevSlug: string | null
  nextSlug: string | null
}>()
</script>

<template>
  <header class="single-header">
    <nav>
      <!-- Попередній колаж -->
      <RouterLink
        v-if="prevSlug"
        :to="{ name: 'collage', params: { slug: prevSlug } }"
        class="arrow-link"
        aria-label="Попередній колаж"
      >
        <svg width="16" height="8" viewBox="0 0 16 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0.5 3.68164V4.18164H15.5V3.68164V3.18164H0.5V3.68164ZM0.146447 3.32809C-0.0488155 3.52335 -0.0488155 3.83993 0.146447 4.03519L3.32843 7.21717C3.52369 7.41244 3.84027 7.41244 4.03553 7.21717C4.2308 7.02191 4.2308 6.70533 4.03553 6.51007L1.20711 3.68164L4.03553 0.853214C4.2308 0.657951 4.2308 0.341369 4.03553 0.146107C3.84027 -0.0491555 3.52369 -0.0491555 3.32843 0.146107L0.146447 3.32809Z"
            fill="black"
          />
        </svg>
      </RouterLink>

      <span v-else class="arrow-link disabled" aria-label="Немає попереднього колажу">
        <svg width="16" height="8" viewBox="0 0 16 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0.5 3.68164V4.18164H15.5V3.68164V3.18164H0.5V3.68164ZM0.146447 3.32809C-0.0488155 3.52335 -0.0488155 3.83993 0.146447 4.03519L3.32843 7.21717C3.52369 7.41244 3.84027 7.41244 4.03553 7.21717C4.2308 7.02191 4.2308 6.70533 4.03553 6.51007L1.20711 3.68164L4.03553 0.853214C4.2308 0.657951 4.2308 0.341369 4.03553 0.146107C3.84027 -0.0491555 3.52369 -0.0491555 3.32843 0.146107L0.146447 3.32809Z"
            fill="black"
          />
        </svg>
      </span>

      <!-- Посилання на головну -->
      <RouterLink :to="{ name: 'home' }" class="text-link">
        про проєкт
      </RouterLink>

      <!-- Посилання на колекцію -->
      <RouterLink :to="{ name: 'collection' }" class="text-link">
        колекція
      </RouterLink>

      <!-- Наступний колаж -->
      <RouterLink
        v-if="nextSlug"
        :to="{ name: 'collage', params: { slug: nextSlug } }"
        class="arrow-link"
        aria-label="Наступний колаж"
      >
        <svg width="16" height="8" viewBox="0 0 16 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M15 3.68164L15 3.18164L4.37114e-08 3.18164L0 3.68164L-4.37114e-08 4.18164L15 4.18164L15 3.68164ZM15.3536 4.03519C15.5488 3.83993 15.5488 3.52335 15.3536 3.32809L12.1716 0.146106C11.9763 -0.0491557 11.6597 -0.0491558 11.4645 0.146106C11.2692 0.341369 11.2692 0.657951 11.4645 0.853213L14.2929 3.68164L11.4645 6.51007C11.2692 6.70533 11.2692 7.02191 11.4645 7.21717C11.6597 7.41244 11.9763 7.41244 12.1716 7.21717L15.3536 4.03519Z"
            fill="black"
          />
        </svg>
      </RouterLink>

      <span v-else class="arrow-link disabled" aria-label="Немає наступного колажу">
        <svg width="16" height="8" viewBox="0 0 16 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M15 3.68164L15 3.18164L4.37114e-08 3.18164L0 3.68164L-4.37114e-08 4.18164L15 4.18164L15 3.68164ZM15.3536 4.03519C15.5488 3.83993 15.5488 3.52335 15.3536 3.32809L12.1716 0.146106C11.9763 -0.0491557 11.6597 -0.0491558 11.4645 0.146106C11.2692 0.341369 11.2692 0.657951 11.4645 0.853213L14.2929 3.68164L11.4645 6.51007C11.2692 6.70533 11.2692 7.02191 11.4645 7.21717C11.6597 7.41244 11.9763 7.41244 12.1716 7.21717L15.3536 4.03519Z"
            fill="black"
          />
        </svg>
      </span>
    </nav>
  </header>
</template>

<style scoped>
.single-header {
  padding-block: 70px;
}

.single-header nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 302px;
  margin: 0 auto;
}

.arrow-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 8px;
  flex-shrink: 0;
  cursor: pointer;
}

.arrow-link svg {
  display: block;
  width: 16px;
  height: 8px;
}

.arrow-link.disabled {
  opacity: 0.2;
  pointer-events: none;
}

.text-link {
  color: #000;
  font-weight: 600;
  font-size: 8px;
  line-height: 16px;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  text-decoration: none;
}
</style>
