import React from 'react';
import {Link} from "react-router-dom";

function YourPasswordSuccessfully(props) {
    return (
        <div className={"flex flex-col items-center gap-10 justify-center m-60"}>
            <h1 className={"font-bold text-7xl"}>Your successfully changed your password</h1>
            <Link to={"/login"} className="font-medium text-black px-5 py-3 bg-blue-400
               transition-all duration-250 ease-out
               hover:scale-110 hover:translate-y-1
               hover:bg-purple-500 rounded-xl shadow-md hover:shadow-xl">Back to login</Link>
        </div>
    );
}

export default YourPasswordSuccessfully;