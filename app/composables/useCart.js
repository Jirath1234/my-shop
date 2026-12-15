export const useCart = () => {
  // ตะกร้ากลาง ชื่อ 'cart' เริ่มต้นเป็น Array ว่าง
  const cart = useState('cart', () => [])

  // ใส่สินค้าลงตะกร้า
  const addToCart = (product) => {
    const item = cart.value.find((i) => i.id === product.id)
    if (item) {
      item.quantity++
    } else {
      cart.value.push({ ...product, quantity: 1 })
    }
  }

  // ลบสินค้าออกจากตะกร้า
  const removeFromCart = (id) => {
    cart.value = cart.value.filter((i) => i.id !== id)
  }

  // จำนวนสินค้าทั้งหมด
  const totalItems = computed(() =>
    cart.value.reduce((sum, i) => sum + i.quantity, 0)
  )

  // ราคารวม
  const totalPrice = computed(() =>
    cart.value.reduce((sum, i) => sum + i.price * i.quantity, 0)
  )

  return { cart, addToCart, removeFromCart, totalItems, totalPrice }
}