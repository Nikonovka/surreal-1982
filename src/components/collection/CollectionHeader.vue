<template>
  <header class="collection-header">
    <nav>
      <RouterLink
        :to="{ name: 'home' }"
        class="text-link"
      >
        про проєкт
      </RouterLink>

      <RouterLink
        :to="{ name: 'collection' }"
        class="text-link"
      >
        колекція
      </RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.collection-header {
  padding-block: 70px;
}

.collection-header nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 170px;
  margin: 0 auto;
}

.collection-header nav a.text-link {
  color: #000000;
  font-weight: 600;
  font-size: 8px;
  line-height: 16px;
  letter-spacing: 1.2px;
  text-align: center;
  vertical-align: middle;
  text-transform: uppercase;
}
</style>