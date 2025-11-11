"use client";
import { useCallback, useMemo, useState } from "react";
import { IonApp, IonContent, IonFab, IonFabButton, IonIcon, IonPage, ItemReorderEventDetail, setupIonicReact } from "@ionic/react";
import { add } from "ionicons/icons";
import "@ionic/react/css/core.css";
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";
import "@ionic/react/css/display.css";
import { useTaskStorage, AppTask } from "../hooks/useTaskStorage";
import AddTaskModal from "../components/AddTaskModal";
import HeaderBar, { Filter } from "../components/HeaderBar";
import ProjectCarousel from "../components/ProjectCarousel";
import ProgressSection from "../components/ProgressSection";
import TasksSection from "../components/TasksSection";
import BottomNav from "../components/BottomNav";

setupIonicReact();

const PROJECTS = [
  { title: "Front-End Development", date: "October 20, 2025" },
  { title: "Back-End Development", date: "October 24, 2025" },
];

const PROGRESS_ITEMS = [
  { title: "Design Changes", subtitle: "2 days ago" },
  { title: "Design Changes", subtitle: "2 days ago" },
];

export default function Home() {
  const { tasks, addTask, toggleTask, deleteTask, reorderTasks } = useTaskStorage();
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    if (filter === "active") return tasks.filter((t: AppTask) => !t.completed);
    if (filter === "done") return tasks.filter((t: AppTask) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const onSave = useCallback(
    (t: {
      title: string;
      dateISO?: string;
      startTime?: string;
      endTime?: string;
      description?: string;
      category?: string;
    }) => {
      addTask(t);
    },
    [addTask]
  );

  const onReorder = useCallback(
    (event: CustomEvent<ItemReorderEventDetail>) => {
      reorderTasks(event.detail.from, event.detail.to);
      event.detail.complete();
    },
    [reorderTasks]
  );

  return (
    <IonApp>
      <IonPage>
        <HeaderBar
          value={filter}
          onChange={setFilter}
          title="Hello HuyThanh!"
          subtitle="Have a nice day."
        />

        <IonContent fullscreen>
          <ProjectCarousel projects={PROJECTS} />
          <ProgressSection items={PROGRESS_ITEMS} />
          <TasksSection
            tasks={filtered}
            onReorder={onReorder}
            onToggle={toggleTask}
            onDelete={deleteTask}
            title="Tasks"
          />
        </IonContent>

        {/* FAB Button */}
        <IonFab slot="fixed" vertical="bottom" horizontal="end" style={{ marginBottom: "calc(80px + env(safe-area-inset-bottom))" }}>
          <IonFabButton
            aria-label="Create a new task"
            onClick={() => setIsOpen(true)}
          >
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>

        {/* Add Task Modal */}
        <AddTaskModal isOpen={isOpen} onClose={() => setIsOpen(false)} onSave={onSave} />

        <BottomNav />
      </IonPage>
    </IonApp>
  );
}