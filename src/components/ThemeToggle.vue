<template>

  <button
    class="theme-btn"
    @click="theme.toggleTheme()"
  >

    <i
      :class="
        theme.dark
        ? 'fas fa-sun'
        : 'fas fa-moon'
      "
    ></i>

  </button>

</template>

<script setup>

import { useThemeStore }
from '../stores/themeStore'

const theme =
useThemeStore()

</script>

<style scoped>

.theme-btn{

  width:45px;
  height:45px;

  border:none;

  border-radius:50%;

  background:#2563eb;

  color:white;

  cursor:pointer;

  transition:.3s;

}

.theme-btn:hover{

  transform:scale(1.1);

}

</style>