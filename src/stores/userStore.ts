import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useUserStore = defineStore('user', () => {
    const token = ref<string | null>(localStorage.getItem('userToken'))
    const role = ref<string | null>(localStorage.getItem('userRole'))

    function setRole(newRole: string) {
        role.value = newRole
        localStorage.setItem('userRole', newRole)
    }

    function clearRoll() {
        role.value = null
        localStorage.removeItem('userRole')
    }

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
        role,
        setRole,
        clearRoll,
        isLoggedIn
    }
})
