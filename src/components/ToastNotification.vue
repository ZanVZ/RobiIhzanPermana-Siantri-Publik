<template>

  <transition name="toast">

    <div
      v-if="toast.show"
      class="toast"
      :class="toast.type"
    >

      {{ toast.message }}

    </div>

  </transition>

</template>

<script setup>

import { useToastStore }
from '../stores/toastStore'

const toast =
useToastStore()

</script>

<style scoped>

.toast{

  position:fixed;

  top:20px;
  right:20px;

  padding:15px 20px;

  border-radius:12px;

  color:white;

  z-index:9999;

  min-width:250px;

  box-shadow:
  0 10px 30px rgba(0,0,0,.2);

}

.success{
  background:#16a34a;
}

.error{
  background:#dc2626;
}

.toast-enter-active,
.toast-leave-active{
  transition:.3s;
}

.toast-enter-from,
.toast-leave-to{
  opacity:0;
  transform:translateY(-20px);
}

</style>