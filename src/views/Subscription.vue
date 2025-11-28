<template>
  <div class="subscription-page">
    <div class="container">
      <h1 class="page-title">订阅服务</h1>
      
      <div class="subscription-tabs">
        <button 
          :class="['tab-btn', { active: activeTab === 'plans' }]"
          @click="activeTab = 'plans'"
        >
          订阅计划
        </button>
        <button 
          :class="['tab-btn', { active: activeTab === 'my' }]"
          @click="activeTab = 'my'"
        >
          我的订阅
        </button>
      </div>

      <!-- 订阅计划 -->
      <div v-if="activeTab === 'plans'" class="subscription-plans">
        <div class="plans-intro">
          <h2>定期配送，省心省力</h2>
          <p>选择订阅服务，享受专属折扣，定期自动配送，无需重复下单</p>
        </div>
        
        <div class="plans-grid">
          <div 
            v-for="plan in subscriptionPlans" 
            :key="plan.id"
            class="plan-card"
          >
            <div class="plan-header">
              <h3>{{ plan.productName }}</h3>
              <div class="plan-discount">享受{{ plan.discount }}%折扣</div>
            </div>
            <div class="plan-body">
              <div class="plan-price">
                <span class="price-label">订阅价格：</span>
                <span class="price-value">¥{{ (plan.price * (1 - plan.discount / 100)).toFixed(2) }}</span>
                <span class="price-original">原价¥{{ plan.price }}</span>
              </div>
              <div class="plan-details">
                <div class="detail-item">
                  <span>配送频率：</span>
                  <span>{{ plan.frequencyText }}</span>
                </div>
                <div class="detail-item">
                  <span>订阅时长：</span>
                  <span>{{ plan.duration }}周</span>
                </div>
                <div class="detail-item">
                  <span>总配送次数：</span>
                  <span>{{ plan.duration }}次</span>
                </div>
              </div>
              <p class="plan-description">{{ plan.description }}</p>
            </div>
            <div class="plan-footer">
              <button @click="subscribe(plan)" class="btn btn-primary btn-block">
                立即订阅
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 我的订阅 -->
      <div v-if="activeTab === 'my'" class="my-subscriptions">
        <div v-if="mySubscriptions.length === 0" class="empty-subscriptions">
          <p>暂无订阅</p>
          <button @click="activeTab = 'plans'" class="btn btn-primary">查看订阅计划</button>
        </div>
        
        <div v-else class="subscriptions-list">
          <div 
            v-for="subscription in mySubscriptions" 
            :key="subscription.id"
            class="subscription-card"
          >
            <div class="subscription-header">
              <h3>{{ subscription.productName }}</h3>
              <span :class="['status-badge', subscription.status]">
                {{ getStatusText(subscription.status) }}
              </span>
            </div>
            <div class="subscription-body">
              <div class="subscription-info">
                <div class="info-item">
                  <span class="info-label">配送频率：</span>
                  <span>{{ subscription.frequencyText }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">下次配送：</span>
                  <span>{{ formatDate(subscription.nextDeliveryDate) }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">剩余配送：</span>
                  <span>{{ subscription.remainingDeliveries }}次</span>
                </div>
                <div class="info-item">
                  <span class="info-label">订阅价格：</span>
                  <span class="price">¥{{ subscription.price.toFixed(2) }}</span>
                </div>
              </div>
            </div>
            <div class="subscription-actions">
              <button 
                v-if="subscription.status === 'active'"
                @click="pauseSubscription(subscription.id)"
                class="btn btn-outline"
              >
                暂停订阅
              </button>
              <button 
                v-if="subscription.status === 'paused'"
                @click="resumeSubscription(subscription.id)"
                class="btn btn-primary"
              >
                恢复订阅
              </button>
              <button 
                @click="cancelSubscription(subscription.id)"
                class="btn btn-outline"
              >
                取消订阅
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useSubscriptionStore } from '../stores/subscription'

const subscriptionStore = useSubscriptionStore()
const activeTab = ref('plans')

const subscriptionPlans = computed(() => subscriptionStore.subscriptionPlans)
const mySubscriptions = computed(() => subscriptionStore.subscriptions)

function subscribe(plan) {
  if (confirm(`确定要订阅${plan.productName}吗？`)) {
    subscriptionStore.createSubscription({
      planId: plan.id,
      productId: plan.productId,
      productName: plan.productName,
      frequency: plan.frequency,
      frequencyText: plan.frequencyText,
      price: plan.price * (1 - plan.discount / 100),
      discount: plan.discount,
      duration: plan.duration
    })
    alert('订阅成功！')
    activeTab.value = 'my'
  }
}

function pauseSubscription(subscriptionId) {
  if (confirm('确定要暂停这个订阅吗？')) {
    subscriptionStore.pauseSubscription(subscriptionId)
    alert('订阅已暂停')
  }
}

function resumeSubscription(subscriptionId) {
  subscriptionStore.resumeSubscription(subscriptionId)
  alert('订阅已恢复')
}

function cancelSubscription(subscriptionId) {
  if (confirm('确定要取消这个订阅吗？取消后无法恢复。')) {
    subscriptionStore.cancelSubscription(subscriptionId)
    alert('订阅已取消')
  }
}

function getStatusText(status) {
  const statusMap = {
    active: '进行中',
    paused: '已暂停',
    cancelled: '已取消',
    completed: '已完成'
  }
  return statusMap[status] || status
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN')
}
</script>

<style scoped>
.subscription-page {
  padding: 40px 0;
}

.subscription-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  border-bottom: 2px solid var(--border-color);
}

