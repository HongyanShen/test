import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref(JSON.parse(localStorage.getItem('orders') || '[]'))

  function createOrder(orderData) {
    const order = {
      id: Date.now(),
      orderNo: 'ORD' + Date.now(),
      items: orderData.items,
      totalAmount: orderData.totalAmount,
      discountAmount: orderData.discountAmount || 0,
      pointsUsed: orderData.pointsUsed || 0,
      finalAmount: orderData.finalAmount,
      status: 'pending', // pending, paid, shipped, delivered, cancelled
      shippingAddress: orderData.shippingAddress,
      paymentMethod: orderData.paymentMethod,
      createdAt: new Date().toISOString(),
      couponId: orderData.couponId || null
    }
    
    orders.value.unshift(order)
    saveOrders()
    return order
  }

  function updateOrderStatus(orderId, status) {
    const order = orders.value.find(o => o.id === orderId)
    if (order) {
      order.status = status
      saveOrders()
    }
  }

  function getOrderById(orderId) {
    return orders.value.find(o => o.id === parseInt(orderId))
  }

  function saveOrders() {
    localStorage.setItem('orders', JSON.stringify(orders.value))
  }

  return {
    orders,
    createOrder,
    updateOrderStatus,
    getOrderById
  }
})
