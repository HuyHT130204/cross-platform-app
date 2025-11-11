"use client";
import { IonHeader, IonIcon, IonSegment, IonSegmentButton, IonTitle, IonToolbar } from "@ionic/react";
import { menu, person } from "ionicons/icons";
import { ReactNode } from "react";

export type Filter = "all" | "active" | "done";

export interface HeaderBarProps {
	value: Filter;
	onChange: (value: Filter) => void;
	title?: ReactNode;
	subtitle?: ReactNode;
}

export default function HeaderBar({ value, onChange, title, subtitle }: HeaderBarProps) {
	return (
		<IonHeader>
			<IonToolbar className="topbar">
				<IonIcon slot="start" icon={menu} aria-label="Menu" />
				<IonTitle>Home</IonTitle>
				<IonIcon slot="end" icon={person} aria-label="Profile" />
			</IonToolbar>

			<IonToolbar className="header-hero">
				<h1 className="hello-title">{title ?? "Hello!"}</h1>
				<div className="sub">{subtitle ?? "Have a nice day."}</div>
			</IonToolbar>

			<IonToolbar className="segment-pills">
				<IonSegment
					value={value}
					onIonChange={(e) => onChange((e.detail.value as Filter) ?? "all")}
				>
					<IonSegmentButton value="all">My Tasks</IonSegmentButton>
					<IonSegmentButton value="active">In-progress</IonSegmentButton>
					<IonSegmentButton value="done">Completed</IonSegmentButton>
				</IonSegment>
			</IonToolbar>
		</IonHeader>
	);
}


