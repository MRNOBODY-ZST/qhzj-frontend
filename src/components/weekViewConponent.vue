
<template>
    <div class="week-calendar">
      <h1>WeekView</h1>
      <div class="days">
        <div v-for="(day, index) in weekDays" :key="index" class="day">
          <div class="date">{{ day.date }}</div>
          <div class="events">
            <div v-for="event in day.events" :key="event.id" class="event">
              {{ event.name }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        weekDays: []
      };
    },
    mounted() {
      this.generateWeekDays();
    },
    methods: {
      generateWeekDays() {
        const today = new Date();
        const firstDayOfWeek = today.getDate() - today.getDay(); // 周日
        for (let i = 0; i < 7; i++) {
          const date = new Date(today.setDate(firstDayOfWeek + i));
          this.weekDays.push({
            date: date.toLocaleDateString(),
            events: this.getEventsForDate(date) // 获取某天的事件
          });
        }
      },
      getEventsForDate(date) {
        // 模拟一些事件
        const events = [
        { id: 1, name: '完成第一章 ' },
          { id: 2, name: '上传文件到云盘' },
          { id: 3, name: '自我介绍' }
        ];
        return events.filter(event => event.id % 2 === date.getDay() % 2); // 简单过滤示例
      }
    }
  };
  </script>
  
  <style>
  .week-calendar {
    max-width: 600px;
    margin: auto;
    text-align: center;
  }
  
  .days {
    display: flex;
    justify-content: space-between;
  }
  
  .day {
    border: 1px solid #ccc;
    padding: 10px;
    flex: 1;
    margin: 5px;
    border-radius: 5px;
  }
  
  .date {
    font-weight: bold;
  }
  
  .events {
    margin-top: 10px;
  }
  </style>
  







  