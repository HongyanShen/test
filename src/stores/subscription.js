import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSubscriptionStore = defineStore('subscription', () => {
  const subscriptions = ref(JSON.parse(localStorage.getItem('subscriptions') || '[]'))

  const subscriptionPlans = ref([
    {
      id: 1,
      productId: 2,
      productName: '有机大米',
      frequency: 'weekly', // weekly, biweekly, monthly
      frequencyText: '每周',
      price: 68.00,
      discount: 10, // 10%折扣
      duration: 12, // 12周
      description: '每周配送一次，连续12周，享受10%折扣'
    },
    {
      id: 2,
      productId: 3,
      productName: '有机蔬菜套餐',
      frequency: 'weekly',
      frequencyText: '每周',
      price: 45.00,
      discount: 15,
      duration: 8,
      description: '每周配送一次，连续8周，享受15%折扣'
    },
    {
      id: 3,
      productId: 5,
      productName: '有机鸡蛋',
      frequency: 'biweekly',
      frequencyText: '每两周',
      price: 38.00,
      discount: 8,
      duration: 12,
      description: '每两周配送一次，连续12周，享受8%折扣'
    }
  ])

  function createSubscription(subscriptionData) {
    const subscription = {
      id: Date.now(),
      planId: subscriptionData.planId,
      productId: subscriptionData.productId,
      productName: subscriptionData.productName,
      frequency: subscriptionData.frequency,
      frequencyText: subscriptionData.frequencyText,
      price: subscriptionData.price,
      discount: subscriptionData.discount,
      startDate: new Date().toISOString(),
      nextDeliveryDate: calculateNextDelivery(new Date(), subscriptionData.frequency),
      remainingDeliveries: subscriptionData.duration,
      status: 'active', // active, paused, cancelled, completed
      totalDeliveries: subscriptionData.duration
    }
    
    subscriptions.value.push(subscription)
    saveSubscriptions()
    return subscription
  }

  function calculateNextDelivery(startDate, frequency) {
    const date = new Date(startDate)
    if (frequency === 'weekly') {
      date.setDate(date.getDate() + 7)
    } else if (frequency === 'biweekly') {
      date.setDate(date.getDate() + 14)
    } else if (frequency === 'monthly') {
      date.setMonth(date.getMonth() + 1)
    }
    return date.toISOString()
  }

  function pauseSubscription(subscriptionId) {
    const subscription = subscriptions.value.find(s => s.id === subscriptionId)
    if (subscription) {
      subscription.status = 'paused'
      saveSubscriptions()
    }
  }

  function resumeSubscription(subscriptionId) {
    const subscription = subscriptions.value.find(s => s.id === subscriptionId)
    if (subscription) {
      subscription.status = 'active'
      // 重新计算下次配送日期
      subscription.nextDeliveryDate = calculateNextDelivery(new Date(), subscription.frequency)
      saveSubscriptions()
    }
  }

  function cancelSubscription(subscriptionId) {
    const subscription = subscriptions.value.find(s => s.id === subscriptionId)
    if (subscription) {
      subscription.status = 'cancelled'
      saveSubscriptions()
    }
  }

  function saveSubscriptions() {
    localStorage.setItem('subscriptions', JSON.stringify(subscriptions.value))
  }

  return {
    subscriptions,
    subscriptionPlans,
    createSubscription,
    pauseSubscription,
    resumeSubscription,
    cancelSubscription
  }
})
