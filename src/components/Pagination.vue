<template>

  <div
    v-if="totalPages > 1"
    class="pagination"
  >

    <button
      class="page-btn"
      :disabled="currentPage === 1"
      @click="$emit('change', currentPage - 1)"
    >
      Previous
    </button>

    <button
      v-for="page in totalPages"
      :key="page"
      class="page-btn"
      :class="{
        active: page === currentPage
      }"
      @click="$emit('change', page)"
    >
      {{ page }}
    </button>

    <button
      class="page-btn"
      :disabled="
        currentPage === totalPages
      "
      @click="$emit('change', currentPage + 1)"
    >
      Next
    </button>

  </div>

</template>

<script setup>

defineProps({

  currentPage: Number,

  totalPages: Number

})

defineEmits([
  'change'
])

</script>

<style scoped>

.pagination{
  display:flex;
  justify-content:center;
  align-items:center;
  gap:10px;
  margin-top:20px;
}

.page-btn{

  min-width:40px;

  padding:10px 15px;

  border:none;

  border-radius:10px;

  cursor:pointer;

  background:#e2e8f0;

  transition:.3s;

}

.page-btn:hover{
  transform:translateY(-2px);
}

.page-btn.active{

  background:#2563eb;

  color:white;

}

.page-btn:disabled{

  opacity:.5;

  cursor:not-allowed;

}

</style>