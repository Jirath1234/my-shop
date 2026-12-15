<script setup>
const { data: products, status, error } = await useFetch('https://fakestoreapi.com/products')
const { addToCart } = useCart()
const search = ref('')

const filteredProducts = computed(() => {
  const keyword = search.value.toLowerCase()
  return (products.value || []).filter((product) =>
    product.title.toLowerCase().includes(keyword)
  )
})
</script>

<template>
  <div>
    <h1>สินค้าทั้งหมด</h1>

    <input
      v-model="search"
      type="text"
      placeholder="ค้นหาสินค้า..."
      class="search"
    />

    <p v-if="status === 'pending'">กำลังโหลด...</p>
    <p v-else-if="error">โหลดข้อมูลไม่สำเร็จ: {{ error.message }}</p>
    <p v-else-if="filteredProducts.length === 0">
      ไม่พบสินค้าที่ตรงกับ "{{ search }}"
    </p>

    <div v-else class="grid">
      <NuxtLink
        v-for="product in filteredProducts"
        :key="product.id"
        :to="`/products/${product.id}`"
        class="card"
      >
        <img :src="product.image" :alt="product.title" />
        <h3>{{ product.title }}</h3>
        <p class="price">${{ product.price.toFixed(2) }}</p>
        <button class="btn" align="" @click.prevent="addToCart(product)">ใส่ตะกร้า</button>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.search {
  width: 100%;
  max-width: 400px;
  padding: 10px 14px;
  margin-bottom: 24px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 8px;
}
.search:focus {
  outline: none;
  border-color: #00dc82;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}
.card {
  display: flex;
  flex-direction: column;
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
  margin-top: auto;
  color: #00a86b;
  font-weight: bold;
}
.btn {
  width: 100%;
  padding: 8px;
  background: #00dc82;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}
.btn:hover {
  background: #00b86b;
}
</style>