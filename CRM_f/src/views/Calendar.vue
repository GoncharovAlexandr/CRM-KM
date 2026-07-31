<template>
  <div>
    <h2>Календарь с заданиями</h2>
    <full-calendar ref="calendar" :options="calendarOptions"></full-calendar>
  </div>
</template>

<script>
import FullCalendar from '@fullcalendar/vue3';
import dayGridPlugin from '@fullcalendar/daygrid';
import ruLocale from '@fullcalendar/core/locales/ru';
import axios from 'axios';

export default {
  components: {
    FullCalendar,
  },
  data() {
    return {
      calendarOptions: {
        plugins: [dayGridPlugin],
        initialView: 'dayGridMonth',
        events: [],  // Пустой массив на старте
        eventClick: this.handleEventClick,
        eventDidMount: this.customizeEventColor,
        locales: [ruLocale],
        locale: 'ru',
      },
    };
  },
  mounted() {
    this.fetchTasks();
  },
  methods: {
    async fetchTasks() {
      try {
        const response = await axios.get('https://av22.pythonanywhere.com/get_task_events/');
        const tasks = response.data;

        const events = tasks.map(task => {
          const startDate = task.start_date === "0001-01-01" ? null : task.start_date;
          const endDate = task.end_date === "0001-01-01" ? null : task.end_date;

          if (startDate && endDate) {
            return {
              title: task.title,
              start: startDate,  // Убедитесь, что это в правильном формате
              end: endDate,
              taskId: task.id,
              responsible: task.responsible,
            };
          }
        }).filter(event => event !== undefined);

        console.log('События для календаря:', events);

        // Используем API FullCalendar для обновления событий
        this.$refs.calendar.getApi().addEventSource(events);
      } catch (error) {
        console.error('Ошибка при получении списка задач:', error);
      }
    },
    handleEventClick(info) {
      const taskId = info.event.extendedProps.taskId;
      this.$router.push({ path: `/record/${taskId}/` });
    },
    customizeEventColor(info) {
      const responsible = info.event.extendedProps.responsible;

      if (responsible === 'Иван Мазур') {
        info.el.style.backgroundColor = 'orange';
      } else if (responsible === 'Катя Сидорина') {
        info.el.style.backgroundColor = 'pink';
      } else if (responsible === 'Михаил Волостнов') {
        info.el.style.backgroundColor = 'grey';
        info.el.style.color = 'black'; // Если нужно, чтобы текст был виден
      }else if (responsible === 'Дима Винокуров') {
        info.el.style.backgroundColor = 'black';
        info.el.style.color = 'white'; // Если нужно, чтобы текст был виден
      } else if (responsible === 'Юра Черевако') {
        info.el.style.backgroundColor = 'green';
      }else if (responsible === 'Иван Волостнов') {
        info.el.style.backgroundColor = 'red';
      }
    },
  },
};
</script>
<style scoped>
*{
    font-family: 'Century Gothic', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-size: 28px;
}
.fc-toolbar-title{
  font-family: 'Century Gothic', sans-serif;
  font-size: 16px;
}
.custom-calendar .fc .fc-toolbar-title {
  font-family: 'Century Gothic', sans-serif;
  font-size: 16px;
}

.custom-calendar .fc-daygrid-day-number {
  font-family: 'Century Gothic', sans-serif;
  font-size: 16px;
}

.custom-calendar .fc-daygrid-day-top {
  font-family: 'Century Gothic', sans-serif;
  font-size: 16px;
}

.custom-calendar .fc-event-title {
  font-family: 'Century Gothic', sans-serif;
  font-size: 16px;
}
</style>