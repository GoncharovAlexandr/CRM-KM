<template>
  <div>
    <h2>{{ task.title }}</h2>
    <p>Начало: {{ task.start_date }}</p>
    <p>Окончание: {{ task.end_date }}</p>
    <p>Ответственный: {{ task.responsible }}</p>
    <p>Статус: {{ task.status }}</p>
    <p>Заказчик: {{ task.customer }}</p>
    <p>Описание: {{ task.description }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useRouter, useRoute } from 'vue-router';

const route = useRoute();
const taskId = route.params.id;

const task = ref({});

onMounted(async () => {
  try {
    const response = await axios.get(`https://av22.pythonanywhere.com/task/${taskId}/`);
    console.log('Response data:', response.data); // Вывод данных в консоль
    task.value = response.data;
  } catch (error) {
    console.error('Ошибка при получении задачи:', error);
  }
});

</script>
