<template>  
  
   
  <div class="teaching-calendar">  
    <h1 class="first">上海海事大学教学日历</h1>  
    <div class="page-container">   </div>  
    <!-- 其他页面内容 -->  
  </div>  
    
      


   <div class="px-4 sm:px-6 lg:px-8">
    <div class="sm:flex sm:items-center">
      <div class="sm:flex-auto">
        <h1 class="text-base font-semibold leading-6 text-gray-900"></h1>
        <p class="mt-2 text-sm text-gray-700"></p>
      </div>
      
    </div>
    <div class="mt-8 flow-root">
      <div class="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div class="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <table class="min-w-full divide-y divide-gray-300">
            <thead>
              <tr>
                <th scope="col" class="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0">周次</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">课次</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">教学内容</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">学时数</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">教学方式</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">教学活动</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">课程思政切入点（是/否）</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">参考书目</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">答疑时间及地点</th>
                <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">答疑时数</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-for="person in people" :key="person.email">
                <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0">{{ person.name }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.title }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.email }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.role }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.style }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.activity }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.point }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.books }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.place }}</td>
                <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{{ person.time }}</td>
                <td class="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                  <a href="#" class="text-indigo-600 hover:text-indigo-900"
                    ><span class="sr-only">, {{ person.name }}</span></a
                  >
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>


</template>  
  
  


<script setup long="ts">
import { plugin } from 'postcss';

const people = [
  { name: '第一周', title: '第一次课', email: '随机试验、样本空间', role: '3' ,style:'线下',activity:'讲授',point:'是',books:'《概率论和数理统计（第五版）》',place:'周一12:00地点：1C318',time:'6'},
  { name: '第二周', title: '第二次课', email: '等可能概型', role: '3' ,style:'线下',activity:'讲授和讨论',point:'否',books:'',place:'',time:'6'},
  { name: '第三周', title: '第三次课', email: '随机变量、条件概率', role: '3' ,style:'线下',activity:'讲授',point:'否',books:'',place:'',time:'6'},
  { name: '第四周', title: '第四次课', email: '离散型随机变量及其分布', role: '3' ,style:'线下',activity:'讲授和讨论',point:'是',books:'',place:'',time:'6'},
  { name: '第五周', title: '第五次课', email: '连续型随机变量及其概率密度', role: '3' ,style:'线下',activity:'讲授',point:'是',books:'',place:'',time:'6'},
  // More people...
]
</script>
  
<style scoped>  
.container {  
  width: 80%;  
  margin: 0 auto;  
  padding: 20px;  
}  
  
.introduction {  
  margin-bottom: 20px;  
  padding: 10px;  
  border: 1px solid #ccc;  
  border-radius: 5px;  
  background-color: #f0f0f0;  
}  
  
.introduction textarea {  
  width: 100%;  
  height: 100px;  
  padding: 10px;  
  box-sizing: border-box;  
}  
  
.data-table {  
  width: 100%;  
  border-collapse: collapse;  
  margin-top: 20px;  
}  
  
.data-table th, .data-table td {  
  border: 1px solid #ddd;  
  padding: 8px;  
  text-align: left;  
}  
  
.data-table th {  
  background-color: #f2f2f2;  
}  
.teaching-calendar {  
  width: 80%;  
  margin: 0 auto;  
  font-family: 'Arial', sans-serif; /* 设置字体 */  
}  
  
.first {  
  font-size: 24px; /* 设置标题字体大小 */  
  font-weight: bold; /* 设置标题字体加粗 */  
  text-align: center; /* 设置标题居中对齐 */ 
 
}  

.title {  
  font-size: 24px; /* 设置标题字体大小 */  
  font-weight: bold; /* 设置标题字体加粗 */  
  text-align: center; /* 设置标题居中对齐 */  
}  
  
.course-details {  
  font-size: 20px; /* 设置课程详情字体大小 */  
  text-align: center; /* 设置课程详情居中对齐 */  
}  
  
.calendar-table {  
  width: 100%;  
  border-collapse: collapse;  
  margin-top: 30px; /* 设置表格上方间距 */  
}  
  
.calendar-table th, .calendar-table td {  
  border: 1px solid #cbe6ed;  
  padding: 10px; /* 设置单元格内边距 */  
  text-align: left;  
}  
  
.calendar-table th {  
  background-color: #cbe6ed; /* 设置表头背景色 */  
  font-weight: bold; /* 设置表头字体加粗 */  
}  
  
.content-header {  
  font-size: 18px; /* 设置教学内容标题字体大小 */  
  font-weight: bold; /* 设置教学内容标题字体加粗 */  
}  
  
.content ul {  
  list-style-type: none; /* 去除列表项前的标记 */  
  padding: 0; /* 去除列表项内边距 */  
}  
  
.content li {  
  margin-bottom: 10px; /* 设置列表项下方间距 */  
  font-size: 20px; /* 设置列表项字体大小 */  
}  
  
/* 图表容器样式（略） */  
/* 如果需要进一步的样式调整，可以在这里添加CSS样式 */  



</style>