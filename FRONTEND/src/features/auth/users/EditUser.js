import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useGetUsersQuery, selectUserById } from './userApiSlice'
import EditUserForm from './EditUserForms'

const EditUser = () => {
    const { id } = useParams()
    const { isLoading } = useGetUsersQuery()
    const user = useSelector(state => selectUserById(state, id))

    const content = user ? <EditUserForm user={user} /> : isLoading ? <p>Loading...</p> : <p>User not found</p>

    return content
}
export default EditUser
