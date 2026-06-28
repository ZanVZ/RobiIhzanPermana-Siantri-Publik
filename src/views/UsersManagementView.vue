<template>

  <AdminLayout>

    <div class="header">

      <h1>Kelola Layanan</h1>

      <div class="actions">

        <input
          v-model="search"
          class="search"
          placeholder="Cari layanan..."
        >

        <button
          class="btn btn-primary"
          @click="openAddModal"
        >
          Tambah Layanan
        </button>

        <button
  class="btn btn-success"
  @click="
    exportCsv(
      users.users,
      'data-pengguna'
    )
  "
>
  Export CSV
</button>

      </div>

    </div>

    <br>

    <div class="card">

      <EmptyState
        v-if="filteredServices.length === 0"
      />

      <table v-else>

        <thead>

          <tr>
            <th>Nama Layanan</th>
            <th>Estimasi</th>
            <th>Aksi</th>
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

      <input
  v-model="search"
  type="text"
  placeholder="Cari user..."
  class="search-input"
/>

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

import Modal from '../components/Modal.vue'
import EmptyState from '../components/EmptyState.vue'
import AdminLayout from '../layouts/AdminLayout.vue'

import { useServiceStore }
from '../stores/serviceStore'

import { useToastStore }
from '../stores/toastStore'

import { useExportCsv }
from '../composables/useExportCsv'



const { exportCsv } =
useExportCsv()

const services = useServiceStore()
const toast = useToastStore()

const showModal = ref(false)

const isEdit = ref(false)

const selectedId = ref(null)

const search = ref('')

const name = ref('')

const estimatedTime = ref('')

onMounted(async () => {

  await services.fetchServices()

})

const filteredServices = computed(() => {

  return services.services.filter(
    service =>
      service.name
        .toLowerCase()
        .includes(
          search.value.toLowerCase()
        )
  )

})

const openAddModal = () => {

  isEdit.value = false

  selectedId.value = null

  name.value = ''
  estimatedTime.value = ''

  showModal.value = true

}

const edit = (service) => {

  isEdit.value = true

  selectedId.value = service.id

  name.value = service.name

  estimatedTime.value =
    service.estimatedTime

  showModal.value = true

}

const save = async () => {

  if (
    !name.value ||
    !estimatedTime.value
  ) {

    toast.error(
      'Lengkapi seluruh data'
    )

    return

  }

  try {

    if (isEdit.value) {

      await services.updateService(
        selectedId.value,
        {
          name: name.value,
          estimatedTime:
            Number(
              estimatedTime.value
            )
        }
      )

      toast.success(
        'Layanan berhasil diperbarui'
      )

    }

    else {

      await services.addService({

        name: name.value,

        estimatedTime:
          Number(
            estimatedTime.value
          )

      })

      toast.success(
        'Layanan berhasil ditambahkan'
      )

    }

    showModal.value = false

  }

  catch (error) {

    toast.error(
      'Terjadi kesalahan'
    )

    console.error(error)

  }

}

const remove = async (id) => {

  const confirmDelete = confirm(
    'Yakin ingin menghapus layanan?'
  )

  if (!confirmDelete) return

  try {

    await services.deleteService(id)

    toast.success(
      'Layanan berhasil dihapus'
    )

  }

  catch {

    toast.error(
      'Gagal menghapus layanan'
    )

  }

}

</script>

<style scoped>

.header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:20px;
}



.actions{
  display:flex;
  gap:10px;
}

.search{
  width:250px;
  padding:12px;
  border:1px solid #ddd;
  border-radius:10px;
}

.card{
  padding:20px;
}

table{
  width:100%;
  border-collapse:collapse;
}

th,
td{
  padding:15px;
  border-bottom:1px solid #e2e8f0;
}

td:last-child{
  display:flex;
  gap:10px;
}

input{
  width:100%;
  padding:12px;
  border:1px solid #ddd;
  border-radius:10px;
}

@media(max-width:768px){

  .header{
    flex-direction:column;
    align-items:stretch;
  }

  .actions{
    flex-direction:column;
  }

  .search{
    width:100%;
  }

}


</style>