<template>
  <div
    v-if="show"
    class="overlay"
  >
    <div class="modal">

      <h2>
        {{ officer.id ? 'Edit Petugas' : 'Tambah Petugas' }}
      </h2>

      <form @submit.prevent="save">

        <div class="form-group">
          <label>Nama</label>

          <input
            v-model="form.name"
            required
          />
        </div>

        <div class="form-group">
          <label>Email</label>

          <input
            type="email"
            v-model="form.email"
            required
          />
        </div>

        <div class="form-group">
          <label>Password</label>

          <input
            type="password"
            v-model="form.password"
            required
          />
        </div>

        <div class="form-group">
          <label>Layanan</label>

          <select
            v-model="form.service"
            required
          >
            <option>
              Administrasi Desa
            </option>

            <option>
              Puskesmas
            </option>

            <option>
              Samsat
            </option>

            <option>
              BPJS
            </option>

            <option>
              Pelayanan Umum
            </option>

          </select>

        </div>

        <div class="buttons">

          <button
            type="button"
            class="cancel"
            @click="$emit('close')"
          >
            Batal
          </button>

          <button
            class="save"
          >
            Simpan
          </button>

        </div>

      </form>

    </div>
  </div>
</template>

<script setup>

import {
  reactive,
  watch
} from 'vue'

const props = defineProps({

  show:Boolean,

  officer:{
    type:Object,
    default:()=>({})
  }

})

const emit = defineEmits([
  'save',
  'close'
])

const form = reactive({

  id:'',
  name:'',
  email:'',
  password:'',
  service:''

})

watch(

  ()=>props.officer,

  value=>{

    Object.assign(

      form,

      {
        id:value.id || '',
        name:value.name || '',
        email:value.email || '',
        password:value.password || '',
        service:value.service || ''
      }

    )

  },

  {

    immediate:true

  }

)

const save=()=>{

  emit(

    'save',

    {

      ...form

    }

  )

}

</script>

<style scoped>

.overlay{

  position:fixed;

  inset:0;

  background:rgba(0,0,0,.45);

  display:flex;

  justify-content:center;

  align-items:center;

  z-index:999;

}

.modal{

  width:450px;

  background:white;

  border-radius:20px;

  padding:30px;

  animation:show .25s;

}

@keyframes show{

  from{

    transform:scale(.8);

    opacity:0;

  }

  to{

    transform:scale(1);

    opacity:1;

  }

}

h2{

  margin-bottom:20px;

  color:#1e293b;

}

.form-group{

  margin-bottom:18px;

}

label{

  display:block;

  margin-bottom:8px;

  font-weight:600;

}

input,
select{

  width:100%;

  padding:12px;

  border:1px solid #cbd5e1;

  border-radius:10px;

  outline:none;

}

.buttons{

  display:flex;

  justify-content:flex-end;

  gap:12px;

  margin-top:25px;

}

button{

  border:none;

  padding:12px 22px;

  border-radius:10px;

  cursor:pointer;

  font-weight:600;

}

.cancel{

  background:#e2e8f0;

}

.save{

  background:#2563eb;

  color:white;

}

.save:hover{

  background:#1d4ed8;

}

</style>