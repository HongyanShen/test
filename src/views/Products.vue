<template>
  <div class="products-page">
    <div class="container">
      <h1 class="page-title">商品中心</h1>
      
      <div class="filters">
        <button 
          v-for="category in categories" 
          :key="category"
          @click="selectedCategory = category"
          :class="['filter-btn', { active: selectedCategory === category }]"
        >
          {{ category || '全部' }}
        </button>
      </div>

      <div class="grid grid-4">
        <div 
          v-for="product in filteredProducts" 
          :key="product.id"
          class="product-card"
          @click="$router.push(`/product/${product.id}`)"
        >
          <div class="product-image">
            <img :src="product.image" :alt="product.name" />
            <span class="organic-badge" v-if="product.isOrganic">有机</span>
            <span class="subscription-badge" v-if="product.isSubscription">可订阅</span>
          </div>
          <div class="product-info">
            <h3>{{ product.name }}</h3>
            <div class="product-price">
              <span class="current-price">¥{{ product.price }}</span>
              <span class="original-price" v-if="product.originalPrice">¥{{ product.originalPrice }}</span>
            </div>
            <div class="product-rating">
              <span>⭐ {{ product.rating }}</span>
              <span>({{ product.reviews }}评价)</span>
            </div>
            <p class="product-desc">{{ product.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useProductsStore } from '../stores/products'

const productsStore = useProductsStore()
const selectedCategory = ref('')

const categories = computed(() => {
  const cats = ['', ...new Set(productsStore.products.map(p => p.category))]
  return cats
})

const filteredProducts = computed(() => {
  return productsStore.getProductsByCategory(selectedCategory.value)
})
</script>

<style scoped>
.products-page {
  padding: 40px 0;
}

.page-title {
  font-size: 32px;
  margin-bottom: 30px;
  color: var(--primary-color);
}

.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 10px 20px;
  border: 1px solid var(--border-color);
  background: var(--white);
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.filter-btn:hover,
.filter-btn.active {
  background: var(--primary-color);
  color: var(--white);
  border-color: var(--primary-color);
}

.subscription-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--accent-color);
  color: var(--white);
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.product-desc {
  font-size: 14px;
  color: var(--text-light);
  margin-top: 10px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
