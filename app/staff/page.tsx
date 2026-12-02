'use client';

import staff from "../data/users.json";
import MyMenu from "../components/menu";
import MyFooter from "../components/footer";
import UserRole from "../components/userRole";
import { useState } from "react";

export default function Staff(){
    let title = "ทีมงานของเรา";
    let description = "ทีมงานคุณภาพของเรา ดูรายละเอียดโปรไฟล์เพื่อติดต่อ";

    const [tmpRole, setTmpRole] = useState('');
    const [objStaff, setObjStaff] = useState(staff);

    const handleRole = (r) => {
        setTmpRole(r);
    }

    let filterByRole = null;
    filterByRole = objStaff.filter(user =>
        user.userRole.includes(tmpRole)
    );

    const handleAddStaff = (e) => {
        e.preventDefault();
        const newStaff = {
        "userId": (filterByRole.length + 1),
        "userFullname": "Jarawee",
        "userEmail": "jaraweeivy@gmail.com",
        "userAvartar": "/images/profile_1.jpg",
        "userRole": "Administrator",
        "userActive": true
        };
        setObjStaff((prev) =>[...prev, newStaff]);
    }
    

    const handleView = (id: any) => {
        alert(`คุณเลือกโปรไฟล์รหัส ${id}?`);
    }

    return (
     <div>
        <MyMenu/>
        <h1 className="text-4xl font-bold text-blue-500">{title}</h1>
        <h2 className="text-1 xl font-bold text-purple-800">{description}
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">จำนวนพนักงานของเรา {filterByRole.length} คน</span>

            <button className="ms-2 text-white bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 shadow-lg shadow-cyan-500/50 dark:shadow-lg dark:shadow-cyan-800/80 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
            onClick={handleAddStaff}
        >+ Add New Staff</button>
        </h2>
        

        {/*การอ่านข้อมูลจาก object array ด้วย Map Function*/}
    
        <div className="flex justify-center">
            <button className="ms-2 text-white bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 shadow-lg shadow-cyan-500/50 dark:shadow-lg dark:shadow-cyan-800/80 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
            onClick={(e)=>handleRole('')}
            >All</button>
            <button className="ms-2 text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
            onClick={(e)=>handleRole('Administrator')}
            >Administrator</button>
            <button className="ms-2 text-white bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 shadow-lg shadow-cyan-500/50 dark:shadow-lg dark:shadow-cyan-800/80 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
            onClick={(e)=>handleRole('Staff')}
            >Staff</button>
            <button className="ms-2 text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
            onClick={(e)=>handleRole('Customer')}
            >Customer</button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* {<!-- Card 1 -->} */}
            
            {
                filterByRole.map((stfobj, ind) => (
                    <div key={ind}className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <div className="grid grid-cols-[auto_1fr] gap-3">
                            <div>
                                <img src = {stfobj.userAvartar} className="h-35 w-35"/>
                            </div>
                            <div>

                                <h3 className="text-lg font-semibold text-gray-900">{stfobj.userFullname} <UserRole role={`${stfobj.userRole}`}/></h3>
                                <h3 className="text-lg font-semibold text-gray-900">{stfobj.userEmail}</h3>                                
                            </div>

                        </div>
                        <p className="mt-2 text-sm text-gray-600">
                        Short description text. Rows automatically adjust to match the tallest card in that row.
                        </p>
                        <button className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        onClick={
                            ()=>handleView(`${stfobj.userId}`)
                            }
                            >
                        View Profile 
                        </button>
                    </div>
                        ))
            }
        </div>

        <MyFooter/>
     </div>
    );
}
