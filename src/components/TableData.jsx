import React from "react"
import { FaUser, FaClock, FaLocationDot } from "react-icons/fa6"

const TableData = ({ index, courseCode, initials, parens, longClass, tabeleElement: TableElement }) => {

    if (courseCode !== null) {
        return (
            <TableElement 
                key={index}
                rowSpan={longClass ? "2" : "1"}
                colSpan={longClass ? "2" : "1"}
                className={`flex-col items-center justify-center md:flex-none md:flex-col-none text-center align-middle rounded-md md:py-5 border-2 border-[#d4a373] min-w-32 min-h-24 max-w-32 max-h-50 ${longClass?"row-span-2":""}`}
            >
                <div className="text-[14px] md:text-[18px] font-[1000] text-nowrap text-center mx-auto">{courseCode}</div>
                {initials.map((teacher, i) => <span key={i} className="flex flex-row items-center justify-center gap-2"><FaUser/>{teacher}</span>)}
                {parens.map((val, i) => <span key={i} className="flex flex-row items-center justify-center gap-2">{val.includes("-")?<FaClock/>:<FaLocationDot/>}{val}</span>)}
            </TableElement>
        )        
    }
    // return <TableElement key={index}></TableElement>
}

export default TableData