<template>
  <div class="register-page">
    <div class="container">
      <div class="register-form-wrapper">
        <div class="register-form">
          <h1>注册</h1>
          <form @submit.prevent="handleRegister">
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
              <label>邮箱</label>
              <input 
                type="email" 
                v-model="form.email" 
                class="input" 
                required 
                placeholder="请输入邮箱"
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
            <div class="form-group">
              <label>确认密码</label>
              <input 
                type="password" 
                v-model="form.confirmPassword" 
                class="input" 
                required 
                placeholder="请再次输入密码"
              />
            </div>
            <button type="submit" class="btn btn-primary btn-block">注册</button>
            <div class="form-footer">
              <p>已有账号？<router-link to="/login">立即登录</router-link></p>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})

function handleRegister() {
  if (!form.value.username || !form.value.email || !form.value.password) {
    alert('请填写完整信息')
    return
  }

  if (form.value.password !== form.value.confirmPassword) {
    alert('两次密码输入不一致')
    return
  }

  authStore.register({
    username: form.value.username,
    email: form.value.email
  })

  alert('注册成功！欢迎加入，已赠送100积分！')
  router.push('/')
}
</script>

<style scoped>
.register-page {
  padding: 60px 0;
  min-height: calc(100vh - 160px);
  display: flex;
  align-items: center;
}

.register-form-wrapper {
  max-width: 400px;
  margin: 0 auto;
  width: 100%;
}

.register-form {
  background: var(--white);
  border-radius: 8px;
  padding: 40px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.register-form h1 {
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
