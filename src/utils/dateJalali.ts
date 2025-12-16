import momentImport from "moment-jalaali";
const moment = momentImport as typeof import("moment-jalaali");

export const formatJalali = (date: string | undefined | null): string => {
  if (!date) return "-";
  return moment(date).format("jYYYY/jMM/jDD");
};

export const formatJalaliDateTime = (
  date: string | undefined | null
): string => {
  if (!date) return "-";
  return moment(date).format("jYYYY/jMM/jDD HH:mm");
};
