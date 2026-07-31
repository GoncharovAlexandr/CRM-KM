<template>
  <div>
    <h2 class="task-title">{{ task.title }}</h2>
    <div class="task-info">
      <p><strong>Заказчик:</strong> {{ task.customer }}</p>
      <p><strong>Ответственный:</strong> {{ task.responsible }}</p>
      <p><strong>Статус:</strong> {{ task.status }}</p>
      <p><strong>Описание:</strong> {{ task.description }}</p>
      <p><strong>Начало:</strong> {{ task.start_date }}</p>
      <p><strong>Окончание:</strong> {{ task.end_date }}</p>
      <!-- Добавлено отображение текста отчета -->
      <p><strong>Отчёт:</strong> {{ task.report_text }}</p>
    </div>

    <h3 class="section-title">Прикрепленные файлы (задания):</h3>
    <div class="file-list">
      <a v-for="file in task.files" :key="file" :href="getTaskFileDownloadUrl(file)" download>
        {{ getFileNameFromURL(file) }}
      </a>
    </div>

    <h3 class="section-title">Прикрепленные файлы (отчета):</h3>
    <div class="file-list">
      <a v-if="task.report_file" :href="getReportFileDownloadUrl(task.report_file)" download>
        {{ getFileNameFromURL(task.report_file) }}
      </a>
    </div>

    <h3 class="section-title">Добавить отчет:</h3>
    <div class="report-form">
      <input ref="reportFileInput" type="file" accept=".pdf, .doc, .docx" @change="handleReportFileChange">
      <button @click="uploadReport">Загрузить отчет</button>
    </div>

    <h3 class="section-title">Обновить текст отчета:</h3>
    <div class="report-form">
      <textarea v-model="reportText" placeholder="Текст отчета"></textarea>
      <button @click="updateReportText">Сохранить отчет</button>
    </div>

    <h3 class="section-title">Изменить статус:</h3>
    <div class="status-change">
      <select v-model="newStatus" class="browser-default">
        <option disabled value="">Выберите новый статус</option>
        <option value="в работе">В работе</option>
        <option value="выполнено">Выполнено</option>
        <option value="просрочено">Просрочено</option>
      </select>
      <button @click="updateStatus">Сохранить</button>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useRoute } from 'vue-router';

export default {
  setup() {
    const route = useRoute();
    const taskId = route.params.id;
    const task = ref({});
    const newStatus = ref('');
    const reportText = ref('');
    const reportFile = ref(null);

    // Функция для загрузки данных задачи
    const openTask = async (taskId) => {
      try {
        const response = await axios.get(`https://av22.pythonanywhere.com/get_task/${taskId}/`);
        task.value = response.data;

        // Обновляем текст отчета из ответа сервера
        reportText.value = task.value.report_text;
      } catch (error) {
        console.error('Ошибка при получении задачи:', error);
      }
    };

    const updateStatus = async () => {
      if (!newStatus.value) {
        alert('Выберите новый статус');
        return;
      }

      try {
        const data = { status: newStatus.value };
        await axios.post(`https://av22.pythonanywhere.com/update_status/${taskId}/`, data, {
          headers: {
            'Content-Type': 'application/json'
          }
        });
        task.value.status = newStatus.value;
        newStatus.value = '';
        alert('Статус успешно обновлен');
      } catch (error) {
        console.error('Ошибка при обновлении статуса задачи:', error);
      }
    };

    // Функция для обработки выбора файла отчета
    const handleReportFileChange = (event) => {
      reportFile.value = event.target.files[0];
    };

    // Функция для загрузки файла отчета
    const uploadReport = async () => {
      if (!reportFile.value) {
        alert('Пожалуйста, выберите файл для загрузки');
        return;
      }

      try {
        const formData = new FormData();
        formData.append('report_file', reportFile.value);

        await axios.post(`https://av22.pythonanywhere.com/upload_report_file/${taskId}/`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });

        alert('Отчет успешно загружен');
        reportFile.value = null;
        openTask(taskId); // Обновляем данные задачи
      } catch (error) {
        console.error('Ошибка при загрузке отчета:', error);
      }
    };

    // Функция для обновления текста отчета
    const updateReportText = async () => {
      if (!reportText.value) {
        alert('Введите текст отчета');
        return;
      }

      try {
        const data = { report_text: reportText.value };
        const response = await axios.post(`https://av22.pythonanywhere.com/update_report_text/${taskId}/`, data);

        if (response.data.message === 'Текст отчета успешно обновлен') {
          task.value.report_text = reportText.value; // Обновляем состояние
          alert('Текст отчета успешно сохранен');
        } else {
          alert('Ошибка при сохранении отчета');
        }
      } catch (error) {
        console.error('Ошибка при обновлении текста отчета:', error);
      }
    };

    // Функция для получения имени файла из URL
    const getFileNameFromURL = (url) => {
      return url.split('/').pop();
    };

    // Функция для получения URL для скачивания файлов задач
    const getTaskFileDownloadUrl = (file) => {
      return `https://AV22.pythonanywhere.com/download_task_file/${getFileNameFromURL(file)}`;
    };

    // Функция для получения URL для скачивания файлов отчетов
    const getReportFileDownloadUrl = (file) => {
      return `https://AV22.pythonanywhere.com/download_report_file/${getFileNameFromURL(file)}`;
    };

    // Загрузка данных задачи при монтировании компонента
    onMounted(() => {
      openTask(taskId);
    });

    return {
      task,
      newStatus,
      reportText,
      reportFile,
      updateStatus,
      handleReportFileChange,
      uploadReport,
      updateReportText,
      getFileNameFromURL,
      getTaskFileDownloadUrl,
      getReportFileDownloadUrl
    };
  },
};
</script>

<style scoped>
body {
  font-family: 'Century Gothic', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Стилизация заголовков и текста */
.task-title,
.section-title {
  font-family: 'Century Gothic', sans-serif;
  font-size: 20px;
}

.task-info p,
.report-form textarea {
  font-family: 'Century Gothic', sans-serif;
  font-size: 20px;
}

/* Стилизация кнопок и элементов формы */
button,
select {
  font-family: 'Century Gothic', sans-serif;
  font-size: 20px;
}

/* Стилизация ссылок */
a {
  font-family: 'Century Gothic', sans-serif;
}

/* Стилизация списка файлов */
.file-list {
  display: flex;
  flex-wrap: wrap; /* Позволяет обертке содержимого при необходимости */
  gap: 10px; /* Отступ между элементами */
}

.file-list a {
  display: inline-block;
  margin-right: 10px;
  text-decoration: none;
  color: #007bff;
}
</style>
