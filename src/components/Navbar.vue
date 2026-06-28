<template>

  <nav class="navbar">

    <div class="logo">
      SiAntri Publik
    </div>

    <div class="menu">

      <RouterLink to="/">
        Beranda
      </RouterLink>

      <RouterLink to="/login">
        Login
      </RouterLink>

      <RouterLink to="/register">
        Register
      </RouterLink>

      <button
        class="theme-btn"
        @click="toggleDarkMode"
      >
        <i
          :class="
            darkMode
              ? 'fas fa-sun'
              : 'fas fa-moon'
          "
        ></i>
      </button>

    </div>

  </nav>

</template>

<script setup>
import { useDarkMode }
from '../composables/useDarkMode'

const {
  darkMode,
  toggleDarkMode
} = useDarkMode()
</script>

<style scoped>

.navbar{
  display:flex;
  justify-content:space-between;
  align-items:center;

  padding:20px 80px;

  background:var(--card);
  box-shadow:0 5px 20px rgba(0,0,0,.05);
}

.logo{
  font-size:24px;
  font-weight:700;
  color:#2563eb;
}

.menu{
  display:flex;
  align-items:center;
  gap:30px;
}

.menu a{
  color:var(--text);
  font-weight:500;
}

.theme-btn{
  width:42px;
  height:42px;

  border:none;
  border-radius:50%;

  background:#2563eb;
  color:white;

  display:flex;
  align-items:center;
  justify-content:center;

  cursor:pointer;

  transition:.3s;
}

.theme-btn:hover{
  transform:scale(1.1);
}

</style>