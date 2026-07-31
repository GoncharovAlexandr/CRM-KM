<template>
  <div>
    <div class="app-main-layout">

      <Navbar @click=""/>
      <Sidebar />

      <main class="app-content">
        <div class="app-page">
          <router-view/>
        </div>
      </main>

      <div class="fixed-action-btn">
        <router-link class="btn-floating btn-large black" to="/categories" style="height:50px;width:50px; display: flex; justify-content: center; align-items: center;">
          <i class="large material-icons">+</i>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from "@/components/app/Navbar.vue";
import Sidebar from "@/components/app/Sidebar.vue";

export default {
  name: 'main-layout',
  components: {
    Navbar, Sidebar
  }
}
</script>

<style scoped>
.app-main-layout {
  display: flex;
  flex-direction: column;
  align-items: center; /* Центрирование содержимого по горизонтали */
  background-image: url('fon2.jpg'); /* Путь к вашему изображению в папке public */
  background-size: cover; /* Масштабирование изображения на весь экран */
  background-repeat: no-repeat; /* Изображение не повторяется */
  background-position: center; /* Центрирование изображения */
  min-height: 100vh; /* Чтобы фон покрывал весь экран */
}

.app-content {
  background: rgba(255, 255, 255, 0); /* Белый фон с прозрачностью для контента */
  padding: 20px;
  border-radius: 8px;
  backdrop-filter: blur(5px); /* Размытие заднего фона для контента */
  width: calc(100% - 250px); /* Учитываем ширину Sidebar, чтобы контент не налазил на него */
  max-width: 1200px; /* Ограничение максимальной ширины */
  margin-left: 250px; /* Оставляем место для Sidebar */
  margin-top: 20px; /* Добавляем отступ сверху */
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1); /* Легкая тень для акцента */

}

.app-page {
  padding: 20px; /* Добавляем внутренний отступ для текста */
}
</style>
