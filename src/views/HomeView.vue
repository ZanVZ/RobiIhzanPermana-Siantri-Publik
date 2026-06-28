<template>
  <section class="hero">

    <div class="hero-content">

      <h1>
        SiAntri Publik
      </h1>

      <p>
        Sistem Antrian Layanan Publik Online
      </p>

      <div class="hero-buttons">

        <RouterLink
          to="/login"
          class="btn btn-primary"
        >
          Mulai Sekarang
        </RouterLink>

      </div>

    </div>

  </section>
</template>

<style scoped>

.hero{
  min-height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background:
  linear-gradient(
    135deg,
    #2563eb,
    #0ea5e9
  );
}

.hero-content{
  text-align:center;
  color:white;
}

.hero-content h1{
  font-size:60px;
}

.hero-content p{
  margin:20px 0;
  font-size:20px;
}

</style>