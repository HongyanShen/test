<template>
  <div class="member-center">
    <div class="container">
      <h1 class="page-title">会员中心</h1>
      
      <div class="member-content">
        <div class="member-sidebar">
          <div class="member-info card">
            <div class="member-avatar">👤</div>
            <h2>{{ user?.username }}</h2>
            <div class="member-level">
              <span :class="['level-badge', user?.memberLevel]">
                {{ getLevelText(user?.memberLevel) }}
              </span>
            </div>
            <div class="member-stats">
              <div class="stat-item">
                <span class="stat-label">积分</span>
                <span class="stat-value">{{ user?.points || 0 }}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">加入时间</span>
                <span class="stat-value">{{ formatDate(user?.joinDate) }}</span>
              </div>
            </div>
          </div>

          <nav class="member-nav">
            <router-link to="/member" class="nav-item">个人中心</router-link>
            <router-link to="/orders" class="nav-item">我的订单</router-link>
            <router-link to="/coupons" class="nav-item">我的优惠券</router-link>
            <router-link to="/points" class="nav-item">积分中心</router-link>
            <router-link to="/subscription" class="nav-item">订阅管理</router-link>
          </nav>
        </div>

        <div class="member-main">
          <div class="card">
            <h2>会员信息</h2>
            <div class="info-grid">
              <div class="info-item">
                <label>用户名：</label>
                <span>{{ user?.username }}</span>
              </div>
              <div class="info-item">
                <label>邮箱：</label>
                <span>{{ user?.email }}</span>
              </div>
              <div class="info-item">
                <label>会员等级：</label>
                <span :class="['level-text', user?.memberLevel]">
                  {{ getLevelText(user?.memberLevel) }}
                </span>
              </div>
              <div class="info-item">
                <label>当前积分：</label>
                <span class="points-text">{{ user?.points || 0 }}</span>
              </div>
            </div>
          </div>

          <div class="card">
            <h2>会员权益</h2>
            <div class="benefits">
              <div class="benefit-item">
                <span class="benefit-icon">🎁</span>
                <div>
                  <h3>生日礼包</h3>
                  <p>生日当月享受专属优惠</p>
                </div>
              </div>
              <div class="benefit-item">
                <span class="benefit-icon">💰</span>
                <div>
                  <h3>积分奖励</h3>
                  <p>消费获得积分，积分可抵扣现金</p>
                </div>
              </div>
              <div class="benefit-item">
                <span class="benefit-icon">🎫</span>
                <div>
                  <h3>专属优惠券</h3>
                  <p>定期发放会员专享优惠券</p>
                </div>
              </div>
              <div class="benefit-item">
                <span class="benefit-icon">🚚</span>
                <div>
                  <h3>免费配送</h3>
                  <p>满额享受免费配送服务</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const user = computed(() => authStore.user)

function getLevelText(level) {
  const levels = {
    bronze: '铜牌会员',
    silver: '银牌会员',
    gold: '金牌会员',
    platinum: '白金会员'
  }
  return levels[level] || '普通会员'
}

function formatDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN')
}
</script>

<style scoped>
.member-center {
  padding: 40px 0;
}

.member-content {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 30px;
}

.member-sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.member-info {
  text-align: center;
}

.member-avatar {
  font-size: 64px;
  margin-bottom: 15px;
}

.member-info h2 {
  margin-bottom: 15px;
  color: var(--text-color);
}

.level-badge {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: bold;
}

.level-badge.bronze {
  background: #cd7f32;
  color: var(--white);
}

.level-badge.silver {
  background: #c0c0c0;
  color: var(--white);
}

.level-badge.gold {
  background: #ffd700;
  color: var(--text-color);
}

.level-badge.platinum {
  background: #e5e4e2;
  color: var(--text-color);
}

.member-stats {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
}

.stat-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.stat-label {
  color: var(--text-light);
}

.stat-value {
  font-weight: bold;
  color: var(--primary-color);
}

.member-nav {
  background: var(--white);
  border-radius: 8px;
  padding: 20px;
}

.nav-item {
  display: block;
  padding: 12px 15px;
  color: var(--text-color);
  text-decoration: none;
  border-radius: 4px;
  margin-bottom: 5px;
  transition: all 0.3s;
}

.nav-item:hover,
.nav-item.router-link-active {
  background: var(--primary-color);
  color: var(--white);
}

.member-main h2 {
  margin-bottom: 20px;
  color: var(--primary-color);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.info-item {
  display: flex;
  align-items: center;
}

.info-item label {
  font-weight: 500;
  margin-right: 10px;
  color: var(--text-light);
}

.level-text {
  font-weight: bold;
}

.level-text.bronze {
  color: #cd7f32;
}

.level-text.silver {
  color: #c0c0c0;
}

.level-text.gold {
  color: #ffd700;
}

.level-text.platinum {
  color: #e5e4e2;
}

.points-text {
  color: var(--error-color);
  font-weight: bold;
  font-size: 18px;
}

.benefits {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.benefit-item {
  display: flex;
  gap: 15px;
  padding: 20px;
  background: var(--bg-color);
  border-radius: 8px;
}

.benefit-icon {
  font-size: 32px;
}

.benefit-item h3 {
  margin-bottom: 5px;
  color: var(--text-color);
}

.benefit-item p {
  color: var(--text-light);
  font-size: 14px;
}

@media (max-width: 1024px) {
  .member-content {
    grid-template-columns: 1fr;
  }

  .member-sidebar {
    order: 2;
  }

  .member-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .nav-item {
    flex: 1;
    min-width: 120px;
    text-align: center;
  }
}

@media (max-width: 768px) {
  .info-grid,
  .benefits {
    grid-template-columns: 1fr;
  }
}
</style>
