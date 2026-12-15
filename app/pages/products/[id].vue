<script setup>
const route = useRoute()
const { data: product, status, error } = await useFetch(
  `https://fakestoreapi.com/products/${route.params.id}`
)
</script>

<template>
  <div>
    <NuxtLink to="/products">← กลับไปหน้าสินค้า</NuxtLink>

    <p v-if="status === 'pending'">กำลังโหลด...</p>
    <p v-else-if="error">โหลดข้อมูลไม่สำเร็จ: {{ error.message }}</p>
    <p v-else-if="!product">ไม่พบสินค้านี้</p>

    <div v-else class="detail">
      <img :src="product.image" :alt="product.title" />
      <div>
        <p class="category">{{ product.category }}</p>
        <h1>{{ product.title }}</h1>
        <p class="price">${{ product.price.toFixed(2) }}</p>
        <p>⭐ {{ product.rating.rate }} ({{ product.rating.count }} รีวิว)</p>
        <p>{{ product.description }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detail {
  display: flex;
  gap: 40px;
  margin-top: 20px;
}
.detail img {
  width: 300px;
  height: 300px;
  object-fit: contain;
}
.category {
  color: gray;
  text-transform: uppercase;
  font-size: 13px;
}
.price {
  font-size: 24px;
  color: #00a86b;
  font-weight: bold;
}
</style>