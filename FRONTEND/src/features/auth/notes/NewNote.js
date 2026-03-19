import { useSelector } from 'react-redux'
import { useGetUsersQuery, selectAllUsers } from '../users/userApiSlice'
import NewNoteForm from './NewNoteForm'

const NewNote = () => {
    const { isLoading } = useGetUsersQuery()
    const users = useSelector(selectAllUsers)

    const content = users?.length ? <NewNoteForm users={users} /> : isLoading ? <p>Loading...</p> : <p>No users found</p>

    return content
}
export default NewNote