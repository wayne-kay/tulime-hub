<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProductsStore } from '../stores/products'

const router = useRouter()
const productsStore = useProductsStore()

const productsList = computed(() => Object.values(productsStore.products))
const cartCount = computed(() => productsStore.cartItems.length)
const cartQuantity = computed(() =>
  productsStore.cartItems.reduce((total, item) => total + item.quantity, 0)
)
const dialog = ref(false)
const checkoutProduct = ref(null)
const checkoutItems = computed(() => {
  if (checkoutProduct.value) {
    const cartItem = productsStore.cartItems.find((item) => item.id === checkoutProduct.value.id)
    return [
      {
        ...checkoutProduct.value,
        quantity: cartItem ? cartItem.quantity : 1,
      },
    ]
  }
  return productsStore.cartItems
})
const checkoutTotal = computed(() =>
  checkoutItems.value.reduce((total, item) => total + (item.price * item.quantity), 0)
)

const fallbackImage = '/book1.png.png'

const getProductImage = (productImage) => {
  if (!productImage) {
    return fallbackImage
  }
  return `/${productImage}`
}

const openProduct = (productId) => {
  router.push(`/product/${productId}`)
}

const addToCart = (product) => {
  productsStore.addToCart(product)
}

const checkoutProductNow = (product) => {
  addToCart(product)
  checkoutProduct.value = product
  dialog.value = true
}

const checkoutCart = () => {
  checkoutProduct.value = null
  if (!cartCount.value) {
    return
  }
  dialog.value = true
}

const closeCheckoutDialog = () => {
  dialog.value = false
  checkoutProduct.value = null
}

const completeCheckout = () => {
  productsStore.clearCart()
  closeCheckoutDialog()
}
</script>

<template>
  <v-container class="page-section">
    <v-row class="mb-6">
      <v-col cols="12" class="text-center">
        <div class="section-title black-heading">Our Products</div>
      </v-col>
    </v-row>
    <v-row class="mb-4" justify="end">
      <v-col cols="12" md="4" class="d-flex justify-end">
        <v-btn
          color="secondary"
          variant="elevated"
          :disabled="!cartCount"
          @click="checkoutCart"
        >
          Checkout ({{ cartQuantity }})
        </v-btn>
      </v-col>
    </v-row>

    <v-row v-if="productsList.length">
      <v-col
        v-for="product in productsList"
        :key="product.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card class="h-100 d-flex flex-column" rounded="xl" elevation="8">
          <v-img
            :src="getProductImage(product.image)"
            height="220"
            cover
          />
          <v-card-title>{{ product.name }}</v-card-title>
          <v-card-subtitle>{{ product.category }}</v-card-subtitle>
          <v-card-text>
            <div class="d-flex align-center justify-space-between">
              <span class="price-text">Ksh {{ product.price }}</span>
              <v-chip
                :color="product.availability ? 'green' : 'red'"
                size="small"
                variant="flat"
              >
                {{ product.availability ? 'In Stock' : 'Out of Stock' }}
              </v-chip>
            </div>
          </v-card-text>
          <v-card-actions class="pt-0 mt-auto d-flex ga-2">
            <v-btn
              color="secondary"
              variant="outlined"
              :disabled="!product.availability"
              @click="addToCart(product)"
            >
              Add to Cart
            </v-btn>
            <v-btn
              color="primary"
              variant="elevated"
              :disabled="!product.availability"
              @click="openProduct(product.id)"
            >
              View Product
            </v-btn>
            <v-btn
              color="primary"
              variant="tonal"
              :disabled="!product.availability"
              @click="checkoutProductNow(product)"
            >
              Checkout
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <v-row v-else>
      <v-col cols="12" class="text-center">
        <v-alert type="info" variant="tonal">
          No products available yet.
        </v-alert>
      </v-col>
    </v-row>
  </v-container>

  <v-dialog v-model="dialog" max-width="600px">
    <v-card>
      <v-card-title class="text-h5">Checkout</v-card-title>
      <v-card-text>
        <p class="mb-4">
          Review your order before confirming:
        </p>

        <v-table density="comfortable">
          <thead>
            <tr>
              <th>Product</th>
              <th class="text-right">Qty</th>
              <th class="text-right">Price</th>
              <th class="text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in checkoutItems" :key="item.id">
              <td>{{ item.name }}</td>
              <td class="text-right">{{ item.quantity }}</td>
              <td class="text-right">Ksh {{ item.price }}</td>
              <td class="text-right">Ksh {{ item.price * item.quantity }}</td>
            </tr>
          </tbody>
        </v-table>

        <div class="d-flex justify-space-between mt-4 text-subtitle-1 font-weight-bold">
          <span>Total Amount</span>
          <span>Ksh {{ checkoutTotal }}</span>
        </div>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn variant="text" @click="closeCheckoutDialog">Cancel</v-btn>
        <v-btn color="primary" @click="completeCheckout">Confirm</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>

</template>

<style scoped>
.black-heading {
  color: #000;
}

.price-text {
  font-weight: 700;
  color: #2e7d32;
}
</style>
