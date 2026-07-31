<template>
  <div class="home">
    <div class="content">
      <img alt="Vue logo" src="../assets/logotip.png">
      <div class="headline">
        <HelloWorld msg="CRM система КM"/>
      </div>
      <div class="card-action">
        <button class="btn waves-effect orange auth-submit white-text" type="submit">
          <router-link to="/login">Войти</router-link>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import HelloWorld from '@/components/HelloWorld.vue'

export default {
  name: 'HomeView',
  components: {
    HelloWorld
  }
}
</script>

<style scoped>
/* Импорт шрифта Century Gothic */
@import url('https://fonts.googleapis.com/css2?family=Century+Gothic&display=swap');

/* Основной стиль для фона и контейнера */
.home {
  font-family: 'Century Gothic', sans-serif;
  background-image: url('fon2.jpg'); /* Фоновое изображение */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 100vh;
  display: flex;
  color: darkorange;
  justify-content: center;
  align-items: flex-start;
  padding: 20px;
  box-sizing: border-box;
}

/* Контейнер для содержимого */
.content {
  width: 100%;
  max-width: 1200px; /* Увеличиваем максимальную ширину */
}

/* Заголовок (в одну строку, не по центру) */
.headline {
  text-align: center; /* Выровнять текст по левому краю */
  white-space: nowrap; /* Текст в одной строке */
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Стилизация кнопки */
button {
  font-family: 'Century Gothic', sans-serif;
  font-size: 16px;
  background-color: darkorange;
  border: none;
  cursor: pointer;
  padding: 1px 2px; /* Adjust padding for better button size */
  margin-top: 20px;
  display: block;
  margin-left: auto;
  margin-right: auto;
  width: 250px; /* Button width adjusts to content */
}

/* Стилизация ссылки внутри кнопки */
button .router-link-active {
  font-family: 'Century Gothic', sans-serif;
  font-size: 20px;
  color: white; /* Цвет текста в кнопке */
  text-decoration: none;
  display: block;
}

</style>
