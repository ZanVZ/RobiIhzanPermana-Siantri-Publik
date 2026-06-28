<template>

  <div class="card">

    <div class="icon">

      <i :class="icon"></i>

    </div>

    <div>

      <p>{{ title }}</p>

      <h2>{{ value }}</h2>

    </div>

  </div>

</template>

<script setup>

defineProps({

  title: String,

  value: [String, Number],

  icon: String

})

</script>

<style scoped>

.card{

  display:flex;

  align-items:center;

  gap:18px;

  background:white;

  border-radius:18px;

  padding:24px;

  box-shadow:0 8px 25px rgba(0,0,0,.08);

  transition:.3s;

}

.card:hover{

  transform:translateY(-6px);

}

.icon{

  width:70px;

  height:70px;

  border-radius:18px;

  display:flex;

  justify-content:center;

  align-items:center;

  background:linear-gradient(135deg,#2563eb,#06b6d4);

  color:white;

  font-size:28px;

}

p{

  color:#64748b;

  margin-bottom:6px;

}

h2{

  font-size:30px;

  color:#1e293b;

}

</style>