<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductsStore } from '../stores/products'

const router = useRouter()
const productsStore = useProductsStore()

const productsList = computed(() => Object.values(productsStore.products))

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
</script>

<template>
  <v-container class="page-section">
    <v-row class="mb-6">
      <v-col cols="12" class="text-center">
        <div class="section-title black-heading">Our Products</div>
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
          <v-card-actions class="pt-0 mt-auto">
            <v-btn
              color="primary"
              variant="elevated"
              block
              :disabled="!product.availability"
              @click="openProduct(product.id)"
            >
              View Product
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
