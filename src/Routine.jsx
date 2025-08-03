import './styles/tailwind.css';
import React, { useState, useEffect } from "react";
import { BrowserRouter, useSearchParams } from "react-router-dom"
import { createRoot } from "react-dom/client";
import { getGid } from './utils/utils';
import TableDesktop from './components/TableDesktop';
import TableMobile from './components/TableMobile';
import LoadingSpinner from './components/Loading';
import AnimatedBackground from './components/AnimatedBackground';

const Routine = () => {
    const [searchParams] = useSearchParams();
    const dep = searchParams.get("department").toUpperCase();
    const sem = searchParams.get("semester");
    const sec = searchParams.get("section");
    const day = searchParams.get("day");

    const [routineData, setRoutineData] = useState(null);
    const [timeSlots, setTimeSlots] = useState(null);
    const [semester] = useState(parseInt(sem)-1);
    const [section] = useState((sec.charCodeAt(0) - 97));

    const sheetID = "1ZenZW0eYq4Na2sgDYQDjn9eRIX8r6S-cxPEtM97yAj4";
    const gid = getGid(day);
    const dayTitle = day[0].toUpperCase() + day.slice(1);

    useEffect(() => {
        const setData = async () => {
            const response = await fetch(
                `https://docs.google.com/spreadsheets/d/${sheetID}/export?format=csv&gid=${gid}` 
            );

            const text = await response.text();
            // console.log("Raw CSV data:", text);
            const rows = text.trim().split("\n").map(line => line.split(","));
            // console.log("CSV rows: ", rows);

            // let cleanedTimeSlots = rows[1].slice(3, 9)
            setTimeSlots(rows[1]);
            
            const cleanedRoutineData = new Array().fill().map(() => ({}));
            let numberOfSemesters = 0;

            for (let i = 2; i < rows.length; i++) {
                if (rows[i][2] == "Retake/Imp") {
                    break;
                }
                cleanedRoutineData.push(rows[i])
            }

            // console.log("Filtered routine data: ", cleanedRoutineData);
            // console.log("Number of semesters: ", numberOfSemesters);

            const sortedBySemesters = new Array(numberOfSemesters).fill().map(() => new Array(8).fill().map(() => []));

            let count = 0;
            let temp = [[]];
            temp.push(cleanedRoutineData[0]);
            for (let i = 1; i < cleanedRoutineData.length; i++) {
                const section = cleanedRoutineData[i];
                if (section[1] === "") {
                    temp.push(section);
                    // console.log(section);
                } else {
                    temp = temp.filter(subArray => subArray.length > 0);
                    sortedBySemesters[count] = temp;
                    count++;
                    temp = [[]];
                    temp.push(section)
                }
            }

            // console.log("Semesters: ", sortedBySemesters);
            setRoutineData(sortedBySemesters);
        }
        setData();
    }, []);

    return (
        <div className="flex flex-col items-center justify-center text-[14px] h-screen relative">
            <AnimatedBackground/>
            <h1 className="text-[38px] text-[#8B2C2C]">
                {dep} Routine
            </h1>
            <h3 className="flex items-center justify-center text-center text-[32px] text-[#2E2E2E]">
                {dayTitle}
            </h3>
            {routineData && routineData[semester] && routineData[semester][section] ? (
                <>
                    <div className="hidden md:block">
                        <TableDesktop
                            timeSlots={timeSlots}
                            routineData={routineData}
                            semester={semester}
                            section={section}
                        />
                    </div>
                    <div className="block md:hidden">
                        <TableMobile
                            timeSlots={timeSlots}
                            routineData={routineData}
                            semester={semester}
                            section={section}
                        />
                    </div>
                </>
            ) : (
                <LoadingSpinner/>
            )}
        </div>
    );
};

const root = createRoot(document.getElementById("root"));
root.render(
    <BrowserRouter>
        <Routine />
    </BrowserRouter>
);