import React from 'react'
import { extractClassData, endsAfter } from '../utils/utils'
import TableData from './TableData'

const TableDesktop = ({ timeSlots, routineData, semester, section}) => {
  return (
    <>
        <table className="table-auto rounded-lg p-10 gap-5 max-w-[80vw] border-separate border-spacing-2 bg-white-700 rounded-md bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-30 border border-gray-100">
            <thead>
                <tr>
                    {timeSlots.map((time, index) => {
                        if (time !== "") {
                            return (<th className="text-center text-white items-center justify-center p-2 rounded-md bg-[#d4a373] min-w-32 min-h-24 max-w-32 max-h-24" key={index}>{time}</th>)
                        }
                    }
                    )}
                </tr>
            </thead>
            <tbody>
                <tr>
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
                                    longClass={longClass}
                                    tabeleElement="td"
                                />
                            )
                        }
                    }
                    )}
                </tr>
            </tbody>
        </table>
    </>
  )
}

export default TableDesktop
