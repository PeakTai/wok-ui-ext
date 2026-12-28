import { DivModule } from 'wok-ui'
import { Table, TableColumn } from 'wok-ui-ext'

interface User {
  name: string
  age: number
  email: string
  department: string
  city: string
  phone: string
  status: string
}

export default class Demo2 extends DivModule {
  constructor() {
    super()
    this.addChild(new Table<User>({
      list: [],
      cols: [
        new TableColumn({ name: 'Name', width: 140, content: row => row.name }),
        new TableColumn({ name: 'Age', width: 80, content: row => `${row.age}` }),
        new TableColumn({ name: 'Email', width: 200, content: row => row.email }),
        new TableColumn({ name: 'Department', width: 140, content: row => row.department }),
        new TableColumn({ name: 'City', width: 120, content: row => row.city }),
        new TableColumn({ name: 'Phone', width: 160, content: row => row.phone }),
        new TableColumn({ name: 'Status', width: 100, content: row => row.status })
      ],
      emptyDesc: 'No data'
    }))
  }
}
