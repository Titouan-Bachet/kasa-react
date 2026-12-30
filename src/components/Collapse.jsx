import { useState } from "react"


const Collapse = ({ title, content }) => {

    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="collapse">
            <button onClick={() => setIsOpen( !isOpen)} className="collapse-header">{title}</button>
            {isOpen && <div className="collapse-content">{content}</div>}
        </div>
    )
}

export default Collapse