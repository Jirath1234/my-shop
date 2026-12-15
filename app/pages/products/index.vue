<script setup>
const { data: products, status, error } = await useFetch('https://fakestoreapi.com/products')
</script>

<template>
  <div>
    <h1>สินค้าทั้งหมด</h1>

    <p v-if="status === 'pending'">กำลังโหลด...</p>
    <p v-else-if="error">โหลดข้อมูลไม่สำเร็จ: {{ error.message }}</p>

    <div v-else class="grid">
      <NuxtLink
        v-for="product in products"
        :key="product.id"
        :to="`/products/${product.id}`"
        class="card"
      >
        <img :src="product.image" :alt="product.title" />
        <h3>{{ product.title }}</h3>
        <p class="price">${{ product.price.toFixed(2) }}</p>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}
.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  text-decoration: none;
  color: inherit;
  transition: box-shadow 0.2s;
}
.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
.card img {
  width: 100%;
  height: 200px;
  object-fit: contain;
}
.card h3 {
  font-size: 15px;
}
.price {
  color: #00a86b;
  font-weight: bold;
}
</style>