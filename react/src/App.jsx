import {useState} from "react";
import {FaMinusCircle, FaPlusCircle} from "react-icons/fa";
import Article from "./Article.jsx";

function App() {
    return (
        <div className={`bg-[#ebebeb] min-h-screen pt-[50px]`}>
        <section>
            <div className={`w-[90vw] max-w-[650px] mx-auto mb-0`}>
                <Article/>
                <Article/>
                <Article/>
            </div>
        </section>
        </div>
    )
}

export default App
