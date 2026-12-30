import { useState } from "react"
import arrow from '../assets/arrow.svg'
import '../styles/Collapse.css'


const Collapse = ({ title, content }) => {

    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="collapse">
            <button onClick={() => setIsOpen(!isOpen)} className="collapse-header">
                {title}
                <img
                    className={isOpen ? "collapse-arrow open" : "collapse-arrow"}
                    src={arrow}
                    alt='' />
            </button>
            {isOpen && <div className="collapse-content">{content}</div>}
        </div>
    )
}

export default Collapse