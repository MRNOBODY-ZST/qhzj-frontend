import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useUserStore = defineStore('user', () => {
    const token = ref<string | null>(localStorage.getItem('userToken'))
    const role = ref<string | null>(localStorage.getItem('userRole'))
    const userId = ref<string | null>(localStorage.getItem('userId'));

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

    function setUserId(newUserId: string) {
        userId.value = newUserId;
        localStorage.setItem('userId', newUserId); 
    }

    function clearUserId() {
        userId.value = null;
        localStorage.removeItem('userId'); 
    }

    const isLoggedIn = computed(() => !!token.value)

    return {
        token,
        setToken,
        clearToken,
        role,
        setRole,
        clearRoll,
        userId, 
        setUserId, 
        clearUserId, 
        isLoggedIn
    }
})
