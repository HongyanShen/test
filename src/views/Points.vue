<template>
  <div class="points-page">
    <div class="container">
      <h1 class="page-title">积分中心</h1>
      
      <div class="points-overview card">
        <div class="points-display">
          <div class="points-icon">💎</div>
          <div class="points-info">
            <h2>当前积分</h2>
            <div class="points-value">{{ user?.points || 0 }}</div>
            <p class="points-rate">100积分 = 1元</p>
          </div>
        </div>
      </div>

      <div class="points-content">
        <div class="points-section card">
          <h2>积分规则</h2>
          <div class="rules-list">
            <div class="rule-item">
              <span class="rule-icon">🛒</span>
              <div class="rule-content">
                <h3>购物获得积分</h3>
                <p>每消费1元获得1积分</p>
              </div>
            </div>
            <div class="rule-item">
              <span class="rule-icon">📝</span>
              <div class="rule-content">
                <h3>评价获得积分</h3>
                <p>完成商品评价可获得10积分</p>
              </div>
            </div>
            <div class="rule-item">
              <span class="rule-icon">🎁</span>
              <div class="rule-content">
                <h3>注册赠送</h3>
                <p>新用户注册即送100积分</p>
              </div>
            </div>
            <div class="rule-item">
              <span class="rule-icon">💰</span>
              <div class="rule-content">
                <h3>积分使用</h3>
                <p>100积分可抵扣1元，可在结算时使用</p>
              </div>
            </div>
          </div>
        </div>

        <div class="points-section card">
          <h2>积分记录</h2>
          <div class="points-history">
            <div v-if="pointsHistory.length === 0" class="empty-history">
              <p>暂无积分记录</p>
            </div>
            <div v-else>
              <div 
                v-for="record in pointsHistory" 
                :key="record.id"
                class="history-item"
              >
                <div class="history-info">
                  <h3>{{ record.description }}</h3>
                  <span class="history-date">{{ formatDate(record.date) }}</span>
                </div>
                <div :class="['history-points', record.type]">
                  <span v-if="record.type === 'earn'">+</span>
                  <span v-else>-</span>
                  {{ record.points }}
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
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const user = computed(() => authStore.user)

const pointsHistory = ref([
  {
    id: 1,
    description: '注册赠送',
    points: 100,
    type: 'earn',
    date: new Date().toISOString()
  },
  {
    id: 2,
    description: '购物获得',
    points: 50,
    type: 'earn',
    date: new Date(Date.now() - 86400000).toISOString()
  }
])

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN')
}
</script>

<style scoped>
.points-page {
  padding: 40px 0;
}

.points-overview {
  margin-bottom: 30px;
}

.points-display {
  display: flex;
  align-items: center;
  gap: 30px;
  padding: 30px;
}

.points-icon {
  font-size: 80px;
}

.points-info h2 {
  margin-bottom: 10px;
  color: var(--text-light);
  font-size: 18px;
}

.points-value {
  font-size: 48px;
  font-weight: bold;
  color: var(--primary-color);
  margin-bottom: 10px;
}

.points-rate {
  color: var(--text-light);
  font-size: 14px;
}

.points-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
}

.points-section h2 {
  margin-bottom: 20px;
  color: var(--primary-color);
}

.rules-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.rule-item {
  display: flex;
  gap: 15px;
  padding: 20px;
  background: var(--bg-color);
  border-radius: 8px;
}

.rule-icon {
  font-size: 32px;
}

.rule-content h3 {
  margin-bottom: 5px;
  color: var(--text-color);
}

.rule-content p {
  color: var(--text-light);
  font-size: 14px;
}

.points-history {
  max-height: 400px;
  overflow-y: auto;
}

.empty-history {
  text-align: center;
  padding: 40px;
  color: var(--text-light);
}

.history-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid var(--border-color);
}

.history-item:last-child {
  border-bottom: none;
}

.history-info {
  flex: 1;
}

.history-info h3 {
  margin-bottom: 5px;
  color: var(--text-color);
}

.history-date {
  font-size: 14px;
  color: var(--text-light);
}

.history-points {
  font-size: 20px;
  font-weight: bold;
}

.history-points.earn {
  color: var(--success-color);
}

.history-points.use {
  color: var(--error-color);
}

@media (max-width: 1024px) {
  .points-content {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .points-display {
    flex-direction: column;
    text-align: center;
  }

  .points-value {
    font-size: 36px;
  }
}
</style>
