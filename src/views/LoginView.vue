<template>
  <div class="auth-container">

    <div class="auth-card">

      <h1>SiAntri Publik</h1>

      <p>
        Masuk ke akun Anda
      </p>

      <form @submit.prevent="handleLogin">

        <div class="form-group">

          <label>Email</label>

          <input
            v-model="email"
            type="email"
            placeholder="Masukkan email"
            required
          />

        </div>

        <div class="form-group">

          <label>Password</label>

          <div class="password-box">

            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Masukkan password"
              required
            />

            <button
              type="button"
              class="eye-btn"
              @click="showPassword = !showPassword"
            >
              <i
                :class="
                  showPassword
                    ? 'fas fa-eye-slash'
                    : 'fas fa-eye'
                "
              ></i>
            </button>

          </div>

        </div>

        <button
          class="btn btn-primary login-btn"
        >
          Login
        </button>

      </form>

      <p class="register-link">

        Belum punya akun?

        <RouterLink to="/register">
          Daftar
        </RouterLink>

      </p>

    </div>

  </div>
</template>

<script setup>

import { ref } from 'vue'
import { useRouter } from 'vue-router'

import { useAuthStore }
from '../stores/authStore'

import { useToastStore }
from '../stores/toastStore'

const router = useRouter()

const auth = useAuthStore()

const toast = useToastStore()

const email = ref('')
const password = ref('')

const showPassword = ref(false)

const handleLogin = async () => {

  try {

    const users = JSON.parse(

      localStorage.getItem('users')

    ) || []

    const user = users.find(

      item =>

        item.email === email.value &&

        item.password === password.value

    )

    if (!user) {

      toast.error(

        'Email atau password salah'

      )

      return

    }

    auth.login(user)

    toast.success(

      'Login berhasil'

    )

    if (user.role === 'admin') {

      router.push(

        '/admin/dashboard'

      )

    }

    else if (

      user.role === 'officer'

    ) {

      router.push(

        '/officer/dashboard'

      )

    }

    else {

      router.push(

        '/dashboard'

      )

    }

  }

  catch (error) {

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

  width:420px;

  background:white;

  padding:40px;

  border-radius:20px;

  box-shadow:
    0 15px 40px
    rgba(0,0,0,.15);

}

.auth-card h1{
  text-align:center;
}

.auth-card p{
  text-align:center;
  margin:10px 0 25px;
}

.form-group{
  margin-bottom:20px;
}

.form-group label{

  display:block;

  margin-bottom:8px;

  font-weight:500;

}

.form-group input{

  width:100%;

  padding:14px;

  border:1px solid #ddd;

  border-radius:12px;

}

.password-box{
  position:relative;
}

.eye-btn{

  position:absolute;

  right:10px;

  top:50%;

  transform:
    translateY(-50%);

  border:none;

  background:none;

  cursor:pointer;

}

.login-btn{
  width:100%;
}

.register-link{
  margin-top:20px;
}

.register-link a{
  color:#2563eb;
  font-weight:600;
}

</style>