import { Link } from "react-router-dom"

const Header=({title})=>{
    return(
        <div>
            <Link to="/" className="Link">crud</Link>
            <Link to="/react2" className="Link">react2</Link>
            <Link to="/react1" className="Link">react1</Link>
            <h1 className="main_header">{title}</h1>
        </div>

    )
}
export default Header
