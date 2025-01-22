import { createApp } from 'vue'
import '@/assets/css/main.css'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import { useUserStore } from '@/stores/userStore'
import Notification from './components/Notification.vue'

const pinia = createPinia()
const app = createApp(App).use(router).use(pinia)

const userStore = useUserStore()

// 创建通知组件的实例并挂载到 body
const notificationInstance = createApp(Notification)
const notificationEl = document.createElement('div')
document.body.appendChild(notificationEl)

const notification = notificationInstance.mount(notificationEl) as InstanceType<typeof Notification>

// 将通知组件的方法挂载到全局属性
app.config.globalProperties.$notify = notification.showNotification

app.mount('#app')

if (!userStore.isLoggedIn) {
    router.push('/login')
}
