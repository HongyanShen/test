<template>
  <div class="product-detail" v-if="product">
    <div class="container">
      <div class="product-detail-content">
        <div class="product-images">
          <img :src="product.image" :alt="product.name" />
        </div>
        
        <div class="product-info">
          <div class="badges">
            <span class="organic-badge" v-if="product.isOrganic">有机认证</span>
            <span class="subscription-badge" v-if="product.isSubscription">支持订阅</span>
          </div>
          
          <h1>{{ product.name }}</h1>
          
          <div class="product-rating">
            <span>⭐ {{ product.rating }}</span>
            <span>({{ product.reviews }}条评价)</span>
          </div>
          
          <div class="product-price">
            <span class="current-price">¥{{ product.price }}</span>
            <span class="original-price" v-if="product.originalPrice">¥{{ product.originalPrice }}</span>
          </div>
          
          <div class="product-description">
            <h3>商品描述</h3>
            <p>{{ product.description }}</p>
          </div>
          
          <div class="product-specs">
            <div class="spec-item">
              <span class="spec-label">库存：</span>
              <span class="spec-value">{{ product.stock }}件</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">分类：</span>
              <span class="spec-value">{{ product.category }}</span>
            </div>
          </div>
          
          <div class="quantity-selector">
            <label>数量：</label>
            <button @click="decreaseQuantity">-</button>
            <input type="number" v-model.number="quantity" min="1" :max="product.stock" />
            <button @click="increaseQuantity">+</button>
          </div>
          
          <div class="product-actions">
            <button class="btn btn-primary" @click="addToCart">加入购物车</button>
            <router-link 
              to="/subscription" 
              class="btn btn-secondary" 
              v-if="product.isSubscription"
            >
              订阅服务
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="loading">
    <p>商品不存在</p>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '../stores/products'
import { useCartStore } from '../stores/cart'

const route = useRoute()
const productsStore = useProductsStore()
const cartStore = useCartStore()

const quantity = ref(1)

const product = computed(() => {
  return productsStore.getProductById(route.params.id)
})

function increaseQuantity() {
  if (quantity.value < product.value.stock) {
    quantity.value++
  }
}

function decreaseQuantity() {
  if (quantity.value > 1) {
    quantity.value--
  }
}

function addToCart() {
  cartStore.addToCart({
    ...product.value,
    quantity: quantity.value
  })
  alert('已添加到购物车！')
}
</script>

<style scoped>
.product-detail {
  padding: 40px 0;
}

.product-detail-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.product-images img {
  width: 100%;
  border-radius: 8px;
}

.badges {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.organic-badge,
.subscription-badge {
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 14px;
  color: var(--white);
}

.organic-badge {
  background: var(--success-color);
}

.subscription-badge {
  background: var(--accent-color);
}

.product-info h1 {
  font-size: 32px;
  margin-bottom: 15px;
  color: var(--text-color);
}

.product-rating {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  color: var(--text-light);
}

.product-price {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 30px;
}

.current-price {
  font-size: 36px;
  font-weight: bold;
  color: var(--error-color);
}

.original-price {
  font-size: 20px;
  color: var(--text-light);
  text-decoration: line-through;
}

.product-description {
  margin-bottom: 30px;
}

.product-description h3 {
  margin-bottom: 10px;
  color: var(--text-color);
}

.product-specs {
  margin-bottom: 30px;
  padding: 20px;
  background: var(--bg-color);
  border-radius: 8px;
}

.spec-item {
  display: flex;
  margin-bottom: 10px;
}

.spec-label {
  font-weight: bold;
  width: 80px;
}

.quantity-selector {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 30px;
}

.quantity-selector button {
  width: 40px;
  height: 40px;
  border: 1px solid var(--border-color);
  background: var(--white);
  border-radius: 4px;
  cursor: pointer;
  font-size: 18px;
}

.quantity-selector input {
  width: 80px;
  text-align: center;
  padding: 10px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
}

.product-actions {
  display: flex;
  gap: 15px;
}

.product-actions .btn {
  flex: 1;
  padding: 15px;
  font-size: 18px;
}

@media (max-width: 768px) {
  .product-detail-content {
    grid-template-columns: 1fr;
  }

  .product-info h1 {
    font-size: 24px;
  }

  .current-price {
    font-size: 28px;
  }

  .product-actions {
    flex-direction: column;
  }
}
</style>