.tab-btn {
  padding: 12px 24px;
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  cursor: pointer;
  font-size: 16px;
  color: var(--text-light);
  transition: all 0.3s;
  margin-bottom: -2px;
}

.tab-btn.active {
  color: var(--primary-color);
  border-bottom-color: var(--primary-color);
}

.plans-intro {
  text-align: center;
  margin-bottom: 40px;
}

.plans-intro h2 {
  font-size: 32px;
  margin-bottom: 10px;
  color: var(--primary-color);
}

.plans-intro p {
  color: var(--text-light);
  font-size: 16px;
}

.plans-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
}

.plan-card {
  background: var(--white);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}

.plan-header {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: var(--white);
  padding: 20px;
  text-align: center;
}

.plan-header h3 {
  margin-bottom: 10px;
  font-size: 24px;
}

.plan-discount {
  font-size: 14px;
  opacity: 0.9;
}

.plan-body {
  padding: 20px;
  flex: 1;
}

.plan-price {
  text-align: center;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-color);
}

.price-label {
  display: block;
  font-size: 14px;
  color: var(--text-light);
  margin-bottom: 5px;
}

.price-value {
  display: block;
  font-size: 32px;
  font-weight: bold;
  color: var(--error-color);
}

.price-original {
  display: block;
  font-size: 14px;
  color: var(--text-light);
  text-decoration: line-through;
  margin-top: 5px;
}

.plan-details {
  margin-bottom: 15px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 14px;
}

.detail-item span:first-child {
  color: var(--text-light);
}

.plan-description {
  color: var(--text-light);
  font-size: 14px;
  line-height: 1.6;
}

.plan-footer {
  padding: 20px;
  border-top: 1px solid var(--border-color);
}

.empty-subscriptions {
  text-align: center;
  padding: 60px 20px;
}

.empty-subscriptions p {
  font-size: 18px;
  color: var(--text-light);
  margin-bottom: 20px;
}

.subscriptions-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.subscription-card {
  background: var(--white);
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.subscription-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid var(--border-color);
}

.subscription-header h3 {
  color: var(--text-color);
}

.status-badge {
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: bold;
}

.status-badge.active {
  background: var(--success-color);
  color: var(--white);
}

.status-badge.paused {
  background: var(--warning-color);
  color: var(--text-color);
}

.status-badge.cancelled {
  background: var(--text-light);
  color: var(--white);
}

.subscription-info {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin-bottom: 20px;
}

.info-item {
  display: flex;
  flex-direction: column;
}

.info-label {
  font-size: 14px;
  color: var(--text-light);
  margin-bottom: 5px;
}

.info-item .price {
  color: var(--error-color);
  font-weight: bold;
  font-size: 18px;
}

.subscription-actions {
  display: flex;
  gap: 10px;
  padding-top: 15px;
  border-top: 1px solid var(--border-color);
}

@media (max-width: 768px) {
  .plans-grid {
    grid-template-columns: 1fr;
  }

  .subscription-info {
    grid-template-columns: 1fr;
  }

  .subscription-actions {
    flex-direction: column;
  }
}
</style>
