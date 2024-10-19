import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(null)

  function setToken(newToken: string) {
    token.value = newToken
    // 可以选择将 token 存储在 localStorage 中，以便在页面刷新后保持登录状态
    localStorage.setItem('userToken', newToken)
  }

  function clearToken() {
    token.value = null
    localStorage.removeItem('userToken')
  }

  const isLoggedIn = computed(() => !!token.value)

  return {
    token,
    setToken,
    clearToken,
    isLoggedIn
  }
})
