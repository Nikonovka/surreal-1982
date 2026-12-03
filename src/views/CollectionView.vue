<script setup lang="ts">
import collagesData from '../data/collages.json'
import type { Collage } from '../types/collage'

import CollectionHeader from '../components/collection/CollectionHeader.vue'
import CollageCard from '../components/collection/CollageCard.vue'

const collages = collagesData as Collage[]
</script>

<template>
  <main>
    <CollectionHeader />

    <section class="collages">
      <div class="collages-grid">

        <CollageCard
          v-for="collage in collages"
          :key="collage.id"
          :collage="collage"
        />

      </div>
    </section>
  </main>
</template>

<style scoped>
.collages {
  padding-inline: 50px;
  padding-bottom: 70px;
}

.collages-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px 18px;
}
</style>