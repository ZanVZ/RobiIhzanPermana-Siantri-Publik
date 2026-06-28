import { defineStore } from 'pinia'

const STORAGE_KEY = 'queues'

export const useQueueStore = defineStore('queueStore', {

  state: () => ({

    queues: [],
    loading: false

  }),

  getters: {

    totalQueues: (state) => state.queues.length

  },

  actions: {

    async fetchQueues() {

      this.loading = true

      try {

        const data = JSON.parse(

          localStorage.getItem(STORAGE_KEY)

        ) || []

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

      this.queues.push({

        ...queue,

        id: Date.now().toString()

      })

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.queues)

      )

    },

    async updateQueue(id, queue) {

      const index = this.queues.findIndex(

        item => item.id == id

      )

      if (index !== -1) {

        this.queues[index] = {

          ...queue,

          id

        }

      }

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.queues)

      )

    },

    async deleteQueue(id) {

      this.queues = this.queues.filter(

        item => item.id != id

      )

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.queues)

      )

    },

    async callNextQueue() {

      const waiting = this.queues.find(

        queue => queue.status === 'Menunggu'

      )

      if (!waiting) return

      waiting.status = 'Dipanggil'

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.queues)

      )

    },

    async startService(id) {

      const queue = this.queues.find(

        item => item.id == id

      )

      if (!queue) return

      queue.status = 'Sedang Dilayani'

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.queues)

      )

    },

    async finishService(id) {

      const queue = this.queues.find(

        item => item.id == id

      )

      if (!queue) return

      queue.status = 'Selesai'

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.queues)

      )

    }

  }

})