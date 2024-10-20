import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(localStorage.getItem('userToken'))

  function setToken(newToken: string) {
    token.value = newToken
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