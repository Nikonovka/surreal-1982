<script setup lang="ts">
import { computed, watch } from 'vue'
import collagesData from '../data/collages.json'
import type { Collage } from '../types/collage'

import SingleHeader from '../components/single/SingleHeader.vue'
import {
    generateInstagramUrl,
    generateInstagramMessage,
} from '../utils/instagram'

const props = defineProps<{
    slug: string
}>()

const collages = collagesData as Collage[]

const collage = computed(() =>
    collages.find(item => item.slug === props.slug)
)

const currentIndex = computed(() =>
    collages.findIndex(item => item.slug === props.slug)
)

const prevSlug = computed(() =>
    currentIndex.value > 0
        ? collages[currentIndex.value - 1].slug
        : null
)

const nextSlug = computed(() =>
    currentIndex.value >= 0 && currentIndex.value < collages.length - 1
        ? collages[currentIndex.value + 1].slug
        : null
)

const baseUrl = import.meta.env.BASE_URL
watch(
    () => props.slug,
    (slug) => {
        const index = collages.findIndex(item => item.slug === slug)

        const imagesToPreload = [
            collages[index - 1],
            collages[index + 1],
        ]

        imagesToPreload.forEach((item) => {
            if (!item) return

            const image = new Image()
            image.src = `${baseUrl}${item.detailImage}`
        })
    },
    { immediate: true }
)

const instagramUrl = computed(() => generateInstagramUrl())

const instagramMessage = computed(() =>
    collage.value
        ? generateInstagramMessage(collage.value.title)
        : ''
)

async function orderOnInstagram() {
    if (!instagramMessage.value) return

    try {
        await navigator.clipboard.writeText(instagramMessage.value)
        window.open(instagramUrl.value, '_blank', 'noopener,noreferrer')
    } catch (error) {
        console.error('Не вдалося скопіювати повідомлення:', error)
        window.open(instagramUrl.value, '_blank', 'noopener,noreferrer')
    }
}
</script>

<template>
    <main v-if="collage" class="single-page">
        <SingleHeader :prev-slug="prevSlug" :next-slug="nextSlug" />
        <div class="nikonova-logo">
            <img src="../assets/images/nikonova_black.webp" alt="Nikonova" />
        </div>
        <section class="single-content">
            <div class="single-image">
                <img :src="`${baseUrl}${collage.detailImage}`" :alt="collage.title"
                    :style="{ maxWidth: collage.imageWidth }" />
            </div>

            <div class="single-btn">
                <button type="button" class="purchase-btn" @click="orderOnInstagram">
                    замовити
                </button>
                <p>Оригінал, один екземпляр
                    <br>із сертифікатом автентичності
                </p>
            </div>

            <div class="single-info">
                <div class="single-info__title">
                    <h2>{{ collage.title }}</h2>
                    <h2 class="collage-price">{{ collage.price }} грн</h2>
                </div>

                <div v-if="collage.details" class="collage-details">
                    <p v-if="collage.details.size">Розмір: {{ collage.details.size }}</p>
                    <p v-if="collage.details.year">Рік: {{ collage.details.year }}</p>
                    <p v-if="collage.details.location">Локація: {{ collage.details.location }}</p>
                </div>

                <div v-if="collage.details" class="collage-source">
                    <p v-if="collage.details.source">
                        *{{ collage.details.source }}<br>
                        <template v-if="collage.details.photoCredit">
                            Фото: {{ collage.details.photoCredit }}.
                        </template>
                        <template v-if="collage.details.publisher">
                            Видавництво: {{ collage.details.publisher }}
                        </template>
                    </p>
                </div>

                <div class="collage__content-blocks">
                    <div v-for="(block, index) in collage.contentBlocks" :key="index" class="collage__content-block">
                        <h6 v-if="block.heading">{{ block.heading }}</h6>

                        <p v-for="(paragraph, paragraphIndex) in block.paragraphs" :key="paragraphIndex">
                            <template v-for="(part, partIndex) in paragraph" :key="partIndex">
                                <span class="bold-text" v-if="part.bold">{{ part.text }}</span>
                                <span v-else>{{ part.text }}</span>
                            </template>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- <main v-else class="not-found">
        <h1>Колаж не знайдено</h1>
        <RouterLink :to="{ name: 'collection' }">
            повернутися до колекції
        </RouterLink>
    </main> -->
</template>

<style scoped>
.nikonova-logo {
    margin: 0 auto;
    max-width: 35px;
}

.single-content {
    margin-top: 15px;
}

.single-image {
    padding-inline: 19px;
}

.single-image img {
    display: block;
    max-width: 100%;
    height: auto;
    margin-inline: auto;
}

.single-btn {
    display: flex;
    flex-direction: column;
    gap: 5px;
    margin-top: 15px;
}

.single-btn button {
    width: 100%;
    max-width: 159px;
    padding-block: 5.5px;
    border: none;
    color: #fff;
    background-color: #000;
    font-weight: 800;
    font-size: 10px;
    line-height: 100%;
    letter-spacing: 0;
    margin: 0 auto;
    text-align: center;
    display: block;
}

.single-btn p {
    color: #000;
    font-weight: 200;
    font-size: 8px;
    line-height: 100%;
    letter-spacing: 0;
    text-align: center;
    margin: 0 auto;
}

.single-info {
    padding-inline: 50px;
    padding-bottom: 100px;
    margin-top: 80px;
}

.single-info__title {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
}

.single-info__title h2 {
    color: #000;
    font-weight: 800;
    font-size: 12px;
    line-height: 100%;
    letter-spacing: 0;
    text-transform: uppercase;
    white-space: pre-line;
}

h2.collage-price {
    white-space: nowrap;
}

.collage-details {
    margin-top: 5px;
}

.collage-details p {
    color: #000;
    font-weight: 300;
    font-size: 10px;
    line-height: 100%;
    letter-spacing: 0;
    white-space: pre-line;
}

.collage-source {
    margin-top: 5px;
}

.collage-source p {
    color: #000;
    font-weight: 200;
    font-size: 8px;
    line-height: 100%;
    letter-spacing: 0;
}

.collage__content-blocks {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-top: 70px;
}

.collage__content-block h6 {
    color: #000;
    font-weight: 800;
    font-size: 9px;
    line-height: 100%;
    letter-spacing: 0;
    margin-bottom: 5px;
}

.collage__content-block p {
    color: #000;
    font-weight: 200;
    font-size: 10px;
    line-height: 100%;
    letter-spacing: 0;
}

.collage__content-block .bold-text {
    font-weight: 500;
}

.collage__content-blocks p {
    white-space: pre-line;
}

.collage__content-blocks span {
    white-space: inherit;
}

.collage__content-block {
    width: fit-content;
}

.collage__content-block:nth-child(2) {
    margin-left: auto;
}

.collage__content-block:nth-child(3) {
    margin-top: 30px;
}
</style>
