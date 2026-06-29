<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <nav class="navbar">
    <div class="navbar-container">
      <div class="navbar-brand">
        <img src="/tulimeLogo.png.png" alt="Tulime Logo" class="navbar-logo" />
        <h1>Tulime</h1>
      </div>
      <div class="nav-buttons">
        <button class="nav-btn" @click="router.push('/')">Home</button>
        <button class="nav-btn" @click="router.push('/product')">Products</button>
        <button class="nav-btn" @click="router.push('/seller')">Sell</button>
        <button class="nav-btn" @click="router.push('/profile')">Profile</button>
        <button class="nav-btn" @click="router.push('/admin')">Admin</button>
        <button class="nav-btn nav-btn-outline" @click="router.push('/login')">Login</button>
        <button class="nav-btn nav-btn-solid" @click="router.push('/signup')">Sign Up</button>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #3a7d44;
  padding: 0.75rem 2rem;
}
.navbar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.navbar-logo {
  height: 40px;
  width: auto;
  object-fit: contain;
}
.navbar-brand h1 {
  margin: 0;
  font-size: 1.5rem;
  color: white;
}
.nav-buttons {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.nav-btn {
  background: transparent;
  border: none;
  color: white;
  font-size: 0.95rem;
  padding: 0.4rem 0.9rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}
.nav-btn:hover {
  background: rgba(255, 255, 255, 0.15);
}
.nav-btn-outline {
  border: 1px solid white;
}
.nav-btn-outline:hover {
  background: rgba(255, 255, 255, 0.2);
}
.nav-btn-solid {
  background: white;
  color: #3a7d44;
  font-weight: 600;
}
.nav-btn-solid:hover {
  background: #f0f0f0;
}
</style>
