function getTimeStamp() {
  const now = new Date();

  const timeStamp = {
    date: now.toLocaleDateString("sv-SE"),
    time: now.toLocaleTimeString("sv-SE"),
  };
  return timeStamp;
}

export default getTimeStamp;
