/* eslint-disable no-unused-vars */
import "./App.css";

import Header from "./comb/Header";
import Footer from "./comb/Footer";
import Boxes from "./comb/Boxes";

import { useState } from "react";
import UserContext from "./UserContext";

function App() {
    const [userData, setUserData] = useState({
        gender: "",
        birthDay: "",
        city: "",
    });

    return (
        <UserContext.Provider value={{ userData, setUserData }}>
            <div className="my-card">
                <Header />
                <Boxes />
                <Footer />
            </div>
        </UserContext.Provider>
    );
}

export default App;
