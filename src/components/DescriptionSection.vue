<template>
  <div class="about-block about-block--description">

    <div class="block-image">
      <img src="../assets/images/IMG_1312.webp" alt="Колаж із серії Surreal 1982" />
    </div>

    <div class="about-block--text">
      <div data-aos="fade-up">
        <p class="about-text about-text--1">
          Сьогодні ці вінтажні листівки перетворюються на полотно для нових
          історій.
        </p>

        <p class="about-text about-text--2">
          На сонячних набережних з'являються велетенські коти та янголи з
          коктейлями, біля Історичного музею проходять динозаври, а будинки
          випромінюють дива.
        </p>
      </div>
    </div>

    <div class="about-block--text about-block--text-2">
      <span class="about-title">
        Це не просто руйнування старого паперу.<br />
        Це переосмислення пам'яті.
      </span>

      <p class="about-text">
        Спроба поєднати ностальгію за чимось добрим, вічним і рідним із
        відчуттям свободи, гри та сучасного мистецтва.
      </p>

      <RouterLink :to="{ name: 'collection' }">
        обрати колаж
      </RouterLink>
    </div>

  </div>
</template>

<style scoped>
.about-block--text {
  padding: 80px 15px 80px 50px;
}

.about-block .about-title {
  display: block;
  color: #000000;
  font-weight: 800;
  font-size: 9px;
  line-height: 100%;
  letter-spacing: 0;
}

.about-block .about-text {
  font-weight: 200;
  font-size: 10px;
  line-height: 100%;
  letter-spacing: 0;
  color: #000000;
}

.about-block .block-image img {
  width: 100%;
  object-fit: cover;
}

.about-block--description .about-text {
  max-width: 231px;
}

.about-block--description .about-text.about-text--2 {
  margin-top: 10px;
  margin-left: 71px;
}

.about-block--description .about-block--text-2 {
  padding-top: 0;
}

.about-block--description .about-block--text-2 span {
  color: #000000;
  font-weight: 800;
  font-size: 10px;
  line-height: 100%;
  letter-spacing: 0;
  text-transform: uppercase;
  max-width: 232px;
}

.about-block--description .about-block--text-2 p {
  margin-top: 5px;
  max-width: 284px;
}

.about-block--description .about-block--text-2 a {
  display: block;
  margin-top: 9px;
  padding: 4.5px 7.5px;
  background: #000000;
  font-weight: 800;
  font-size: 10px;
  line-height: 100%;
  letter-spacing: 0;
  color: white;
  width: fit-content;
}
</style>