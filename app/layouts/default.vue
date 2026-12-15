<script setup>
const { totalItems } = useCart()
</script>

<template>
  <div>
    <nav class="navbar">
      <NuxtLink to="/" class="logo">My Shop</NuxtLink>
      <div class="menu">
        <NuxtLink to="/">หน้าแรก</NuxtLink>
        <NuxtLink to="/about">เกี่ยวกับเรา</NuxtLink>
        <NuxtLink to="/contact">ติดต่อเรา</NuxtLink>
        <NuxtLink to="/cart">🛒 ตะกร้า ({{ totalItems }})</NuxtLink>
        <NuxtLink to="/products">สินค้า</NuxtLink>
      </div>
    </nav>

    <main class="content">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 32px;
  background: #00dc82;
}
.logo {
  font-size: 20px;
  font-weight: bold;
  color: white;
  text-decoration: none;
}
.menu {
  display: flex;
  gap: 20px;
}
.menu a {
  color: white;
  text-decoration: none;
}
.menu a.router-link-exact-active {
  font-weight: bold;
  text-decoration: underline;
}
.content {
  padding: 32px;
}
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
</style>
<style>
body {
  margin: 0;
  font-family: sans-serif;
}
</style>
