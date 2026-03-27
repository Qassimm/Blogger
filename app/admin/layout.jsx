import { assets } from "@/assets/assets";
import SideBar from "@/components/adminComponents/SideBar";
import Image from "next/image";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css'



export default function layout ({children}){
    return (
        <>
        <div className="flex">
            <ToastContainer theme="dark"/>
         <SideBar/>
         <div className="flex flex-col w-full">
            <div className="flex items-center justify-between w-full max-h-[60px] px-12 py-4 border border-b-2 border-black ">  
                <h3 className="font-medium">Admin Panel</h3>
                <Image src={assets.profile_icon} width={40} alt="person"/>
            </div>
            {children}
         </div>
        </div>
       
        </>
    )
}