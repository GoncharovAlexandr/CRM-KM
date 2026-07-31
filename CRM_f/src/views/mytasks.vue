<template>
  <div>
    <div class="page-title">
      <h2></h2>
    </div>
    <div class="page-title">
      <h3>Мои задачи</h3>
    </div>
    <div class="sorting-buttons">
      <button class="btn-small btn" @click="sortByName">#А-Я</button>
    </div>
    <section>
      <table>
        <thead>
        <tr>
          <th>#</th>
          <th>Название</th>
          <th>Дата начала</th>
          <th>Дата окончания</th>
          <th>Ответственный</th>
          <th>Статус</th>
          <th>Открыть</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="task in filteredTasks" :key="task.id">
          <td>{{ task.id }}</td>
          <td>{{ task.title }}</td>
          <td>{{ task.start_date }}</td>
          <td>{{ task.end_date }}</td>
          <td>{{ task.responsible }}</td>
          <td>
              <span class="white-text badge" :class="getStatusClass(task.status)">
                {{ task.status }}
              </span>
          </td>
          <td>
            <button class="btn-small btn" @click="openTask(task.id)">
              <i class="material-icons">Открыть</i>
            </button>
          </td>
        </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';
import { useRoute, useRouter } from 'vue-router';

const tasks = ref([]);
const route = useRoute();
const router = useRouter();

const employeeName = computed(() => route.params.employee || localStorage.getItem('username'));

const sortByName = () => {
  tasks.value.sort((a, b) => a.responsible.localeCompare(b.responsible));
};

const getStatusClass = (status) => {
  const lowercaseStatus = status.toLowerCase();

  if (lowercaseStatus.includes('в работе') || lowercaseStatus.includes('активно')) {
    return 'orange';
  } else if (lowercaseStatus.includes('окончено') || lowercaseStatus.includes('выполнено')) {
    return 'grey';
  } else if (lowercaseStatus.includes('просрочено') || lowercaseStatus.includes('не выполнено')) {
    return 'black';
  } else {
    return 'green';
  }
};

const openTask = (taskId) => {
  router.push({ name: 'Record', params: { id: taskId } });
};

const filteredTasks = computed(() => {
  if (!employeeName.value) return [];
  return tasks.value.filter(task => task.responsible === employeeName.value);
});

onMounted(async () => {
  try {
    const response = await axios.get('https://av22.pythonanywhere.com/history/');
    tasks.value = response.data;
  } catch (error) {
    console.error('Ошибка при получении списка задач:', error);
  }
});
</script>

<style>
/* Импорт шрифта Century Gothic */
@import url('https://fonts.googleapis.com/css2?family=Century+Gothic&display=swap');

/* Общие стили для страницы */
.page-title h3 {
font-family: 'Century Gothic', sans-serif;
font-size: 24px; /* Размер шрифта для заголовка */
color: #333; /* Цвет текста */
margin-bottom: 20px; /* Отступ снизу */
}

.sorting-buttons {
margin-bottom: 20px; /* Отступ снизу */
}

.sorting-buttons .btn {
font-family: 'Century Gothic', sans-serif;
font-size: 16px; /* Размер шрифта для кнопок */
}

table {
width: 100%;
border-collapse: collapse;
font-family: 'Century Gothic', sans-serif; /* Шрифт для таблицы */
}

table th, table td {
font-size: 16px; /* Размер шрифта для ячеек таблицы */
padding: 10px; /* Внутренние отступы */
text-align: left; /* Выравнивание текста */
}

table th {
  font-family: 'Century Gothic', sans-serif; /* Шрифт для таблицы */
  font-size: 16px; /* Размер шрифта для кнопок */

}

table td {
  font-family: 'Century Gothic', sans-serif; /* Шрифт для таблицы */
  font-size: 16px; /* Размер шрифта для кнопок */

}

.btn-small {
font-family: 'Century Gothic', sans-serif;
font-size: 16px; /* Размер шрифта для кнопок */
}

.white-text {
}

.badge {
padding: 5px 10px; /* Внутренние отступы для бейджей */
border-radius: 12px; /* Округление углов для бейджей */
}
</style>