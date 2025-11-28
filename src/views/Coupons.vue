<template>
  <div class="coupons-page">
    <div class="container">
      <h1 class="page-title">我的优惠券</h1>
      
      <div class="coupons-list">
        <div 
          v-for="coupon in availableCoupons" 
          :key="coupon.id"
          :class="['coupon-card', { used: coupon.status === 'used', expired: coupon.status === 'expired' }]"
        >
          <div class="coupon-left">
            <div class="coupon-value">
              <span v-if="coupon.type === 'cash'">¥{{ coupon.value }}</span>
              <span v-else>{{ coupon.value }}折</span>
            </div>
            <div class="coupon-type">
              <span v-if="coupon.type === 'cash'">满减券</span>
              <span v-else>折扣券</span>
            </div>
          </div>
          <div class="coupon-right">
            <h3>{{ coupon.name }}</h3>
            <p class="coupon-code">优惠码：{{ coupon.code }}</p>
            <p class="coupon-condition">
              满¥{{ coupon.minAmount }}可用
              <span v-if="coupon.maxDiscount">，最高优惠¥{{ coupon.maxDiscount }}</span>
            </p>
            <p class="coupon-validity">
              有效期：{{ coupon.validFrom }} 至 {{ coupon.validTo }}
            </p>
            <div class="coupon-status">
              <span v-if="coupon.status === 'available'" class="status-available">可使用</span>
              <span v-else-if="coupon.status === 'used'" class="status-used">已使用</span>
              <span v-else class="status-expired">已过期</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCouponsStore } from '../stores/coupons'

const couponsStore = useCouponsStore()
const availableCoupons = computed(() => couponsStore.coupons)
</script>

<style scoped>
.coupons-page {
  padding: 40px 0;
}

.coupons-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
}

.coupon-card {
  display: flex;
  background: var(--white);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: relative;
}

.coupon-card.used,
.coupon-card.expired {
  opacity: 0.6;
}

.coupon-left {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: var(--white);
  padding: 30px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 120px;
}

.coupon-value {
  font-size: 36px;
  font-weight: bold;
  margin-bottom: 10px;
}

.coupon-type {
  font-size: 14px;
  opacity: 0.9;
}

.coupon-right {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.coupon-right h3 {
  margin-bottom: 10px;
  color: var(--text-color);
}

.coupon-code {
  font-size: 14px;
  color: var(--text-light);
  margin-bottom: 8px;
  font-family: monospace;
  background: var(--bg-color);
  padding: 5px 10px;
  border-radius: 4px;
  display: inline-block;
}

.coupon-condition,
.coupon-validity {
  font-size: 14px;
  color: var(--text-light);
  margin-bottom: 5px;
}

.coupon-status {
  margin-top: 10px;
}

.status-available {
  color: var(--success-color);
  font-weight: bold;
}

.status-used {
  color: var(--text-light);
}

.status-expired {
  color: var(--error-color);
}

@media (max-width: 768px) {
  .coupons-list {
    grid-template-columns: 1fr;
  }

  .coupon-card {
    flex-direction: column;
  }

  .coupon-left {
    min-width: 100%;
    padding: 20px;
  }
}
</style>
