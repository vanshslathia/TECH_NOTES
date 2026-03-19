import { Link } from 'react-router-dom'

const Public = () => {
    const content = (
        <section className="public">
            <header>
                <h1>Welcome to <span className="nowrap">vansh slathia. Repairs!</span></h1>
            </header>
            <main className="public__main">
                <p>Located in Beautiful town Jammu City, vansh slathia. Repairs  provides a trained staff ready to meet your tech repair needs.</p>
                <address className="public__addr">
                    vansh slathia. Repairs<br />
                    555 Jammu Drive<br />
                    Jammu City, CA 12345<br />
                    <a href="tel:+91-7051434732">(555) 555-5555</a>
                </address>
                <br />
                <p>Owner: vansh slathia</p>
            </main>
            <footer className="public__footer">
                <Link to="/login">Employee Login</Link>
            </footer>
        </section>

    )
    return content
}
export default Public