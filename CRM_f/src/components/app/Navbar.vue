<template>
  <nav class="navbar orange lighten-1">
    <div class="nav-wrapper">
      <div class="navbar-left">
          <i class="material-icons black-text">Компьютерный Мир</i>
        <span class="time-date">{{ currentTime }} - {{ currentDate }}</span>
      </div>

      <ul class="right hide-on-small-and-down">
        <li>
          <a
              class="dropdown-trigger black-text"
              href="#"
              data-target="dropdown"
              ref="dropdown"
          >
            <i class="material-icons right"></i> {{ username }}
          </a>

          <ul id="dropdown" class="dropdown-content">
            <li class="divider" tabindex="-1"></li>
            <li>
              <a href="#" class="black-text" @click="logout">
                <i class="material-icons"></i>Выйти
              </a>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script>
import M from 'materialize-css';
import { ref, onMounted } from 'vue';

export default {
  setup() {
    const currentTime = ref('');
    const currentDate = ref('');
    const username = ref('');

    onMounted(() => {
      M.Dropdown.init(document.querySelector('.dropdown-trigger'), { constrainWidth: false });
      updateTime();
      username.value = localStorage.getItem('username') || 'Гость'; // Получаем имя пользователя из localStorage
    });

    function updateTime() {
      const now = new Date();
      const options = {
        hour: 'numeric',
        minute: 'numeric',
        hour12: false
      };
      currentTime.value = now.toLocaleTimeString('ru-RU', options);
      currentDate.value = now.toLocaleDateString('ru-RU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      setTimeout(updateTime, 1000); // Обновляем время каждую секунду
    }

    function logout() {
      localStorage.removeItem('username'); // Удаляем имя пользователя из localStorage
      username.value = ''; // Обновляем состояние username
      alert("Вы вышли из системы.");
      window.location.href = "/login"; // Перенаправляем пользователя на страницу логина
    }

    return {
      currentTime,
      currentDate,
      username,
      logout
    };
  }
};
</script>

<style scoped>
/* Импорт шрифта Century Gothic */
@import url('https://fonts.googleapis.com/css2?family=Century+Gothic&display=swap');

/* Установка шрифта для всего компонента */
.navbar,
.nav-wrapper,
.navbar-left,
.time-date,
.dropdown-trigger,
.dropdown-content {
  font-family: 'Century Gothic', sans-serif;
}

/* Стилизация времени и даты */
.time-date {
  margin-left: 10px;
  font-size: 14px;
  color: #000000;
}
</style>
