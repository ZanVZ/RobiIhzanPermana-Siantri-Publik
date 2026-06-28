export const initData = () => {

  if (!localStorage.getItem('users')) {

    localStorage.setItem(

      'users',

      JSON.stringify([

        {

          id: '1',

          name: 'Administrator',

          email: 'admin@siantri.com',

          password: 'admin123',

          role: 'admin',

          phone: '081111111111'

        },

        {

          id: '2',

          name: 'Petugas',

          email: 'petugas@siantri.com',

          password: 'petugas123',

          role: 'officer',

          phone: '082222222222'

        }

      ])

    )

  }

  if (!localStorage.getItem('services')) {

    localStorage.setItem(

      'services',

      JSON.stringify([

        {

          id: '1',

          name: 'Administrasi',

          estimatedTime: 15

        },

        {

          id: '2',

          name: 'Pembuatan KTP',

          estimatedTime: 20

        },

        {

          id: '3',

          name: 'Pembuatan KK',

          estimatedTime: 25

        }

      ])

    )

  }

  if (!localStorage.getItem('officers')) {

    localStorage.setItem(

      'officers',

      JSON.stringify([

        {

          id: '1',

          name: 'Petugas',

          email: 'petugas@siantri.com',

          phone: '082222222222',

          position: 'Loket 1'

        }

      ])

    )

  }

  if (!localStorage.getItem('queues')) {

    localStorage.setItem(

      'queues',

      JSON.stringify([])

    )

  }

}
