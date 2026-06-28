import { defineStore } from 'pinia'
import api from '../services/api'

export const useUserStore = defineStore('userStore', {

  state: () => ({

    users: [],
    loading: false

  }),

  getters: {

    totalUsers: (state) => state.users.length

  },

  actions: {

    async fetchUsers() {

      this.loading = true

      try {

        const { data } = await api.get('/users')

        this.users = data

      }

      catch (error) {

        console.error(error)

      }

      finally {

        this.loading = false

      }

    },

    async addUser(user) {

      await api.post('/users', user)

      await this.fetchUsers()

    },

    async updateUser(id, user) {

      await api.put(`/users/${id}`, user)

      await this.fetchUsers()

    },

    async deleteUser(id) {

      await api.delete(`/users/${id}`)

      await this.fetchUsers()

    }

  }

})