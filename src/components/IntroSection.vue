
<template>
  <div class="about-block about-block--intro">
    <div class="about-block--text">
        <span class="about-title">(про серію)</span>

        <p class="about-text">
          Серія аналогових колажів, у яких за основу взяті
          <span>вінтажні листівки Дніпра 1982 року</span>, які зустрічаються
          із сюрреалістичними деталями, несподіваними масштабами й
          абсурдними сюжетами.
        </p>
    </div>

    <div class="block-image">
      <img src="../assets/images/IMG_3946.webp" alt="Колаж Surreal 1982" />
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

.about-block .about-text span {
  font-weight: 500;
}

.about-block .block-image img {
  width: 100%;
  object-fit: cover;
}

.about-block--intro .about-block--text {
  display: flex;
  gap: 26px;
  align-items: flex-end;
}

.about-block--intro .about-text {
  max-width: 219px;
}

.about-block--intro .block-image img {
  max-height: 293px;
}
</style>
