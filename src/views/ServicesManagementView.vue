<template>

  <AdminLayout>

    <div class="header">

      <h1>Kelola Layanan</h1>

      <div class="actions">

        <input
          v-model="search"
          class="search"
          placeholder="Cari layanan..."
        />

        <button
          class="btn btn-primary"
          @click="openAddModal"
        >
          Tambah Layanan
        </button>

        <button
          class="btn btn-success"
          @click="exportCsv(services.services,'data-layanan')"
        >
          Export CSV
        </button>

      </div>

    </div>

    <br>

    <div class="card">

      <EmptyState
        v-if="filteredServices.length===0"
      />

      <table
        v-else
      >

        <thead>

          <tr>

            <th>Nama Layanan</th>

            <th>Estimasi</th>

            <th width="220">
              Aksi
            </th>

          </tr>

        </thead>

        <tbody>

          <tr
            v-for="service in filteredServices"
            :key="service.id"
          >

            <td>

              {{ service.name }}

            </td>

            <td>

              {{ service.estimatedTime }} menit

            </td>

            <td>

              <button
                class="btn btn-success"
                @click="edit(service)"
              >
                Edit
              </button>

              <button
                class="btn btn-danger"
                @click="remove(service.id)"
              >
                Hapus
              </button>

            </td>

          </tr>

        </tbody>

      </table>

    </div>

    <Modal :show="showModal">

      <h2>

        {{
          isEdit
          ? 'Edit Layanan'
          : 'Tambah Layanan'
        }}

      </h2>

      <br>

      <input
        v-model="name"
        placeholder="Nama Layanan"
      >

      <br><br>

      <input
        v-model="estimatedTime"
        type="number"
        placeholder="Estimasi Menit"
      >

      <br><br>

      <button
        class="btn btn-primary"
        @click="save"
      >
        Simpan
      </button>

      <button
        class="btn btn-danger"
        @click="showModal=false"
        style="margin-left:10px"
      >
        Batal
      </button>

    </Modal>

  </AdminLayout>

</template>

<script setup>

import {
  ref,
  computed,
  onMounted
} from 'vue'

import AdminLayout from '../layouts/AdminLayout.vue'
import Modal from '../components/Modal.vue'
import EmptyState from '../components/EmptyState.vue'

import { useServiceStore } from '../stores/serviceStore'
import { useToastStore } from '../stores/toastStore'

import { useExportCsv } from '../composables/useExportCsv'

const services = useServiceStore()
const toast = useToastStore()

const { exportCsv } = useExportCsv()

const showModal = ref(false)
const isEdit = ref(false)
const selectedId = ref(null)

const search = ref('')

const name = ref('')
const estimatedTime = ref('')

onMounted(async()=>{

  await services.fetchServices()

})

const filteredServices = computed(()=>{

  return services.services.filter(service=>

    service.name
      .toLowerCase()
      .includes(search.value.toLowerCase())

  )

})

const openAddModal=()=>{

  isEdit.value=false

  selectedId.value=null

  name.value=''

  estimatedTime.value=''

  showModal.value=true

}

const edit=(service)=>{

  isEdit.value=true

  selectedId.value=service.id

  name.value=service.name

  estimatedTime.value=service.estimatedTime

  showModal.value=true

}

const save=async()=>{

  if(

    !name.value ||

    !estimatedTime.value

  ){

    toast.error(
      'Lengkapi seluruh data'
    )

    return

  }

  try{

    if(isEdit.value){

      await services.updateService(

        selectedId.value,

        {

          name:name.value,

          estimatedTime:Number(
            estimatedTime.value
          )

        }

      )

      toast.success(
        'Layanan berhasil diperbarui'
      )

    }

    else{

      await services.addService({

        name:name.value,

        estimatedTime:Number(
          estimatedTime.value
        )

      })

      toast.success(
        'Layanan berhasil ditambahkan'
      )

    }

    await services.fetchServices()

    showModal.value=false

  }

  catch(error){

    console.error(error)

    toast.error(
      'Terjadi kesalahan'
    )

  }

}

const remove=async(id)=>{

  if(

    !confirm(
      'Yakin ingin menghapus layanan?'
    )

  ) return

  try{

    await services.deleteService(id)

    await services.fetchServices()

    toast.success(
      'Layanan berhasil dihapus'
    )

  }

  catch(error){

    console.error(error)

    toast.error(
      'Gagal menghapus layanan'
    )

  }

}

</script>

<style scoped>

.page-title{
  font-size:30px;
  font-weight:700;
  color:#1e293b;
}

.header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:20px;
  flex-wrap:wrap;
}

.actions{
  display:flex;
  gap:12px;
  align-items:center;
  flex-wrap:wrap;
}

.search{
  width:260px;
  padding:12px 15px;
  border:1px solid #dbe2ea;
  border-radius:12px;
  outline:none;
  transition:.3s;
}

.search:focus{
  border-color:#2563eb;
  box-shadow:0 0 0 3px rgba(37,99,235,.15);
}

.card{
  background:#fff;
  padding:25px;
  border-radius:20px;
  box-shadow:0 10px 30px rgba(15,23,42,.08);
}

table{
  width:100%;
  border-collapse:collapse;
}

thead{
  background:#f8fafc;
}

th{
  padding:16px;
  text-align:left;
  color:#334155;
  font-weight:700;
}

td{
  padding:16px;
  border-bottom:1px solid #e5e7eb;
}

tbody tr{
  transition:.25s;
}

tbody tr:hover{
  background:#f8fafc;
}

td:last-child{
  display:flex;
  gap:10px;
}

input{
  width:100%;
  padding:12px;
  border:1px solid #dbe2ea;
  border-radius:12px;
  outline:none;
  transition:.3s;
}

input:focus{
  border-color:#2563eb;
  box-shadow:0 0 0 3px rgba(37,99,235,.15);
}

.btn{
  border:none;
  border-radius:10px;
  padding:10px 18px;
  cursor:pointer;
  color:#fff;
  font-weight:600;
  transition:.25s;
}

.btn-primary{
  background:#2563eb;
}

.btn-primary:hover{
  background:#1d4ed8;
}

.btn-success{
  background:#22c55e;
}

.btn-success:hover{
  background:#16a34a;
}

.btn-danger{
  background:#ef4444;
}

.btn-danger:hover{
  background:#dc2626;
}

@media(max-width:768px){

  .header{
    flex-direction:column;
    align-items:stretch;
  }

  .actions{
    width:100%;
    flex-direction:column;
  }

  .search{
    width:100%;
  }

  .card{
    overflow-x:auto;
  }

  table{
    min-width:650px;
  }

}

</style>