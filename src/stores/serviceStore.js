import { defineStore } from 'pinia'

const STORAGE_KEY = 'services'

export const useServiceStore = defineStore('serviceStore', {

  state: () => ({

    services: [],
    loading: false

  }),

  getters: {

    totalServices: (state) => state.services.length

  },

  actions: {

    async fetchServices() {

      this.loading = true

      try {

        const data = JSON.parse(

          localStorage.getItem(STORAGE_KEY)

        ) || []

        this.services = data

      }

      catch (error) {

        console.error(error)

      }

      finally {

        this.loading = false

      }

    },

    async addService(service) {

      this.services.push({

        ...service,

        id: Date.now().toString()

      })

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.services)

      )

    },

    async updateService(id, service) {

      const index = this.services.findIndex(

        item => item.id == id

      )

      if (index !== -1) {

        this.services[index] = {

          ...service,

          id

        }

      }

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.services)

      )

    },

    async deleteService(id) {

      this.services = this.services.filter(

        item => item.id != id

      )

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.services)

      )

    }

  }

})