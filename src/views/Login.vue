<template>
  <div class="login-page">
    <div class="container">
      <div class="login-form-wrapper">
        <div class="login-form">
          <h1>登录</h1>
          <form @submit.prevent="handleLogin">
            <div class="form-group">
              <label>用户名</label>
              <input 
                type="text" 
                v-model="form.username" 
                class="input" 
                required 
                placeholder="请输入用户名"
              />
            </div>
            <div class="form-group">
              <label>密码</label>
              <input 
                type="password" 
                v-model="form.password" 
                class="input" 
                required 
                placeholder="请输入密码"
              />
            </div>
            <button type="submit" class="btn btn-primary btn-block">登录</button>
            <div class="form-footer">
              <p>还没有账号？<router-link to="/register">立即注册</router-link></p>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = ref({
  username: '',
  password: ''
})

function handleLogin() {
  // 模拟登录验证
  if (form.value.username && form.value.password) {
    authStore.login({
      username: form.value.username,
      email: `${form.value.username}@example.com`
    })
    
    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } else {
    alert('请输入用户名和密码')
  }
}
</script>

<style scoped>
.login-page {
  padding: 60px 0;
  min-height: calc(100vh - 160px);
  display: flex;
  align-items: center;
}

.login-form-wrapper {
  max-width: 400px;
  margin: 0 auto;
  width: 100%;
}

.login-form {
  background: var(--white);
  border-radius: 8px;
  padding: 40px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.login-form h1 {
  text-align: center;
  margin-bottom: 30px;
  color: var(--primary-color);
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: var(--text-color);
  font-weight: 500;
}

.btn-block {
  width: 100%;
  margin-top: 10px;
}

.form-footer {
  text-align: center;
  margin-top: 20px;
  color: var(--text-light);
}

.form-footer a {
  color: var(--primary-color);
  text-decoration: none;
}
</style>
