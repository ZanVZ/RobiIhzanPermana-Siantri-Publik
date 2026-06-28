<template>

  <div class="auth-container">

    <div class="auth-card">

      <h1>Daftar Akun</h1>

      <p>
        Buat akun SiAntri Publik
      </p>

      <form @submit.prevent="register">

        <input
          v-model="name"
          placeholder="Nama Lengkap"
          required
        >

        <input
          v-model="email"
          type="email"
          placeholder="Email"
          required
        >

        <input
          v-model="phone"
          placeholder="Nomor HP"
          required
        >

        <input
          v-model="password"
          type="password"
          placeholder="Password"
          required
        >

        <input
          v-model="confirmPassword"
          type="password"
          placeholder="Konfirmasi Password"
          required
        >

        <button
          class="btn btn-primary register-btn"
        >
          Daftar
        </button>

      </form>

      <p class="login-link">
        Sudah punya akun?

        <RouterLink to="/login">
          Login
        </RouterLink>
      </p>

    </div>

  </div>

</template>

<script setup>

import { ref } from 'vue'
import { useRouter } from 'vue-router'

import { useToastStore }
from '../stores/toastStore'

const toast = useToastStore()

const router = useRouter()

const name = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const confirmPassword = ref('')

const register = async () => {

  try {

    if (

      password.value !==

      confirmPassword.value

    ) {

      toast.error(

        'Konfirmasi password tidak sesuai'

      )

      return

    }

    const users = JSON.parse(

      localStorage.getItem('users')

    ) || []

    const existingUser = users.find(

      user =>

        user.email === email.value

    )

    if (existingUser) {

      toast.error(

        'Email sudah terdaftar'

      )

      return

    }

    users.push({

      id: Date.now().toString(),

      name: name.value,

      email: email.value,

      phone: phone.value,

      password: password.value,

      role: 'user'

    })

    localStorage.setItem(

      'users',

      JSON.stringify(users)

    )

    toast.success(

      'Registrasi berhasil'

    )

    setTimeout(() => {

      router.push('/login')

    },1000)

  }

  catch(error){

    console.error(error)

    toast.error(

      'Terjadi kesalahan'

    )

  }

}
</script>

<style scoped>

.auth-container{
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

.auth-card{

  width:450px;

  background:white;

  padding:40px;

  border-radius:20px;

  box-shadow:
  0 15px 40px rgba(0,0,0,.15);

}

.auth-card h1{

  text-align:center;

  margin-bottom:10px;

}

.auth-card p{

  text-align:center;

  color:#64748b;

  margin-bottom:20px;

}

form{

  display:flex;

  flex-direction:column;

  gap:15px;

}

input{

  padding:14px;

  border:1px solid #dbe2ea;

  border-radius:12px;

  outline:none;

  transition:.3s;

}

input:focus{

  border-color:#2563eb;

  box-shadow:
  0 0 0 3px rgba(37,99,235,.15);

}

.register-btn{

  margin-top:10px;

  width:100%;

}

.login-link{

  margin-top:20px;

}

.login-link a{

  color:#2563eb;

  font-weight:600;

}

</style>