import { defineStore } from 'pinia'
import api from '../services/api'

export const useOfficerStore = defineStore('officers', {

  state: () => ({

    officers: []

  }),

  actions: {

    async fetchOfficers() {

      const { data } = await api.get('/officers')

      this.officers = data

    },

    async addOfficer(officer) {

      await api.post('/officers', officer)

      await this.fetchOfficers()

    },

    async updateOfficer(id, officer) {

      await api.put(`/officers/${id}`, officer)

      await this.fetchOfficers()

    },

    async deleteOfficer(id) {

      await api.delete(`/officers/${id}`)

      await this.fetchOfficers()

    }

  }

})