/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import "../App.css";
import logo from "../assests/logo.svg";
import shape from "../assests/shape.svg";
import vectorIcon from "../assests/Vector.svg";
import { useContext } from "react";
import UserContext from "../UserContext";

function Header() {
const govMap = {
    "01": "القاهرة",
    "02": "الإسكندرية",
    "03": "بورسعيد",
    "04": "السويس",
    "11": "دمياط",
    "12": "الدقهلية",
    "13": "الشرقية",
    "14": "القليوبية",
    "15": "كفر الشيخ",
    "16": "الغربية",
    "17": "المنوفية",
    "18": "البحيرة",
    "19": "الإسماعيلية",
    "21": "الجيزة",
    "22": "بني سويف",
    "23": "الفيوم",
    "24": "المنيا",
    "25": "أسيوط",
    "26": "سوهاج",
    "27": "قنا",
    "28": "أسوان",
    "29": "الأقصر",
    "31": "البحر الأحمر",
    "32": "الوادي الجديد",
    "33": "مرسى مطروح",
    "34": "شمال سيناء",
    "35": "جنوب سيناء",
    "88": "خارج الجمهورية",
};

    const { setUserData } = useContext(UserContext);

    const [nationalID, setNationalID] = useState("");

    // تحديث الرقم القومي
    const handleInput = (e) => setNationalID(e.target.value);

    useEffect(() => {
if (nationalID.length !== 14 || isNaN(Number(nationalID))) return;

        // النوع
        const genderNum = parseInt(nationalID[12]);
        const gender = genderNum % 2 === 0 ? "أنثى" : "ذكر";

        // تاريخ الميلاد
        const rawBirth = nationalID.slice(1, 7);
        let century = 0;
        if (parseInt(nationalID[0]) === 3) century = 2000;
        else if (parseInt(nationalID[0]) === 2) century = 1900;
        else console.warn("القرن مش متعرف:", nationalID[0]);

        const year = century + parseInt(rawBirth.slice(0, 2));
        const month = rawBirth.slice(2, 4);
        const day = rawBirth.slice(4, 6);
        const birthday = `${day} - ${month} - ${year}`;

        // المحافظة
        const govCode = nationalID.slice(7, 9);
        const city = govMap[govCode] || "غير معروف";
        console.log("Test", govCode)
        console.log("Testtt", city)
        // حفظ كل البيانات
        setUserData({ gender, birthday, city });

        
        // Debug
        console.log("======");
        console.log("Gender:", gender);
        console.log("Birthday:", birthday);
        console.log("City:", city);
    }, [nationalID, setUserData]);

    return (
        <header>
            <div className="container">
                <img src={logo} className="logo" alt="شعار الموقع" />
                <div className="contain">
                    <div className="img">
                        <img src={shape} alt="" className="shape shape-o" />
                        <img src={shape} alt="" className="shape shape-t" />
                    </div>
                    <h1>!ممكن نتعرف</h1>
                    <p>من أي رقم قومي مصري هتقدر تعرف شوية تفاصيل بسيطة</p>

                    <div className="search">
                        <img src={vectorIcon} className="vector-icon" />
                        <input
                            type="search"
                            placeholder="رقم البطاقة..."
                            aria-label="رقم البطاقة"
                            value={nationalID}
                            onChange={handleInput}
                        />
                        <button className="btn" type="button">
                            ابحث
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
