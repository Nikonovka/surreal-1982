<script setup lang="ts">
defineProps<{
    slug: string
}>()
</script>

<template>
    <main>
        <h1>Collage: {{ slug }}</h1>
    </main>
</template>