import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: null as string | null,
  }),
  actions: {
    setToken(token: string) {
      this.token = token
      // 可以选择将 token 存储在 localStorage 中，以便在页面刷新后保持登录状态
      localStorage.setItem('userToken', token)
    },
    clearToken() {
      this.token = null
      localStorage.removeItem('userToken')
    },
  },
  getters: {
    isLoggedIn: (state) => !!state.token,
  },
})