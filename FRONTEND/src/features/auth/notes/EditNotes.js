import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useGetNotesQuery, selectNoteById } from './notesApiSlice'
import { useGetUsersQuery, selectAllUsers } from '../users/userApiSlice'
import EditNoteForm from './EditNoteForm'

const EditNote = () => {
    const { id } = useParams()
    const { isLoading: notesLoading } = useGetNotesQuery()
    const { isLoading: usersLoading } = useGetUsersQuery()
    const note = useSelector(state => selectNoteById(state, id))
    const users = useSelector(selectAllUsers)

    const isLoading = notesLoading || usersLoading
    const content = note && users ? <EditNoteForm note={note} users={users} /> : isLoading ? <p>Loading...</p> : <p>Note not found</p>

    return content
}
export default EditNote