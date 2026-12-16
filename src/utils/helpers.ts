import { EducationStatus } from "@/data/types";

export const getEducationStatus = (status: EducationStatus) => {
  switch (status) {
    case "complete":
      return "concluído";
    case "incomplete":
      return "incompleto";
    case "studying":
      return "em andamento";
    default:
      return "unknown";
  }
};

type ReduceEducationsProps = {
  startDate: string;
  endDate: string;
  complete: EducationStatus;
};

export const reduceEducations = ({
  startDate,
  endDate,
  complete,
}: ReduceEducationsProps) => {
  const period = startDate === endDate ? startDate : `${startDate} – ${endDate}`;

  return `${period} · ${getEducationStatus(complete)}`;
};
