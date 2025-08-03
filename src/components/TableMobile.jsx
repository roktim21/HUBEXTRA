import React from 'react'
import TableData from './TableData'
import { extractClassData } from '../utils/utils'

const TableMobile = ({ timeSlots, routineData, semester, section}) => {
  return (
    <div className="grid grid-cols-2 gap-1">
        <div className="grid grid-rows-7 gap-2">
            {timeSlots.map((time, index) => {
                    if (time !== "") {
                        return (
                        <div className="text-center text-white items-center justify-center p-2 rounded-md bg-[#d4a373] min-w-32 min-h-24 max-w-32 max-h-24" key={index}>
                            {time}
                        </div>
                        )
                    }
                }
            )}
        </div>
        <div className="grid grid-rows-7 gap-2">
           {routineData[semester][section].map((currentClass, index) => {
                const classData = extractClassData(currentClass);
                let prevClassData = {};
                let longClass = false;
                let prevLongClass = false;
                if (classData.parens.length > 1) {
                    longClass = endsAfter(timeSlots[index], classData.parens[0]);
                }
                if (index > 2) {
                    prevClassData = extractClassData(routineData[semester][section][index - 1]);
                    if (prevClassData.parens.length > 1) {
                        prevLongClass = endsAfter(timeSlots[index - 1], prevClassData.parens[0]);
                    }
                }
                if (index > 2 && !prevLongClass) {
                    return (
                            <TableData
                                key={index}
                                index={index}
                                courseCode={classData.courseCode === null ? " " : classData.courseCode}
                                initials={classData.initials}
                                parens={classData.parens}
                                tabeleElement="div"
                            />
                        )
                    }
                }
            )}
        </div>
    </div>
  )
}

export default TableMobile
