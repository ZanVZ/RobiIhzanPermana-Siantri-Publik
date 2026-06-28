<template>

  <div class="stat-card">

    <div class="icon">
      <i :class="icon"></i>
    </div>

    <div>

      <h3>{{ title }}</h3>

      <h2>{{ value }}</h2>

    </div>

  </div>

</template>

<script setup>

defineProps({
  title:String,
  value:[String,Number],
  icon:String
})

</script>

<style scoped>

.stat-card{
  background:white;
  border-radius:20px;
  padding:25px;

  display:flex;
  align-items:center;
  gap:20px;

  box-shadow:
  0 5px 20px rgba(0,0,0,.05);

  transition:.3s;
}

.stat-card:hover{
  transform:translateY(-5px);
}

.icon{
  width:60px;
  height:60px;

  border-radius:15px;

  background:
  linear-gradient(
    135deg,
    #2563eb,
    #0ea5e9
  );

  color:white;

  display:flex;
  justify-content:center;
  align-items:center;
}

.icon i{
  font-size:24px;
}

h3{
  color:#64748b;
  font-size:14px;
}

h2{
  margin-top:5px;
  color:#0f172a;
}

</style>