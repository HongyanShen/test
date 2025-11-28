import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useProductsStore = defineStore('products', () => {
  const products = ref([
    {
      id: 1,
      name: '有机苹果',
      price: 28.00,
      originalPrice: 35.00,
      image: 'https://via.placeholder.com/300x300?text=有机苹果',
      description: '来自山东烟台的有机苹果，无农药残留，口感脆甜',
      category: '水果',
      stock: 100,
      rating: 4.8,
      reviews: 256,
      isOrganic: true,
      isSubscription: false
    },
    {
      id: 2,
      name: '有机大米',
      price: 68.00,
      originalPrice: 88.00,
      image: 'https://via.placeholder.com/300x300?text=有机大米',
      description: '东北有机大米，粒粒饱满，营养丰富',
      category: '主食',
      stock: 50,
      rating: 4.9,
      reviews: 189,
      isOrganic: true,
      isSubscription: true
    },
    {
      id: 3,
      name: '有机蔬菜套餐',
      price: 45.00,
      originalPrice: 60.00,
      image: 'https://via.placeholder.com/300x300?text=有机蔬菜套餐',
      description: '包含5种时令有机蔬菜，新鲜配送',
      category: '蔬菜',
      stock: 80,
      rating: 4.7,
      reviews: 312,
      isOrganic: true,
      isSubscription: true
    },
    {
      id: 4,
      name: '有机蜂蜜',
      price: 128.00,
      originalPrice: 158.00,
      image: 'https://via.placeholder.com/300x300?text=有机蜂蜜',
      description: '纯天然有机蜂蜜，无添加，营养健康',
      category: '调味品',
      stock: 30,
      rating: 4.9,
      reviews: 145,
      isOrganic: true,
      isSubscription: false
    },
    {
      id: 5,
      name: '有机鸡蛋',
      price: 38.00,
      originalPrice: 48.00,
      image: 'https://via.placeholder.com/300x300?text=有机鸡蛋',
      description: '散养有机鸡蛋，营养丰富，口感鲜美',
      category: '蛋类',
      stock: 60,
      rating: 4.8,
      reviews: 278,
      isOrganic: true,
      isSubscription: true
    },
    {
      id: 6,
      name: '有机牛奶',
      price: 32.00,
      originalPrice: 42.00,
      image: 'https://via.placeholder.com/300x300?text=有机牛奶',
      description: '有机牧场直供，新鲜纯正',
      category: '乳制品',
      stock: 90,
      rating: 4.7,
      reviews: 201,
      isOrganic: true,
      isSubscription: true
    }
  ])

  function getProductById(id) {
    return products.value.find(p => p.id === parseInt(id))
  }

  function getProductsByCategory(category) {
    if (!category) return products.value
    return products.value.filter(p => p.category === category)
  }

  function getSubscriptionProducts() {
    return products.value.filter(p => p.isSubscription)
  }

  return {
    products,
    getProductById,
    getProductsByCategory,
    getSubscriptionProducts
  }
})
