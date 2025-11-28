<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <div class="logo">
          <router-link to="/">🌱 有机食品商城</router-link>
        </div>
        
        <nav class="nav" :class="{ active: mobileMenuOpen }">
          <router-link to="/" @click="closeMobileMenu">首页</router-link>
          <router-link to="/products" @click="closeMobileMenu">商品</router-link>
          <router-link to="/subscription" @click="closeMobileMenu" v-if="isAuthenticated">订阅</router-link>
          <router-link to="/member" @click="closeMobileMenu" v-if="isAuthenticated">会员中心</router-link>
        </nav>

        <div class="header-actions">
          <router-link to="/cart" class="cart-icon">
            🛒
            <span class="cart-badge" v-if="totalItems > 0">{{ totalItems }}</span>
          </router-link>
          
          <div class="user-menu" v-if="isAuthenticated">
            <span class="username">{{ user?.username }}</span>
            <button @click="handleLogout" class="btn-logout">退出</button>
          </div>
          <div class="user-menu" v-else>
            <router-link to="/login" class="btn-outline">登录</router-link>
            <router-link to="/register" class="btn-primary">注册</router-link>
          </div>

          <button class="mobile-menu-btn" @click="toggleMobileMenu">☰</button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { useCartStore } from '../../stores/cart'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const mobileMenuOpen = ref(false)

const isAuthenticated = computed(() => authStore.isAuthenticated)
const user = computed(() => authStore.user)
const totalItems = computed(() => cartStore.totalItems)

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

function handleLogout() {
  authStore.logout()
  router.push('/')
}
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: var(--white);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  height: 80px;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
}

.logo a {
  font-size: 24px;
  font-weight: bold;
  color: var(--primary-color);
  text-decoration: none;
}

.nav {
  display: flex;
  gap: 30px;
}

.nav a {
  color: var(--text-color);
  text-decoration: none;
  font-size: 16px;
  transition: color 0.3s;
}

.nav a:hover,
.nav a.router-link-active {
  color: var(--primary-color);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.cart-icon {
  position: relative;
  font-size: 24px;
  text-decoration: none;
  color: var(--text-color);
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: var(--error-color);
  color: var(--white);
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}

.user-menu {
  display: flex;
  align-items: center;
  gap: 10px;
}

.username {
  color: var(--text-color);
}

.btn-logout {
  padding: 8px 16px;
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  cursor: pointer;
  color: var(--text-color);
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: var(--text-color);
}

@media (max-width: 768px) {
  .nav {
    position: fixed;
    top: 80px;
    left: 0;
    right: 0;
    background: var(--white);
    flex-direction: column;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transform: translateX(-100%);
    transition: transform 0.3s;
  }

  .nav.active {
    transform: translateX(0);
  }

  .mobile-menu-btn {
    display: block;
  }

  .user-menu .btn-outline,
  .user-menu .btn-primary {
    padding: 8px 12px;
    font-size: 14px;
  }
}
</style>
