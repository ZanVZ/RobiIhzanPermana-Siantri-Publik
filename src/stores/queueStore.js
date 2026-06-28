import { defineStore } from 'pinia'
import api from '../services/api'

export const useQueueStore = defineStore('queueStore', {

  state: () => ({

    queues: [],
    loading: false

  }),

  getters: {

    totalQueues: (state) =>
      state.queues.length

  },

  actions: {

    async fetchQueues() {

      this.loading = true

      try {

        const { data } =
          await api.get('/queues')

        this.queues = data

      }

      catch (error) {

        console.error(error)

      }

      finally {

        this.loading = false

      }

    },

    async addQueue(queue) {

      await api.post(
        '/queues',
        queue
      )

      await this.fetchQueues()

    },

    async updateQueue(id, queue) {

      await api.put(
        `/queues/${id}`,
        queue
      )

      await this.fetchQueues()

    },

    async deleteQueue(id) {

      await api.delete(
        `/queues/${id}`
      )

      await this.fetchQueues()

    },
    async callNextQueue() {

  const waiting = this.queues.find(

    queue => queue.status === 'Menunggu'

  )

  if (!waiting) return

  await api.patch(

    `/queues/${waiting.id}`,

    {

      status: 'Dipanggil'

    }

  )

  await this.fetchQueues()

},
async startService(id) {

  await api.patch(

    `/queues/${id}`,

    {

      status: 'Sedang Dilayani'

    }

  )

  await this.fetchQueues()

},

async finishService(id) {

  await api.patch(

    `/queues/${id}`,

    {

      status: 'Selesai'

    }

  )

  await this.fetchQueues()

},

  }

})