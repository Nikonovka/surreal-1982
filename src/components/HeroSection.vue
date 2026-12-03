<script setup lang="ts">
function scrollToAbout() {
  document.getElementById('about')?.scrollIntoView({
    behavior: 'smooth',
  })
}
</script>

<template>
  <section class="hero">
    <div class="hero-content">

      <nav class="hero-nav">
        <a href="#" @click.prevent="scrollToAbout">
          про проєкт
        </a>

        <RouterLink :to="{ name: 'collection' }">
          колекція
        </RouterLink>
      </nav>

      <div class="hero-text">
        <h1 class="namu">
          surreal 1982
        </h1>

        <p class="light">
          серія колажів про Дніпро
        </p>
      </div>

      <div class="hero-logo">
        <img src="../assets/images/nikonova.webp" alt="Nikonova" />
      </div>

    </div>
  </section>
</template>

<style scoped>
.hero {
  width: 100%;
  min-height: 100vh;
  min-height: 100dvh;

  background-image: url("../assets/images/hero_bg.webp");
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;

  display: flex;
  flex-direction: column;
}

.hero-content {
  flex: 1;
  padding-inline: 15px;

  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.hero-nav {
  display: flex;
  align-items: center;
  gap: 15px;
}

.hero-nav a {
  font-weight: 600;
  font-size: 8px;
  line-height: 16px;
  letter-spacing: 1.2px;
  text-align: center;
  text-transform: uppercase;
  color: #ffffff;
}

.hero-text {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  text-align: center;
}

.namu {
  font-family: "NAMU", sans-serif;
  font-weight: 100;
  font-size: 36px;
  line-height: 100%;
  text-transform: uppercase;
  color: #ffffff;
}

.light {
  font-weight: 300;
  line-height: 100%;
  font-size: 11px;
  color: #ffffff;
  margin-top: 5px;
}

.hero-logo {
  margin-top: 8px;
  width: 69px;
}
</style>
