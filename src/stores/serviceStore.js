import { defineStore } from 'pinia'
import api from '../services/api'

export const useServiceStore = defineStore('serviceStore', {

  state: () => ({

    services: [],
    loading: false

  }),

  getters: {

    totalServices: (state) =>
      state.services.length

  },

  actions: {

    async fetchServices() {

      this.loading = true

      try {

        const { data } =
          await api.get('/services')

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

      await api.post(
        '/services',
        service
      )

      await this.fetchServices()

    },

    async updateService(id, service) {

      await api.put(
        `/services/${id}`,
        service
      )

      await this.fetchServices()

    },

    async deleteService(id) {

      await api.delete(
        `/services/${id}`
      )

      await this.fetchServices()

    }

  }

})