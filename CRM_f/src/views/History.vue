<template>
  <div>
    <div class="page-title">
      <h2></h2>
    </div>

    <div class="page-title">
      <h3>История записей</h3>
    </div>
    <div class="sorting-buttons">
      <button class="btn-small btn" @click="sortByName">#А-Я</button>
    </div>
    <div class="filter-section">
      <label for="employee-select"></label>
      <select v-model="selectedEmployee" class="browser-default" id="employee-select">
        <option value="">Все сотрудники</option>
        <option v-for="employee in employees" :key="employee.name" :value="employee.name">
          {{ employee.name }}
        </option>
      </select>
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
          <th>Удалить</th>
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
          <td>
            <button class="btn-small btn red" @click="deleteTask(task.id)">
              <i class="material-icons">удалить</i>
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
import { useRouter } from 'vue-router';

const tasks = ref([]);
const employees = ref([
  { name: 'Иван Мазур' },
  { name: 'Дима Винокуров' },
  { name: 'Катя Сидорина' },
  { name: 'Юра Черевако' }
]);
const selectedEmployee = ref(''); // Выбранный сотрудник
const router = useRouter();

// Фильтруем задачи по выбранному сотруднику
const filteredTasks = computed(() => {
  if (selectedEmployee.value === '') return tasks.value;
  return tasks.value.filter(task => task.responsible === selectedEmployee.value);
});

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

const deleteTask = async (taskId) => {
  try {
    await axios.delete(`https://av22.pythonanywhere.com/delete/${taskId}/`);
    tasks.value = tasks.value.filter(task => task.id !== taskId);
    alert('Задача успешно удалена.');
  } catch (error) {
    console.error('Ошибка при удалении задачи:', error);
    alert('Не удалось удалить задачу.');
  }
};

// Метод для проверки и обновления статусов задач
const checkAndUpdateTaskStatuses = async () => {
  try {
    const currentDate = new Date().toISOString().split('T')[0]; // Текущая дата в формате YYYY-MM-DD
    for (const task of tasks.value) {
      if (task.status === 'в работе') {
        if (task.end_date < currentDate) {
          // Обновляем статус задачи на "просрочено"
          await axios.post(`https://av22.pythonanywhere.com/update_status/${task.id}/`, { status: 'просрочено' });
          // Обновляем локально
          task.status = 'просрочено';
        }
      }
    }
  } catch (error) {
    console.error('Ошибка при обновлении статусов задач:', error);
  }
};

onMounted(async () => {
  try {
    const response = await axios.get('https://av22.pythonanywhere.com/history/');
    tasks.value = response.data;
    // Проверяем и обновляем статусы задач после загрузки
    await checkAndUpdateTaskStatuses();
  } catch (error) {
    console.error('Ошибка при получении списка задач:', error);
  }
});
</script>

<style scoped>
.time-date {
  margin-left: 10px;
  font-size: 14px;
  color: #000000;
}

.filter-section {
  margin-bottom: 20px;
}

#employee-select {
  width: 100%;
  padding: 10px;
  border-radius: 4px;
  border: 1px solid;
  background: rgba(255, 255, 255, 0); /* Полупрозрачный фон */
  color: #000; /* Цвет текста */
}

#employee-select option {
  background: rgba(255, 255, 255, 0); /* Полупрозрачный фон для опций */
  color: #000; /* Цвет текста опций */
}
</style>
