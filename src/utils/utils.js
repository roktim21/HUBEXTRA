export const getGid = (day) => {
    switch (day) {
        case "saturday":
            return "1633603562";
        case "sunday":
            return "0";
        case "monday":
            return "691523646";
        case "tuesday":
            return "284336143";
        case "wednesday":
            return "1230436969";
        case "thursday":
            return "278682039";
        default:
            return "0";
    }
}

export const extractClassData = (classData) => {
  const courseCodeMatch = classData.match(/\b[A-Z]{2,4}-\d{4}\b/);
  const courseCode = courseCodeMatch ? courseCodeMatch[0] : null;

  const initials = [...classData.matchAll(/\[([^\]]+)\]/g)].map(match => match[1]);

  const parens = [...classData.matchAll(/\(([^)]+)\)/g)].map(match => match[1]);

  return {
    courseCode,
    initials,
    parens
  };
}

export const parseTimeToMinutes = (timeStr) => {
  const [hourRaw, minuteRaw] = timeStr.trim().split(/[:.]/);
  let hour = parseInt(hourRaw);
  const minute = parseInt(minuteRaw);

  if (hour >= 1 && hour <= 6) hour += 12;

  return hour * 60 + minute;
}

export const endsAfter = (time1, time2) => {
  const end1 = time1.split('-')[1].trim();
  const end2 = time2.split('-')[1].trim();

  const end1Minutes = parseTimeToMinutes(end1);
  const end2Minutes = parseTimeToMinutes(end2);

  return end2Minutes > end1Minutes;
}
