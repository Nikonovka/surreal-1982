<script setup lang="ts">
import type { Collage } from '../../types/collage'

defineProps<{
    collage: Collage
}>()

const baseUrl = import.meta.env.BASE_URL
</script>

<template>
    <div class="collage">

        <div class="collage-image">
            <img :src="`${baseUrl}${collage.archiveImage}`" :alt="collage.title" />
        </div>

        <div class="collage-attr">
            <h6>{{ collage.title }}</h6>
            <span>{{ collage.price }} грн</span>
        </div>

        <div class="collage-btn">
            <RouterLink :to="{
                name: 'collage',
                params: { slug: collage.slug }
            }">
                переглянути
            </RouterLink>
        </div>

    </div>
</template>

<style scoped>
.collage {
    display: flex;
    flex-direction: column;
}

.collage-attr {
    margin-top: 5px;
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.collage-attr h6 {
    color: #000000;
    font-weight: 800;
    font-size: 9px;
    line-height: 100%;
    text-transform: uppercase;
}

.collage-attr span {
    color: #000000;
    font-weight: 400;
    font-size: 10px;
    line-height: 100%;
    text-transform: uppercase;
}

.collage-btn {
    margin-top: 10px;
}

.collage-btn a {
    display: block;
    width: 100%;
    text-align: center;
    color: #ffffff;
    background-color: #000000;
    font-weight: 800;
    font-size: 10px;
    line-height: 100%;
    padding: 4.5px;
}

.collage-image {
    flex: 1;
}

.collage-image img {
    display: block;
    width: 100%;
    height: 100%;
    max-height: 189px;
}
</style>