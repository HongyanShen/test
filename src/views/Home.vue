<template>
  <div class="home">
    <section class="hero">
      <div class="container">
        <h1>新鲜有机，健康生活</h1>
        <p>精选优质有机食品，从农场到餐桌</p>
        <router-link to="/products" class="btn btn-primary">立即选购</router-link>
      </div>
    </section>

    <section class="features">
      <div class="container">
        <div class="grid grid-4">
          <div class="feature-card">
            <div class="feature-icon">🌱</div>
            <h3>有机认证</h3>
            <p>所有产品均通过有机认证</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🚚</div>
            <h3>快速配送</h3>
            <p>新鲜直达，24小时内发货</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">💎</div>
            <h3>会员特权</h3>
            <p>积分兑换，专享优惠</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📦</div>
            <h3>订阅服务</h3>
            <p>定期配送，省心省力</p>
          </div>
        </div>
      </div>
    </section>

    <section class="featured-products">
      <div class="container">
        <h2 class="section-title">精选商品</h2>
        <div class="grid grid-4">
          <div 
            v-for="product in featuredProducts" 
            :key="product.id"
            class="product-card"
            @click="$router.push(`/product/${product.id}`)"
          >
            <div class="product-image">
              <img :src="product.image" :alt="product.name" />
              <span class="organic-badge" v-if="product.isOrganic">有机</span>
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
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useProductsStore } from '../stores/products'

const productsStore = useProductsStore()
const featuredProducts = computed(() => productsStore.products.slice(0, 4))
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: var(--white);
  padding: 100px 0;
  text-align: center;
}

.hero h1 {
  font-size: 48px;
  margin-bottom: 20px;
}

.hero p {
  font-size: 20px;
  margin-bottom: 30px;
  opacity: 0.9;
}

.features {
  padding: 60px 0;
  background: var(--white);
}

.feature-card {
  text-align: center;
  padding: 30px 20px;
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.feature-card h3 {
  margin-bottom: 10px;
  color: var(--primary-color);
}

.featured-products {
  padding: 60px 0;
}

.section-title {
  text-align: center;
  font-size: 32px;
  margin-bottom: 40px;
  color: var(--primary-color);
}

.product-card {
  background: var(--white);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.product-image {
  position: relative;
  width: 100%;
  padding-top: 100%;
  overflow: hidden;
}

.product-image img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.organic-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: var(--success-color);
  color: var(--white);
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.product-info {
  padding: 15px;
}

.product-info h3 {
  margin-bottom: 10px;
  color: var(--text-color);
}

.product-price {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.current-price {
  font-size: 20px;
  font-weight: bold;
  color: var(--error-color);
}

.original-price {
  font-size: 14px;
  color: var(--text-light);
  text-decoration: line-through;
}

.product-rating {
  display: flex;
  gap: 10px;
  font-size: 14px;
  color: var(--text-light);
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 32px;
  }

  .hero p {
    font-size: 16px;
  }
}
</style>
