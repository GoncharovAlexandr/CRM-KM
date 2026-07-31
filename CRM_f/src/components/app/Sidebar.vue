<template>
  <ul class="sidenav app-sidenav open">
    <li v-for="link in links" :key="link.url">
      <router-link
          :to="link.url"
          active-class="active"
          exact-active-class="active"
          class="nav-link"
      >
        {{ link.title }}
      </router-link>
    </li>

  </ul>

</template>

<script>
import M from "materialize-css";
import { ref, onMounted } from 'vue';

export default {
  props: ['value'],
  data() {
    return {
      links: [
        { title: 'Главная страница', url: '/dashboard' },
        { title: 'Создать Задачу', url: '/categories' },
        { title: 'Календарь', url: '/calendar' },
        { title: 'Мои задачи', url: '/mytasks' },
        { title: 'История', url: '/history' },
      ],
      showTaskPanel: false,
      employees: ['Иван Мазур', 'Дима Винокуров', 'Катя Сидорина', 'Юра Черевако'],
    };
  },
  mounted() {
    M.Modal.init(document.querySelector('#employeeModal'), {});
    this.checkUser();
  },
  methods: {
    checkUser() {
      const username = localStorage.getItem('username');
      if (username === 'Иван Волостнов' || username === 'Михаил Волостнов') {
        this.showTaskPanel = true;
      }
    },
    openEmployeeModal() {
      const instance = M.Modal.getInstance(document.querySelector('#employeeModal'));
      instance.open();
    },
    assignTaskToEmployee(employee) {
      // Передаем код сотрудника, а не объект
      const employeeCode = employee; // Временно используем имя сотрудника как код
      this.$router.push({ name: 'EmployeeTasks', params: { username: employeeCode } });
      const instance = M.Modal.getInstance(document.querySelector('#employeeModal'));
      instance.close();
    }
  }
};
</script>

<style scoped>
/* Импорт шрифта Century Gothic */
@import url('https://fonts.googleapis.com/css2?family=Century+Gothic&display=swap');

/* Стили для бокового меню */
.sidenav {
  background: rgba(255, 255, 255, 0); /* Полупрозрачный белый фон для меню */
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1); /* Легкая тень для акцента */
}

/* Стили для ссылок в боковом меню */
.nav-link {
  font-family: 'Century Gothic', sans-serif;
  font-size: 14px;
  color: orange;
  transition: background-color 0.3s;
  padding: 10px 20px; /* Внутренний отступ */
  background: rgba(255, 255, 255, 0.1); /* Полупрозрачный белый фон */
  border-radius: 8px; /* Округленные углы */
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0); /* Легкая тень для акцента */
}

.nav-link.active {
  background-color: orange;
  color: black;
  background: rgba(255, 255, 255, 0.5); /* Полупрозрачный белый фон */
  border-radius: 10px; /* Округленные углы */
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.9); /* Легкая тень для акцента */
}

.nav-link:hover {
  color: black;
}

/* Стили для модального окна */
.modal {
  max-height: 80%;
  background: rgba(255, 255, 255, 0.9); /* Полупрозрачный белый фон */
  border-radius: 8px; /* Округленные углы */
  padding: 20px; /* Внутренний отступ */
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1); /* Легкая тень для акцента */
}

.modal-content {
  padding: 20px;
}
</style>
