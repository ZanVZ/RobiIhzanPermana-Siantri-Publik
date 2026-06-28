<template>

  <div class="loading">

    <div class="spinner"></div>

    <p>Memuat data...</p>

  </div>

</template>

<style scoped>

.loading{
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  padding:50px;
}

.spinner{

  width:50px;
  height:50px;

  border:5px solid #e2e8f0;
  border-top:5px solid #2563eb;

  border-radius:50%;

  animation:spin .8s linear infinite;

}

.loading p{

  margin-top:15px;

  color:#64748b;

  font-weight:500;

}

@keyframes spin{

  from{
    transform:rotate(0deg);
  }

  to{
    transform:rotate(360deg);
  }

}

</style>