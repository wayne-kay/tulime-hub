<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '../stores/products'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()

const fallbackImage = '/book1.png.png'

const productId = computed(() => Number(route.params.id))

const product = computed(() =>
  Object.values(productsStore.products).find((item) => item.id === productId.value) || null
)

const productImage = computed(() => {
  if (!product.value?.image) {
    return fallbackImage
  }
  return `/${product.value.image}`
})

const goBackToProducts = () => {
  router.push('/product')
}

function viewProduct(productId) {
  router.push(`/product/${productId}`)
}

//cart

const cartStore = useProductsStore()
const cartItems = computed(() => Object.values(cartStore.cartItems))

</script>

<template>
  <v-container class="page-section py-8">
    <v-row class="mb-4">
      <v-col cols="12">
        <v-btn variant="text" prepend-icon="mdi-arrow-left" @click="goBackToProducts">
          Back to products
        </v-btn>
      </v-col>
    </v-row>

    <v-row v-if="product">
      <v-col cols="12" md="6">
        <v-card rounded="xl" elevation="8" class="overflow-hidden">
          <v-img :src="productImage" height="420" cover />
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card rounded="xl" elevation="8" class="pa-6 h-100">
          <v-chip color="primary" variant="tonal" class="mb-4">
            {{ product.category }}
          </v-chip>

          <h1 class="text-h4 font-weight-bold mb-2">{{ product.name }}</h1>
          <p class="text-h5 font-weight-bold text-green-darken-2 mb-4">Ksh {{ product.price }}</p>

          <v-alert
            :type="product.availability ? 'success' : 'warning'"
            variant="tonal"
            class="mb-6"
          >
            {{ product.availability ? 'Available in stock' : 'Currently out of stock' }}
          </v-alert>

          <p class="text-body-1 text-medium-emphasis">
            This is a detailed view for {{ product.name }}. You can use this page to show richer
            product information such as descriptions, ratings, and delivery options.
          </p>
        </v-card>
      </v-col>
    </v-row>

    <v-row v-else>
      <v-col cols="12">
        <v-alert type="error" variant="tonal">
          Product not found. Please go back and choose a valid item.
        </v-alert>
      </v-col>
    </v-row>
  </v-container>
</template>
