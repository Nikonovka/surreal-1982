<template>
  <div class="about-block about-block--philosophy">

    <div class="block-image">
      <img src="../assets/images/photo_2026-08-27_18-51-52.webp" alt="Колаж із серії Surreal 1982" />
    </div>

    <div class="about-block--text">
      <div class="about-block--titles">
        <span class="about-title--big">
          Майже в кожній родині є своя коробка з листівками.
        </span>

        <span class="about-title">(філософія)</span>
      </div>

      <p class="about-text">
        Листівки берегли, розглядали з увагою й боялися зіпсувати.
        Це було щось майже священне.
      </p>

      <div class="about-text--namu">
        <p class="namu">
          Ці фотографії Дніпра випромінювали щось вічне, тепле, сонячне й
          добре. Вони зберігали моменти, коли місто здавалося
          безтурботним, а майбутнє безмежним.
        </p>

        <RouterLink :to="{ name: 'collection' }">
          подивитись колекцію
        </RouterLink>
      </div>
    </div>

  </div>
</template>

<style scoped>
.namu {
  font-family: "NAMU", sans-serif;
  font-weight: 100;
  font-size: 36px;
  line-height: 100%;
  text-transform: uppercase;
  color: #ffffff;
}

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

.about-block--philosophy .about-block--titles {
  display: flex;
  align-items: flex-start;
  gap: 49px;
}

.about-block--philosophy .about-block--titles .about-title--big {
  color: #000000;
  font-weight: 800;
  font-size: 10px;
  line-height: 100%;
  letter-spacing: 0;
  text-transform: uppercase;
  max-width: 180px;
}

.about-block--philosophy .about-text {
  margin-top: 9.84px;
}

.about-block--philosophy .block-image img {
  width: 100%;
  object-fit: cover;
}

.about-text--namu {
  margin-top: 80px;
  margin-left: 91px;
  max-width: 207px;
}

.about-text--namu p {
  font-size: 13px;
  color: #000000;
}

.about-block--text a {
  display: block;
  margin-top: 10px;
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