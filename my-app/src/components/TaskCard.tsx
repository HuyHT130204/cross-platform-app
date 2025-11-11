"use client";
import { IonIcon } from "@ionic/react";
import { calendarClear } from "ionicons/icons";
import { AppTask } from "../hooks/useTaskStorage";

export interface TaskCardProps {
  task: AppTask;
}

export default function TaskCard({ task }: TaskCardProps) {
  const subtitleParts = [
    task.dateISO ? new Date(task.dateISO).toDateString() : undefined,
    task.startTime && task.endTime ? `${task.startTime} - ${task.endTime}` : undefined,
    task.category,
  ].filter(Boolean);

  return (
    <div className="task-card">
      <div className="task-card__icon brand-gradient">
        <IonIcon icon={calendarClear} />
      </div>
      <div className="task-card__content">
        <div className="task-card__title" aria-label={task.title}>
          {task.title}
        </div>
        <div className="task-card__subtitle">
          {subtitleParts.join(" • ") || "No date"}
        </div>
      </div>
    </div>
  );
}


