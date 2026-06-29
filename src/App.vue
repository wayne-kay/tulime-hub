<script setup>
import { RouterView } from 'vue-router';
import NavBar from './components/NavBar.vue';
</script>

<template>
    <v-app class="app-shell">
    <NavBar/>
    <v-main>
    <RouterView />
    </v-main>
  </v-app>
</template>

<style>
.app-shell {
  background:
    radial-gradient(circle at top, rgba(58, 125, 68, 0.14), transparent 32%),
    linear-gradient(180deg, #f4fbf5 0%, #eef6ee 100%);
}

:root, .v-theme--light {
  --v-theme-primary: 58, 125, 68 !important;
  --v-theme-secondary: 168, 198, 134 !important;
}

.page-section {
  padding-block: 32px;
}

.section-title {
  font-size: clamp(1.8rem, 2vw, 2.6rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #000000;
}

.section-subtitle {
  max-width: 720px;
  margin: 0 auto;
  color: rgba(0, 0, 0, 0.65);
}
</style>
