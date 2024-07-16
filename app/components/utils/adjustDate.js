// app/utils/adjustDate.js
export function adjustDate(dateString, offsetInHours) {
    const date = new Date(dateString);
    const offsetMillis = offsetInHours * 60 * 60 * 1000;
    return new Date(date.getTime() + offsetMillis);
  }