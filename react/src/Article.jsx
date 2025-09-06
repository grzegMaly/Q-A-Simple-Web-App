import React, {useState} from 'react';
import {FaMinusCircle, FaPlusCircle} from "react-icons/fa";

const Article = () => {

    const [showText, setShowText] = useState(false);

    return (
        <article className={`bg-white rounded-lg shadow-md p-6 pb-0 mb-8`}>
            <div className={`flex justify-between items-center`}>
                <p className={`mb-5 text-lime-400 font-semibold`}>Lorem ipsum dolor sit amet.</p>
                <button
                    onClick={() => setShowText(prev => !prev)}
                    className={`flex text-2xl cursor-pointer gap-1 text-lime-500 border-none outline-none`}>
                    <span className={`${showText ? "block" : "hidden"}`}><FaPlusCircle/></span>
                    <span className={`${showText && "hidden"}`}><FaMinusCircle /></span>
                </button>
            </div>
            <div className={`px-0 pt-4 pb-6 ${showText && "hidden"} border-t border-t-slate-400`}>
                <p className={'mb-5 text-gray-500'}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus corporis inventore libero
                    saepe veniam. Accusantium eaque quae sequi veritatis voluptate?</p>
            </div>
        </article>
    );
};

export default Article;