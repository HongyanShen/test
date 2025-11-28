<template>
  <div class="orders-page">
    <div class="container">
      <h1 class="page-title">我的订单</h1>
      
      <div v-if="orders.length === 0" class="empty-orders">
        <p>暂无订单</p>
        <router-link to="/products" class="btn btn-primary">去购物</router-link>
      </div>
      
      <div v-else class="orders-list">
        <div v-for="order in orders" :key="order.id" class="order-card">
          <div class="order-header">
            <div class="order-info">
              <span class="order-no">订单号：{{ order.orderNo }}</span>
              <span class="order-date">{{ formatDate(order.createdAt) }}</span>
            </div>
            <span :class="['order-status', order.status]">
              {{ getStatusText(order.status) }}
            </span>
          </div>
          
          <div class="order-items">
            <div v-for="item in order.items" :key="item.id" class="order-item">
              <img :src="item.image" :alt="item.name" class="item-image" />
              <div class="item-info">
                <h3>{{ item.name }}</h3>
                <div class="item-specs">
                  <span>数量：{{ item.quantity }}</span>
                  <span>单价：¥{{ item.price }}</span>
                </div>
              </div>
              <div class="item-total">¥{{ (item.price * item.quantity).toFixed(2) }}</div>
            </div>
          </div>
          
          <div class="order-footer">
            <div class="order-summary">
              <div class="summary-row" v-if="order.discountAmount > 0">
                <span>优惠金额：</span>
                <span class="discount">-¥{{ order.discountAmount.toFixed(2) }}</span>
              </div>
              <div class="summary-row" v-if="order.pointsUsed > 0">
                <span>积分抵扣：</span>
                <span class="discount">-¥{{ (order.pointsUsed / 100).toFixed(2) }}</span>
              </div>
              <div class="summary-row total">
                <span>实付金额：</span>
                <span class="total-amount">¥{{ order.finalAmount.toFixed(2) }}</span>
              </div>
            </div>
            <div class="order-actions">
              <button 
                v-if="order.status === 'pending'" 
                @click="cancelOrder(order.id)"
                class="btn btn-outline"
              >
                取消订单
              </button>
              <button 
                v-if="order.status === 'delivered'" 
                class="btn btn-primary"
              >
                再次购买
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useOrdersStore } from '../stores/orders'

const ordersStore = useOrdersStore()
const orders = computed(() => ordersStore.orders)

function getStatusText(status) {
  const statusMap = {
    pending: '待支付',
    paid: '已支付',
    shipped: '已发货',
    delivered: '已送达',
    cancelled: '已取消'
  }
  return statusMap[status] || status
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN')
}

function cancelOrder(orderId) {
  if (confirm('确定要取消这个订单吗？')) {
    ordersStore.updateOrderStatus(orderId, 'cancelled')
  }
}
</script>

<style scoped>
.orders-page {
  padding: 40px 0;
}

.empty-orders {
  text-align: center;
  padding: 60px 20px;
}

.empty-orders p {
  font-size: 18px;
  color: var(--text-light);
  margin-bottom: 20px;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.order-card {
  background: var(--white);
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid var(--border-color);
}

.order-info {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.order-no {
  font-weight: bold;
  color: var(--text-color);
}

.order-date {
  font-size: 14px;
  color: var(--text-light);
}

.order-status {
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: bold;
}

.order-status.pending {
  background: var(--warning-color);
  color: var(--text-color);
}

.order-status.paid,
.order-status.shipped {
  background: var(--primary-color);
  color: var(--white);
}

.order-status.delivered {
  background: var(--success-color);
  color: var(--white);
}

.order-status.cancelled {
  background: var(--text-light);
  color: var(--white);
}

.order-items {
  margin-bottom: 20px;
}

.order-item {
  display: grid;
  grid-template-columns: 80px 1fr 100px;
  gap: 15px;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid var(--border-color);
}

.order-item:last-child {
  border-bottom: none;
}

.item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
}

.item-info h3 {
  margin-bottom: 8px;
}

.item-specs {
  display: flex;
  gap: 15px;
  font-size: 14px;
  color: var(--text-light);
}

.item-total {
  text-align: right;
  font-weight: bold;
  color: var(--error-color);
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-top: 15px;
  border-top: 1px solid var(--border-color);
}

.order-summary {
  text-align: right;
}

.summary-row {
  margin-bottom: 8px;
  font-size: 14px;
}

.summary-row.total {
  font-size: 18px;
  font-weight: bold;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--border-color);
}

.discount {
  color: var(--success-color);
}

.total-amount {
  color: var(--error-color);
  font-size: 20px;
}

.order-actions {
  display: flex;
  gap: 10px;
}

@media (max-width: 768px) {
  .order-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .order-item {
    grid-template-columns: 60px 1fr;
    gap: 10px;
  }

  .item-total {
    grid-column: 2;
    text-align: left;
  }

  .order-footer {
    flex-direction: column;
    gap: 15px;
  }

  .order-summary {
    text-align: left;
    width: 100%;
  }
}
</style>
