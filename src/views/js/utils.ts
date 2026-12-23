export const formatDuration = (duration: number) => {
  const secondsDiff = duration / 1000;

  const hours = Math.floor(secondsDiff / 3600);
  const minutes = Math.floor((secondsDiff / 60) % 60);
  const seconds = Math.floor(secondsDiff % 60);

  const hour = { singular: "h", plural: "h" };
  const minute = { singular: "m", plural: "m" };
  const second = { singular: "s", plural: "s" };

  const hoursString = hours + (hours == 1 ? hour.singular : hour.plural);
  const minutesString =
    minutes + (minutes == 1 ? minute.singular : minute.plural);
  const secondsString =
    seconds + (seconds == 1 ? second.singular : second.plural);

  return (
    (hours == 0 ? "" : hoursString) +
    " " +
    (hours == 0 && minutes == 0 ? "" : minutesString) +
    " " +
    secondsString
  );
};
