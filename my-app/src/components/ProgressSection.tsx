"use client";
export interface ProgressItem {
	title: string;
	subtitle: string;
}

export interface ProgressSectionProps {
	items: ProgressItem[];
}

export default function ProgressSection({ items }: ProgressSectionProps) {
	return (
		<div className="ion-padding">
			<h2 className="section-title">Progress</h2>
			<div className="progress-grid">
				{items.map((item, idx) => (
					<div
						key={item.title + idx}
						className="progress-card fade-in"
						style={{ animationDelay: `${200 + idx * 80}ms` }}
					>
						<div className="progress-title">{item.title}</div>
						<div className="progress-sub">{item.subtitle}</div>
					</div>
				))}
			</div>
		</div>
	);
}


