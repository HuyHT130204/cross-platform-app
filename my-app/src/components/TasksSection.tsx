"use client";
import {
	IonIcon,
	IonItemOption,
	IonItemOptions,
	IonItemSliding,
	IonReorderGroup,
	ItemReorderEventDetail,
} from "@ionic/react";
import { checkmark, ellipsisHorizontal, trash } from "ionicons/icons";
import TaskCard from "./TaskCard";
import { AppTask } from "../hooks/useTaskStorage";
import { useCallback } from "react";

export interface TasksSectionProps {
	tasks: AppTask[];
	onReorder: (event: CustomEvent<ItemReorderEventDetail>) => void;
	onToggle: (id: string, completed?: boolean) => void;
	onDelete: (id: string) => void;
	title?: string;
}

export default function TasksSection({ tasks, onReorder, onToggle, onDelete, title = "Tasks" }: TasksSectionProps) {
	return (
		<>
			<div className="ion-padding">
				<h2 className="section-title" style={{ marginTop: 24 }}>
					{title}
				</h2>
			</div>

			<div style={{ paddingBottom: 80 }}>
				<IonReorderGroup disabled={false} onIonItemReorder={onReorder}>
					{tasks.map((task: AppTask, idx: number) => (
						<IonItemSliding key={task.id} className="transparent">
							<IonItemOptions side="start">
								<IonItemOption
									color="success"
									aria-label="Mark as completed"
									onClick={() => onToggle(task.id, true)}
								>
									<IonIcon icon={checkmark} slot="icon-only" />
								</IonItemOption>
							</IonItemOptions>

							<div
								className="fade-slide-in"
								style={{ animationDelay: `${400 + idx * 60}ms` }}
							>
								<div className="task-row">
									<TaskCard task={task} />
									<IonIcon
										className="task-row__menu"
										icon={ellipsisHorizontal}
										aria-label="Task menu"
									/>
								</div>
							</div>

							<IonItemOptions side="end">
								<IonItemOption
									color="danger"
									aria-label="Delete task"
									onClick={() => onDelete(task.id)}
								>
									<IonIcon icon={trash} slot="icon-only" />
								</IonItemOption>
							</IonItemOptions>
						</IonItemSliding>
					))}
				</IonReorderGroup>
			</div>
		</>
	);
}


