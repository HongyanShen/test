<template>
  <div class="cart-page">
    <div class="container">
      <h1 class="page-title">购物车</h1>
      
      <div v-if="items.length === 0" class="empty-cart">
        <p>购物车是空的</p>
        <router-link to="/products" class="btn btn-primary">去购物</router-link>
      </div>
      
      <div v-else class="cart-content">
        <div class="cart-items">
          <div v-for="item in items" :key="item.id" class="cart-item">
            <img :src="item.image" :alt="item.name" class="item-image" />
            <div class="item-info">
              <h3>{{ item.name }}</h3>
              <div class="item-price">¥{{ item.price }}</div>
            </div>
            <div class="item-quantity">
              <button @click="updateQuantity(item.id, item.quantity - 1)">-</button>
              <input type="number" v-model.number="item.quantity" @change="updateQuantity(item.id, item.quantity)" min="1" />
              <button @click="updateQuantity(item.id, item.quantity + 1)">+</button>
            </div>
            <div class="item-total">
              ¥{{ (item.price * item.quantity).toFixed(2) }}
            </div>
            <button @click="removeItem(item.id)" class="btn-remove">删除</button>
          </div>
        </div>
        
        <div class="cart-summary">
          <div class="summary-item">
            <span>商品总数：</span>
            <span>{{ totalItems }}件</span>
          </div>
          <div class="summary-item">
            <span>商品总价：</span>
            <span>¥{{ totalPrice.toFixed(2) }}</span>
          </div>
          <div class="summary-total">
            <span>合计：</span>
            <span class="total-amount">¥{{ totalPrice.toFixed(2) }}</span>
          </div>
          <router-link to="/checkout" class="btn btn-primary btn-checkout">去结算</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()

const items = computed(() => cartStore.items)
const totalItems = computed(() => cartStore.totalItems)
const totalPrice = computed(() => cartStore.totalPrice)

function updateQuantity(productId, quantity) {
  cartStore.updateQuantity(productId, quantity)
}

function removeItem(productId) {
  if (confirm('确定要删除这个商品吗？')) {
    cartStore.removeFromCart(productId)
  }
}
</script>

<style scoped>
.cart-page {
  padding: 40px 0;
}

.page-title {
  font-size: 32px;
  margin-bottom: 30px;
  color: var(--primary-color);
}

.empty-cart {
  text-align: center;
  padding: 60px 20px;
}

.empty-cart p {
  font-size: 18px;
  color: var(--text-light);
  margin-bottom: 20px;
}

.cart-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 30px;
}

.cart-items {
  background: var(--white);
  border-radius: 8px;
  padding: 20px;
}

.cart-item {
  display: grid;
  grid-template-columns: 100px 1fr 150px 100px 80px;
  gap: 20px;
  align-items: center;
  padding: 20px 0;
  border-bottom: 1px solid var(--border-color);
}

.cart-item:last-child {
  border-bottom: none;
}

.item-image {
  width: 100%;
  height: 100px;
  object-fit: cover;
  border-radius: 4px;
}

.item-info h3 {
  margin-bottom: 10px;
}

.item-price {
  color: var(--error-color);
  font-weight: bold;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 10px;
}

.item-quantity button {
  width: 30px;
  height: 30px;
  border: 1px solid var(--border-color);
  background: var(--white);
  border-radius: 4px;
  cursor: pointer;
}

.item-quantity input {
  width: 60px;
  text-align: center;
  padding: 5px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
}

.item-total {
  font-weight: bold;
  font-size: 18px;
  color: var(--error-color);
}

.btn-remove {
  padding: 8px 16px;
  background: var(--error-color);
  color: var(--white);
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.cart-summary {
  background: var(--white);
  border-radius: 8px;
  padding: 20px;
  height: fit-content;
  position: sticky;
  top: 100px;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid var(--border-color);
}

.summary-total {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-top: 15px;
  border-top: 2px solid var(--border-color);
  font-size: 20px;
  font-weight: bold;
}

.total-amount {
  color: var(--error-color);
  font-size: 24px;
}

.btn-checkout {
  width: 100%;
  padding: 15px;
  font-size: 18px;
}

@media (max-width: 1024px) {
  .cart-content {
    grid-template-columns: 1fr;
  }

  .cart-summary {
    position: static;
  }
}

@media (max-width: 768px) {
  .cart-item {
    grid-template-columns: 80px 1fr;
    gap: 10px;
  }

  .item-quantity,
  .item-total,
  .btn-remove {
    grid-column: 2;
  }
}
</style>
