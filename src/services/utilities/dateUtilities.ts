export function stringToISOFormat(stringDate: string){
    /**
     * Receives a date string in the following format: 21-11-2026 22:02:00
     * Splits the date and time components and converts them to ISO 8601 format (YYYY-MM-DDTHH:mm:ss).
     */
    const [date, time] = stringDate.split(" ")
    const [hour, minute, seconds] = time.split(":")
    const [day, month, year] = date.split("-")
    return `${year}-${month}-${day}T${hour}:${minute}:${seconds}`
}

export function getTimeUntilTaskEvent(eventDate: string, dateTimeNow: number = Date.now()):string{
    const dateEvent: number = new Date(
        stringToISOFormat(eventDate)
    ).getTime()
    const dateDifference = dateEvent - dateTimeNow

    if(dateDifference <= 0) return "Evento já iniciado ou encerrado."

    const days = Math.floor(dateDifference / 86400000);
    const hours = Math.floor((dateDifference % 86400000) / 3600000);
    const minutes = Math.floor((dateDifference % 3600000) / 60000);
    const seconds = Math.floor((dateDifference % 60000) / 1000);

    if(days > 0){
        return `${days} dias, ${hours} horas, ${minutes} minutos e ${seconds} segundos`
    } else if(hours > 0){
        return `${hours} horas, ${minutes} minutos e ${seconds} segundos`
    } else if(minutes > 0){
        return `${minutes} minutos e ${seconds} segundos`
    } 

    return `${seconds} segundos`
}