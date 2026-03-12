import { apiFetch } from '../api/http'
import Button from '../components/ui/button'
import type {User} from '../types/user'

export default function CreateNewUser() {

    const createNewUser = (e:any) => {
        e.preventDefault()
        console.log('clicked')

        const newUser:Omit<User, '_id' | 'createdAt'> = {
            agentCode: 'ldsfhsfj',
            fullName: 'Yossi David',
            passwordHash: '13245678',
            role: 'admin'
        }

        const res = apiFetch('/admin/users', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newUser)
        })

        console.log('Response from server:' + res)
    }

  return (
    <div>
      <Button label='צור משתמש חדש' onClick={createNewUser}/>
    </div>
  )
}
