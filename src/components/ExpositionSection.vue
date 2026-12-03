<template>
  <div class="about-block about-block--exposition">

    <div class="block-image">
      <img
        src="../assets/images/IMG_1320.webp"
        alt="Експозиція колажів Surreal 1982"
      />
    </div>

    <div class="about-block--text">
      <span class="about-title">(експозиція)</span>

      <p class="about-text">
        Колажі виставлені в
        <span>Creative State з 7 грудня до 7 березня</span>. Кожна робота
        існує в одному екземплярі й супроводжується сертифікатом
        автентичності.
      </p>
    </div>

  </div>
</template>

<style scoped>
.about-block--text {
  padding: 112px 15px 80px 50px;
  display: flex;
  align-items: flex-end;
  gap: 16px;
}

.about-title {
  display: block;
  color: #000000;
  font-weight: 800;
  font-size: 9px;
  line-height: 100%;
  letter-spacing: 0;
}

.about-text {
  max-width: 212px;
  font-weight: 200;
  font-size: 10px;
  line-height: 100%;
  letter-spacing: 0;
  color: #000000;
}

.about-text span {
  font-weight: 500;
}

.block-image img {
  width: 100%;
  object-fit: cover;
}
</style>