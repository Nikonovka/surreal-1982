<template>
  <div class="about-block about-block--story">

    <div class="about-block--text">
        <span class="about-title">(особиста історія)</span>

        <p class="about-text about-text--1">
          До колажу я прийшла з бажання робити щось руками, повільно й
          кропітко. <span>Мене захопили барахолки</span> зі старими
          журналами, <span>абсурд і нашарування</span>, коли в роботі через
          хвилину помічаєш ще одну деталь.
        </p>

        <p class="about-text about-text--2">
          <span>Серія Surreal Дніпро</span> почалася зі старої коробки. Тато
          віддав мені листівки, які колись забрав від бабусі. У дитинстві я
          їх перебирала: за першою літерою, за красою, за «вау».
          <span>І боялася залишити на них пляму</span>.
        </p>
    </div>

    <div class="block-image">
      <img
        src="../assets/images/IMG_1313.webp"
        alt="Колаж із серії Surreal Дніпро"
      />
    </div>

    <div class="about-block--text">
        <p class="about-text about-text--3">
          Тепер вони лежать десь на шафі, бо викинути шкода, а дивитися вже
          ніхто не дивиться. Я побачила на них стару назву міста й подумала:
          <span>колись їх берегли, а тепер ставляться до них, ніби вони нічого
          не варті</span>. Мені захотілося повернути їм увагу, хай і з
          велетенськими котами.
        </p>

        <p class="about-text about-text--4">
          Колись <span>брала участь</span> у виставці
          <span>Coupée Collage Collective</span> у Варегемі (Бельгія),
          <span>а тепер</span> зробила <span>серію робіт про Дніпро</span>.
        </p>
    </div>

  </div>
</template>

<style scoped>
.about-block--text {
  padding: 80px 15px 80px 50px;
}

.about-title {
  display: block;
  color: #000000;
  font-weight: 800;
  font-size: 9px;
  line-height: 100%;
  letter-spacing: 0;
  margin-bottom: 5px;
}

.about-text {
  font-weight: 200;
  font-size: 10px;
  line-height: 100%;
  letter-spacing: 0;
  color: #000000;
}

.about-text span {
  font-weight: 500;
}

.about-block--story .about-text--1 {
  max-width: 222px;
}

.about-block--story .about-text--2 {
  max-width: 239px;
  margin-left: 63px;
  margin-top: 20px;
}

.about-block--story .block-image img {
  display: block;
  margin: 0 auto;
  width: 100%;
  max-width: 289px;
  max-height: 260px;
  object-fit: cover;
}

.about-block--story .about-text--3 {
  max-width: 231px;
}

.about-block--story .about-text--4 {
  max-width: 211px;
  margin-top: 20px;
  margin-left: 91px;
}
</style>