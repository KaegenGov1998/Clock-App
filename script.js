const myDay = document.querySelector(".day");
const myHour = document.querySelector("#hour");
const myMin = document.querySelector("#minute");
const mySec = document.querySelector("#sec");
const myMonth = document.querySelector("#month");
const myDate = document.querySelector("#date");
const myYear = document.querySelector('#year');

function dayOfWeek(aDay) {
  if (aDay == 0) {
    return "Sunday";
  } else if (aDay == 1) {
    return "Monday";
  } else if (aDay == 2) {
    return "Tuesday";
  } else if (aDay == 3) {
    return "Wednesday";
  } else if (aDay == 4) {
    return "Thursday";
  } else if (aDay == 5) {
    return "Friday";
  } else if (aDay == 6) {
    return "Saturday";
  }
}

function monthOfYear(aMonth) {
  if (aMonth == 0) {
    return "January";
  } 
  else if (aMonth == 1) {
    return "February";
  } 
  else if (aMonth == 2) {
    return "March";
  } 
  else if (aMonth == 3) {
    return "April";
  } 
  else if (aMonth == 4) {
    return "May";
  } 
  else if (aMonth == 5) {
    return "June";
  } 
  else if (aMonth == 6) {
    return "July";
  } 
  else if (aMonth == 7) {
    return "August";
  } 
  else if (aMonth == 8) {
    return "September";
  } 
  else if (aMonth == 9) {
    return "October";
  } 
  else if (aMonth == 10) {
    return "November";
  } 
  else if (aMonth == 11) {
    return "December";
  }
}

function printTime() {
  const today = new Date();
  myDay.textContent = dayOfWeek(today.getDay());
  myMonth.textContent = monthOfYear(today.getMonth());
  mySec.textContent = today.getSeconds();
  myMin.textContent = today.getMinutes();
  myHour.textContent = today.getHours();
  myDate.textContent = today.getDate();
  myYear.textContent = today.getFullYear();
}

setInterval(printTime, 1000);
