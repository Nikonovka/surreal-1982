<script setup lang="ts">
import type { Collage } from '../../types/collage'

defineProps<{
    collage: Collage
}>()

const baseUrl = import.meta.env.BASE_URL
</script>

<template>
    <RouterLink class="collage" :to="{ name: 'collage', params: { slug: collage.slug } }">
        <div class="collage-image">
            <img :src="`${baseUrl}${collage.archiveImage}`" :alt="collage.title" />
        </div>

        <h6>{{ collage.title }}</h6>
        <span>{{ collage.price }} грн</span>

        <div class="collage-btn">
            <span>переглянути</span>
        </div>
    </RouterLink>
</template>

<style scoped>
.collage {
    display: flex;
    flex-direction: column;
    gap: 2px;
    cursor: pointer;
}

.collage-attr {
    margin-top: 3px;
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.collage h6 {
    color: #000000;
    font-weight: 800;
    font-size: 9px;
    line-height: 100%;
    text-transform: uppercase;
    margin-top: 5px;
}

.collage span {
    margin-top: auto;
    color: #000000;
    font-weight: 400;
    font-size: 10px;
    line-height: 100%;
    text-transform: uppercase;
}

.collage-btn {
    margin-top: 8px;
}

.collage-btn span {
    display: block;
    width: 100%;
    text-align: center;
    color: #ffffff;
    background-color: #000000;
    font-weight: 800;
    font-size: 10px;
    line-height: 100%;
    padding: 5.5px;
}

.collage-image {
    display: flex;
    max-height: 188px;
}

.collage-image img {
    width: 100%;
}
</style>