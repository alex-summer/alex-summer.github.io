//Alert Requirement and Delay Requirement.
const alertOnPageLoad = () => {
	setTimeout(() => {
		alert("Welcome to Attendance Guard!");
	}, 1000);
};
// Clock Requirement
const updateTime = () => {
	const now = new Date();
	const timeString = now.toLocaleTimeString();

	document.getElementById("time-display").textContent = timeString;
};
//Countdown Requirement.
const countDown = (seconds) => {
	let timeLeft = seconds;
	const timerElement = document.getElementById("countdown-button");
    //Convert number to string requirement
    timerElement.textContent = String(timeLeft);
	const countdown = setInterval(() => {
		timeLeft--;
		timerElement.textContent = String(timeLeft);
		if (timeLeft <= 0) {
			clearInterval(countdown);
			timerElement.textContent = "Countdown a Random Amount";
		}
	}, 1000);
};


//Using Javascript to populate the logs so that I can populate the data dynamically if I ever decide to hook this up to a database..
const populateAttendanceLogs = () => {
    const signInHistory = [
        { studentId: "12345", verifiedName: "John Doe", event: "Sign In", reason:"Late Arrival", timestamp: "2026-10-31 08:00:00" },
        { studentId: "67890", verifiedName: "Jane Smith", event: "Sign In", reason:"Medical / Dental Appointment", timestamp: "2026-11-02 08:05:00" },
        { studentId: "54321", verifiedName: "Bob Johnson", event: "Sign In", reason:"Bus was Late", timestamp: "2026-11-01 08:10:00" },
        { studentId: "54321", verifiedName: "Bob Johnson", event: "Sign In", reason:"Late Arrival", timestamp: "2026-11-02 09:10:00" },
        { studentId: "67890", verifiedName: "Jane Smith", event: "Sign Out", reason:"Medical / Dental Appointment", timestamp: "2026-11-03 08:15:00" }
    ];
    const tableBody = document.querySelector("#attendance-history tbody");
    tableBody.innerHTML = signInHistory.map(log => `<tr>
        <tr>
        <td>${log.timestamp}</td>
        <td><span class="badge ${log.event === 'Sign In' ? 'badge-in' : 'badge-out'}">${log.event}</span></td>
        <td>${log.studentId}</td>
        <td>${log.verifiedName}</td>
        <td>${log.reason}</td>
        </tr>`).join('');
}

const main = () => {
	console.log(window.location.pathname);
	if (window.location.pathname.includes("/index.html")) {
		alertOnPageLoad();
	} else if (window.location.pathname.includes("/kiosk-sign-in.html")) {
		updateTime();
		setInterval(updateTime, 1000);
	} else if (window.location.pathname.includes("/students.html")) {
		document.addEventListener("click", (e) => {
            //Math function requirement.
			if (e.target.id === "countdown-button") {
				countDown(Math.floor(Math.random() * 5 + 1)); 
			}
		});
    } else if (window.location.pathname.includes("/kiosk-history.html")) {
		populateAttendanceLogs();
	}
};
main();
