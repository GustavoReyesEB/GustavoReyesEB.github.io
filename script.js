const clocksContainer = document.getElementById("clocks");

function addClock() {
    const timezone = document.getElementById("timezoneSelect").value;

    const clockDiv = document.createElement("div");
    clockDiv.className = "clock";

    const title = document.createElement("h3");
    title.innerText = timezone;

    const timeDisplay = document.createElement("div");
    timeDisplay.className = "time";

    clockDiv.appendChild(title);
    clockDiv.appendChild(timeDisplay);
    clocksContainer.appendChild(clockDiv);

    function updateTime() {
        const now = new Date();
        const options = {
            timeZone: timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };

        timeDisplay.innerText = new Intl.DateTimeFormat([], options).format(now);
    }

    updateTime();
    setInterval(updateTime, 1000);
}