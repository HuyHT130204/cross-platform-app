import { useCallback, useEffect, useState } from "react";
import { Preferences } from "@capacitor/preferences";

export interface AppTask {
	id: string;
	title: string;
	completed: boolean;
	order: number;
	// Optional fields to match UI form
	dateISO?: string;
	startTime?: string; // "HH:mm"
	endTime?: string;   // "HH:mm"
	description?: string;
	category?: string;
}

const STORAGE_KEY = "my_tasks";

async function readTasks(): Promise<AppTask[]> {
	const { value } = await Preferences.get({ key: STORAGE_KEY });
	if (!value) return [];
	try {
		const parsed: AppTask[] = JSON.parse(value);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}

async function writeTasks(tasks: AppTask[]): Promise<void> {
	await Preferences.set({ key: STORAGE_KEY, value: JSON.stringify(tasks) });
}

export function useTaskStorage() {
	const [tasks, setTasks] = useState<AppTask[]>([]);

	useEffect(() => {
		readTasks().then(async (t) => {
			let data = t;
			if (data.length === 0) {
				// Seed demo data for better first impression
				const seedCats = ["Design", "Meeting", "Coding", "BDE", "Testing"];
				const today = new Date();
				const pad = (n: number) => String(n).padStart(2, "0");
				const yyyy = today.getFullYear();
				const mm = pad(today.getMonth() + 1);
				const dd = pad(today.getDate());
				const dateISO = `${yyyy}-${mm}-${dd}`;
				data = Array.from({ length: 10 }).map((_, i) => ({
					id: crypto.randomUUID(),
					title: i % 2 === 0 ? `Design Changes #${i + 1}` : `Development Task #${i + 1}`,
					completed: i % 3 === 0,
					order: i,
					dateISO,
					startTime: `0${(8 + (i % 4))}:00`.slice(-5),
					endTime: `0${(9 + (i % 4))}:30`.slice(-5),
					description: "Auto-generated sample task for demo.",
					category: seedCats[i % seedCats.length],
				}));
				await writeTasks(data);
			}
			// Ensure stable sort by 'order'
			setTasks([...data].sort((a, b) => a.order - b.order));
		});
	}, []);

	const persist = useCallback(async (next: AppTask[]) => {
		setTasks(next);
		await writeTasks(next);
	}, []);

	const addTask = useCallback(
		async (titleOrTask: string | (Partial<AppTask> & { title: string })) => {
			const incoming =
				typeof titleOrTask === "string"
					? { title: titleOrTask }
					: titleOrTask;
			const next: AppTask[] = [
				...tasks,
				{
					id: crypto.randomUUID(),
					title: incoming.title,
					completed: false,
					order: tasks.length,
					dateISO: incoming.dateISO,
					startTime: incoming.startTime,
					endTime: incoming.endTime,
					description: incoming.description,
					category: incoming.category,
				},
			];
			await persist(next);
		},
		[tasks, persist]
	);

	const toggleTask = useCallback(
		async (id: string, completed?: boolean) => {
			const next = tasks.map((t) =>
				t.id === id ? { ...t, completed: completed ?? !t.completed } : t
			);
			await persist(next);
		},
		[tasks, persist]
	);

	const deleteTask = useCallback(
		async (id: string) => {
			const next = tasks
				.filter((t) => t.id !== id)
				.map((t, idx) => ({ ...t, order: idx }));
			await persist(next);
		},
		[tasks, persist]
	);

	const reorderTasks = useCallback(
		async (from: number, to: number) => {
			const clone = [...tasks];
			const [moved] = clone.splice(from, 1);
			clone.splice(to, 0, moved);
			const next = clone.map((t, idx) => ({ ...t, order: idx }));
			await persist(next);
		},
		[tasks, persist]
	);

	return { tasks, addTask, toggleTask, deleteTask, reorderTasks };
}


