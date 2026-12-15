<script setup>
const { cart, addToCart, removeFromCart, decreaseQuantity, totalItems, totalPrice } = useCart()
</script>

<template>
  <div>
    <h1>ตะกร้าสินค้า</h1>

    <div v-if="cart.length === 0">
      <p>ยังไม่มีสินค้าในตะกร้า</p>
      <NuxtLink to="/products">ไปเลือกซื้อสินค้า →</NuxtLink>
    </div>

    <div v-else>
      <div v-for="item in cart" :key="item.id" class="cart-item">
        <img :src="item.image" :alt="item.title" />
        <div class="info">
          <h3>{{ item.title }}</h3>
                    <p>${{ item.price.toFixed(2) }}</p>
          <div class="qty">
            <button @click="decreaseQuantity(item.id)">−</button>
            <span>{{ item.quantity }}</span>
            <button @click="addToCart(item)">+</button>
          </div>
        </div>
        <p class="subtotal">${{ (item.price * item.quantity).toFixed(2) }}</p>
        <button class="remove" @click="removeFromCart(item.id)">ลบ</button>
      </div>

      <div class="total">
        <p>จำนวนทั้งหมด: {{ totalItems }} ชิ้น</p>
        <p class="total-price">ราคารวม: ${{ totalPrice.toFixed(2) }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 16px 0;
  border-bottom: 1px solid #eee;
}
.cart-item img {
  width: 80px;
  height: 80px;
  object-fit: contain;
}
.info {
  flex: 1;
}
.info h3 {
  font-size: 15px;
  margin: 0 0 8px;
}
.subtotal {
  font-weight: bold;
  width: 100px;
  text-align: right;
}
.remove {
  padding: 6px 12px;
  background: #ff4d4f;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.total {
  margin-top: 24px;
  text-align: right;
}
.total-price {
  font-size: 24px;
  font-weight: bold;
  color: #00a86b;
}
.qty {
  display: flex;
  align-items: center;
  gap: 12px;
}
.qty button {
  width: 30px;
  height: 30px;
  border: 1px solid #ccc;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
}
</style>