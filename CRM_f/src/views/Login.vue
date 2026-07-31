<template>
  <div class="auth-container">
    <form class="card auth-card" @submit.prevent="submitHandler">
      <div class="card-content">
        <span class="card-title">Войти в аккаунт:</span>
        <div class="input-field">
          <input
              id="username"
              type="text"
              class="validate"
              v-model="username"
          >
          <label for="username">Имя пользователя</label>
          <small class="helper-text invalid" v-if="!username">Поле обязательно для заполнения</small>
        </div>
        <div class="input-field">
          <input
              id="password"
              type="password"
              class="validate"
              v-model="password"
          >
          <label for="password">Пароль</label>
          <small class="helper-text invalid" v-if="!password">Поле обязательно для заполнения</small>
        </div>
      </div>
      <div class="card-action">
        <button
            class="btn waves-effect orange auth-submit"
            type="submit"
            :disabled="!username || !password"
        >
          Войти
        </button>
      </div>
    </form>
  </div>
</template>

<script>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

export default {
  name: 'login',
  setup() {
    const username = ref('');
    const password = ref('');
    const router = useRouter();

    const submitHandler = () => {
      if (!username.value || !password.value) {
        alert('Пожалуйста, заполните все поля');
        return;
      }

      // Проверка имени пользователя и пароля
      const validUsers = [
        { username: 'Иван Волостнов', password: 'I010399V' },
        { username: 'Иван Мазур', password: 'IM7182IM' },
        { username: 'Дима Винокуров', password: 'DV4422DV' },
        { username: 'Михаил Волостнов', password: 'MNV26010399' },
        { username: 'Катя Сидорина', password: 'KS36104KS' },
        { username: 'Юра Черевако', password: 'UH228UH' },
      ];

      const user = validUsers.find(u => u.username === username.value && u.password === password.value);

      if (user) {
        localStorage.setItem('username', username.value); // Сохраняем имя пользователя
        router.push('/dashboard'); // Переход на страницу dashboard
      } else {
        console.error('Ошибка аутентификации: неверное имя пользователя или пароль');
        alert('Ошибка аутентификации: неверное имя пользователя или пароль');
      }
    };

    return {
      username,
      password,
      submitHandler
    };
  }
};
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  background-image: url('fon2.jpg'); /* Путь к вашему изображению */
  background-size: cover;
  background-position: center;
  font-family: 'Century Gothic', sans-serif;
  font-size: 16px;
}

.card {
  max-width: 400px;
  width: 100%;
  background: rgba(255, 255, 255, 0.1); /* Полупрозрачный белый фон для карточки */
}

.card-title {
  font-size: 24px;
  text-align: center;
}

.input-field input {
  font-family: 'Century Gothic', sans-serif;
  font-size: 16px;
}

.helper-text.invalid {
  color: red;
}

.auth-submit {
  width: 100%;
}
</style>
