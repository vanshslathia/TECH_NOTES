import { Link } from 'react-router-dom'

const Welcome = () => {
    const date = new Date()
    const today = new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeStyle: 'long' }).format(date)

    return (
        <section className="welcome">
            <p className="welcome__date">{today}</p>
            <h1>Welcome!</h1>
            <nav className="welcome__nav">
                <p><Link to="/dash/notes">View techNotes</Link></p>
                <p><Link to="/dash/notes/new">Add New techNote</Link></p>
                <p><Link to="/dash/users">View User Settings</Link></p>
                <p><Link to="/dash/users/new">Add New User</Link></p>
            </nav>
        </section>
    )
}
export default Welcome