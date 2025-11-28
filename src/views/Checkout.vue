<template>
  <div class="checkout-page">
    <div class="container">
      <h1 class="page-title">结算</h1>
      
      <div v-if="cartItems.length === 0" class="empty-cart">
        <p>购物车是空的</p>
        <router-link to="/products" class="btn btn-primary">去购物</router-link>
      </div>
      
      <div v-else class="checkout-content">
        <div class="checkout-form">
          <div class="form-section">
            <h2>收货地址</h2>
            <div class="form-group">
              <label>收货人姓名</label>
              <input type="text" v-model="shippingAddress.name" class="input" required />
            </div>
            <div class="form-group">
              <label>联系电话</label>
              <input type="tel" v-model="shippingAddress.phone" class="input" required />
            </div>
            <div class="form-group">
              <label>详细地址</label>
              <textarea v-model="shippingAddress.address" class="input" rows="3" required></textarea>
            </div>
          </div>

          <div class="form-section" v-if="isAuthenticated">
            <h2>优惠券</h2>
            <div class="coupon-selector">
              <select v-model="selectedCouponId" class="input">
                <option value="">不使用优惠券</option>
                <option 
                  v-for="coupon in availableCoupons" 
                  :key="coupon.id" 
                  :value="coupon.id"
                >
                  {{ coupon.name }} - {{ coupon.code }}
                </option>
              </select>
            </div>
            <div v-if="selectedCoupon" class="coupon-info">
              <p>优惠金额：¥{{ discountAmount.toFixed(2) }}</p>
            </div>
          </div>

          <div class="form-section" v-if="isAuthenticated && user.points > 0">
            <h2>积分使用</h2>
            <div class="points-selector">
              <label>
                <input type="checkbox" v-model="usePoints" />
                使用积分 (可用：{{ user.points }}，100积分=1元)
              </label>
              <input 
                v-if="usePoints" 
                type="number" 
                v-model.number="pointsToUse" 
                :max="Math.min(user.points, Math.floor(subtotal * 100))"
                min="0"
                class="input"
                style="margin-top: 10px;"
              />
            </div>
            <div v-if="usePoints" class="points-info">
              <p>使用积分：{{ pointsToUse }}，抵扣金额：¥{{ (pointsToUse / 100).toFixed(2) }}</p>
            </div>
          </div>

          <div class="form-section">
            <h2>支付方式</h2>
            <div class="payment-methods">
              <label class="payment-option">
                <input type="radio" v-model="paymentMethod" value="alipay" />
                <span>支付宝</span>
              </label>
              <label class="payment-option">
                <input type="radio" v-model="paymentMethod" value="wechat" />
                <span>微信支付</span>
              </label>
              <label class="payment-option">
                <input type="radio" v-model="paymentMethod" value="card" />
                <span>银行卡</span>
              </label>
            </div>
          </div>
        </div>

        <div class="order-summary">
          <h2>订单摘要</h2>
          <div class="order-items">
            <div v-for="item in cartItems" :key="item.id" class="order-item">
              <span>{{ item.name }} x {{ item.quantity }}</span>
              <span>¥{{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
          </div>
          <div class="order-totals">
            <div class="total-row">
              <span>商品总价：</span>
              <span>¥{{ subtotal.toFixed(2) }}</span>
            </div>
            <div class="total-row" v-if="discountAmount > 0">
              <span>优惠金额：</span>
              <span class="discount">-¥{{ discountAmount.toFixed(2) }}</span>
            </div>
            <div class="total-row" v-if="pointsDiscount > 0">
              <span>积分抵扣：</span>
              <span class="discount">-¥{{ pointsDiscount.toFixed(2) }}</span>
            </div>
            <div class="total-row final-total">
              <span>实付金额：</span>
              <span class="final-amount">¥{{ finalAmount.toFixed(2) }}</span>
            </div>
          </div>
          <button @click="submitOrder" class="btn btn-primary btn-submit">提交订单</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import { useOrdersStore } from '../stores/orders'
import { useCouponsStore } from '../stores/coupons'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()
const ordersStore = useOrdersStore()
const couponsStore = useCouponsStore()

const isAuthenticated = computed(() => authStore.isAuthenticated)
const user = computed(() => authStore.user)
const cartItems = computed(() => cartStore.items)
const availableCoupons = computed(() => couponsStore.availableCoupons)

const shippingAddress = ref({
  name: '',
  phone: '',
  address: ''
})

const selectedCouponId = ref('')
const usePoints = ref(false)
const pointsToUse = ref(0)
const paymentMethod = ref('alipay')

const subtotal = computed(() => cartStore.totalPrice)

const selectedCoupon = computed(() => {
  if (!selectedCouponId.value) return null
  return couponsStore.coupons.find(c => c.id === selectedCouponId.value)
})

const discountAmount = computed(() => {
  if (!selectedCoupon.value) return 0
  return couponsStore.calculateDiscount(selectedCoupon.value, subtotal.value)
})

const pointsDiscount = computed(() => {
  if (!usePoints.value) return 0
  return pointsToUse.value / 100
})

const finalAmount = computed(() => {
  return Math.max(0, subtotal.value - discountAmount.value - pointsDiscount.value)
})

function submitOrder() {
  if (!shippingAddress.value.name || !shippingAddress.value.phone || !shippingAddress.value.address) {
    alert('请填写完整的收货地址')
    return
  }

  const order = ordersStore.createOrder({
    items: cartItems.value,
    totalAmount: subtotal.value,
    discountAmount: discountAmount.value,
    pointsUsed: usePoints.value ? pointsToUse.value : 0,
    finalAmount: finalAmount.value,
    shippingAddress: shippingAddress.value,
    paymentMethod: paymentMethod.value,
    couponId: selectedCouponId.value || null
  })

  if (selectedCoupon.value) {
    couponsStore.useCoupon(selectedCoupon.value.id)
  }

  cartStore.clearCart()
  
  alert('订单提交成功！订单号：' + order.orderNo)
  router.push('/orders')
}
</script>

<style scoped>
.checkout-page {
  padding: 40px 0;
}

.checkout-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 30px;
}

.form-section {
  background: var(--white);
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.form-section h2 {
  margin-bottom: 20px;
  color: var(--primary-color);
  font-size: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: var(--text-color);
  font-weight: 500;
}

.form-group textarea {
  resize: vertical;
}

.coupon-selector,
.points-selector {
  margin-bottom: 15px;
}

.coupon-info,
.points-info {
  padding: 10px;
  background: var(--bg-color);
  border-radius: 4px;
  color: var(--success-color);
}

.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.payment-option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  cursor: pointer;
}

.payment-option:hover {
  border-color: var(--primary-color);
}

.order-summary {
  background: var(--white);
  border-radius: 8px;
  padding: 20px;
  height: fit-content;
  position: sticky;
  top: 100px;
}

.order-summary h2 {
  margin-bottom: 20px;
  color: var(--primary-color);
}

.order-items {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-color);
}

.order-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.order-totals {
  margin-bottom: 20px;
}

.total-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.discount {
  color: var(--success-color);
}

.final-total {
  padding-top: 15px;
  border-top: 2px solid var(--border-color);
  font-size: 18px;
  font-weight: bold;
}

.final-amount {
  color: var(--error-color);
  font-size: 24px;
}

.btn-submit {
  width: 100%;
  padding: 15px;
  font-size: 18px;
}

@media (max-width: 1024px) {
  .checkout-content {
    grid-template-columns: 1fr;
  }

  .order-summary {
    position: static;
  }
}
</style>
