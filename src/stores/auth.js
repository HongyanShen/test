import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)

  const isAuthenticated = computed(() => !!token.value && !!user.value)

  function login(loginData) {
    // 模拟登录
    user.value = {
      id: 1,
      username: loginData.username,
      email: loginData.email || `${loginData.username}@example.com`,
      memberLevel: 'gold', // bronze, silver, gold, platinum
      points: 1000,
      joinDate: new Date().toISOString()
    }
    token.value = 'mock_token_' + Date.now()
    localStorage.setItem('token', token.value)
    localStorage.setItem('user', JSON.stringify(user.value))
  }

  function register(registerData) {
    // 模拟注册
    user.value = {
      id: Date.now(),
      username: registerData.username,
      email: registerData.email,
      memberLevel: 'bronze',
      points: 100, // 注册送100积分
      joinDate: new Date().toISOString()
    }
    token.value = 'mock_token_' + Date.now()
    localStorage.setItem('token', token.value)
    localStorage.setItem('user', JSON.stringify(user.value))
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  function loadUser() {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      user.value = JSON.parse(savedUser)
    }
  }

  // 初始化时加载用户信息
  loadUser()

  return {
    user,
    token,
    isAuthenticated,
    login,
    register,
    logout,
    loadUser
  }
})
