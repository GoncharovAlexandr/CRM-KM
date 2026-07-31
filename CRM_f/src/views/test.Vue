<template>
  <form class="card auth-card" @submit.prevent="uploadFiles" method="post" enctype="multipart/form-data">
    <div class="input-field">
      <div v-for="(file, index) in files" :key="index" class="file-input-wrapper">
        <input type="file" :id="'file-input-' + index" :name="'file-' + index" multiple>
        <label :for="'file-input-' + index">Выберите файл</label>
        <button class="btn waves-effect red" @click="removeFile(index)">Удалить</button>
      </div>
      <button class="btn waves-effect green" type="submit">Добавить файлы</button>
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const files = ref([]);

const removeFile = (index) => {
  files.value.splice(index, 1);
};

const uploadFiles = async () => {
  const formData = new FormData();

  for (let i = 0; i < files.value.length; i++) {
    formData.append('files', files.value[i]);
  }

  try {
    const response = await axios.post(`192.168.8.100/add_task_files/${taskId}/`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    console.log(response.data);
    alert('Файлы успешно добавлены');
  } catch (error) {
    console.error('Ошибка при добавлении файлов:', error);
    alert('Произошла ошибка при добавлении файлов');
  }
};
</script>
