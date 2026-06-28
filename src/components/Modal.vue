<template>

  <div
    v-if="show"
    class="overlay"
  >

    <div class="modal">

      <slot />

    </div>

  </div>

</template>

<script setup>

defineProps({
  show:Boolean
})

</script>

<style scoped>

.overlay{
  position:fixed;
  inset:0;

  background:
  rgba(0,0,0,.5);

  display:flex;
  justify-content:center;
  align-items:center;

  z-index:999;
}

.modal{
  background:white;
  width:500px;
  max-width:90%;

  padding:30px;

  border-radius:20px;

  animation:popup .3s;
}

@keyframes popup{

  from{
    transform:scale(.8);
    opacity:0;
  }

  to{
    transform:scale(1);
    opacity:1;
  }

}

</style>