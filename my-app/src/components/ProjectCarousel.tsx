"use client";
import { ReactNode } from "react";

export interface Project {
	title: string;
	date: string;
}

export interface ProjectCarouselProps {
	projects: Project[];
	after?: ReactNode;
}

export default function ProjectCarousel({ projects, after }: ProjectCarouselProps) {
	return (
		<div className="ion-padding">
			<div
				style={{
					display: "flex",
					gap: 16,
					overflowX: "auto",
					paddingBottom: 8,
					scrollbarWidth: "thin",
				}}
			>
				{projects.map((project, idx) => (
					<div
						key={project.title + idx}
						className="project-card brand-gradient fade-in"
						style={{ animationDelay: `${idx * 100}ms` }}
					>
						<div className="project-card__title">{project.title}</div>
						<div className="project-card__date">{project.date}</div>
					</div>
				))}
			</div>
			<div className="project-dots" aria-hidden="true">
				<span className="dot active" />
				<span className="dot" />
				<span className="dot" />
			</div>
			{after}
		</div>
	);
}


