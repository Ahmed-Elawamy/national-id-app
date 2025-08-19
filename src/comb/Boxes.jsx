import "../App.css";
import birthDay from "../assests/birthday.svg";
import gender from "../assests/gender.svg";
import map from "../assests/map.svg";

import { useContext } from "react";
import UserContext from "../UserContext";

function Boxes() {
    const { userData } = useContext(UserContext);
    return (
        <>
            <main>
                <div className="container">
                    <div className="collect">
                        {/* <!-- الكارت الأزرق --> */}
                        <div className="box highlight">قدرنا نعرف الآتي</div>

                        {/* <!-- الكروت التلاتة --> */}
                        <div className="box">
                            <div className="key">
                                <div className="a">
                                    <img src={gender} /> <p>النوع</p>
                                </div>
                            </div>
                            <div className="value">{userData.gender}</div>
                        </div>
                        <div className="box">
                            <div className="key">
                                <div className="a">
                                    <img src={map} />
                                    <p>محل الإقامة</p>
                                </div>
                            </div>
                            <div className="value">{userData.city}</div>
                        </div>
                        <div className="box">
                            <div className="key">
                                <div className="a">
                                    <img src={birthDay} />
                                    <p>تاريخ الميلاد</p>
                                </div>
                            </div>
                            <div className="value">{userData.birthday}</div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}

export default Boxes;
