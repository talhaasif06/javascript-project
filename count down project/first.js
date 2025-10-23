const enddate = "20 sep 2025 10:00"
document.getElementById("end_date").innerText = enddate;


function clock{
    const end = new Date(enddate)
    const now = new Date()
    console.log(end);
    console.log(now);
}
