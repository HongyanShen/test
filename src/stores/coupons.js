import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCouponsStore = defineStore('coupons', () => {
  const coupons = ref([
    {
      id: 1,
      name: '新用户专享',
      code: 'NEWUSER10',
      type: 'discount', // discount, cash
      value: 10, // 10元或10%
      minAmount: 50,
      maxDiscount: 50,
      validFrom: '2024-01-01',
      validTo: '2024-12-31',
      status: 'available' // available, used, expired
    },
    {
      id: 2,
      name: '满100减20',
      code: 'SAVE20',
      type: 'cash',
      value: 20,
      minAmount: 100,
      validFrom: '2024-01-01',
      validTo: '2024-12-31',
      status: 'available'
    },
    {
      id: 3,
      name: '会员专享9折',
      code: 'MEMBER10',
      type: 'discount',
      value: 10,
      minAmount: 200,
      maxDiscount: 100,
      validFrom: '2024-01-01',
      validTo: '2024-12-31',
      status: 'available'
    }
  ])

  const availableCoupons = computed(() => {
    return coupons.value.filter(c => c.status === 'available')
  })

  function getCouponByCode(code) {
    return coupons.value.find(c => c.code === code && c.status === 'available')
  }

  function useCoupon(couponId) {
    const coupon = coupons.value.find(c => c.id === couponId)
    if (coupon) {
      coupon.status = 'used'
    }
  }

  function calculateDiscount(coupon, amount) {
    if (!coupon || amount < coupon.minAmount) return 0
    
    if (coupon.type === 'cash') {
      return coupon.value
    } else if (coupon.type === 'discount') {
      const discount = amount * (coupon.value / 100)
      return coupon.maxDiscount ? Math.min(discount, coupon.maxDiscount) : discount
    }
    return 0
  }

  return {
    coupons,
    availableCoupons,
    getCouponByCode,
    useCoupon,
    calculateDiscount
  }
})
