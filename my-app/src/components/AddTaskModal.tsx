"use client";
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonTextarea,
  IonTitle,
  IonToolbar,
  IonChip,
} from "@ionic/react";
import { useCallback, useMemo, useState } from "react";

export interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: {
    title: string;
    dateISO?: string;
    startTime?: string;
    endTime?: string;
    description?: string;
    category?: string;
  }) => void;
}

const CATEGORIES = ["Design", "Meeting", "Coding", "BDE", "Testing", "Quick call"];

export default function AddTaskModal({ isOpen, onClose, onSave }: AddTaskModalProps) {
  const [title, setTitle] = useState("");
  const [dateISO, setDateISO] = useState<string>();
  const [startTime, setStartTime] = useState<string>();
  const [endTime, setEndTime] = useState<string>();
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>();

  const canSave = useMemo(() => title.trim().length > 0, [title]);

  const handleSave = useCallback(() => {
    if (!canSave) return;
    onSave({
      title: title.trim(),
      dateISO,
      startTime,
      endTime,
      description: description.trim() || undefined,
      category,
    });
    setTitle("");
    setDateISO(undefined);
    setStartTime(undefined);
    setEndTime(undefined);
    setDescription("");
    setCategory(undefined);
    onClose();
  }, [canSave, title, dateISO, startTime, endTime, description, category, onClose, onSave]);

  const handleClose = useCallback(() => {
    setTitle("");
    setDateISO(undefined);
    setStartTime(undefined);
    setEndTime(undefined);
    setDescription("");
    setCategory(undefined);
    onClose();
  }, [onClose]);

  return (
    <IonModal
      isOpen={isOpen}
      onDidDismiss={handleClose}
      initialBreakpoint={0.75}
      breakpoints={[0, 0.75, 0.95]}
    >
      <IonHeader>
        <IonToolbar className="modal-hero brand-gradient">
          <IonButtons slot="start">
            <IonButton aria-label="Cancel add" onClick={handleClose}>
              Cancel
            </IonButton>
          </IonButtons>
          <IonTitle>Create a Task</IonTitle>
          <IonButtons slot="end">
            <IonButton
              aria-label="Save task"
              strong
              disabled={!canSave}
              onClick={handleSave}
            >
              Save
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonList className="card" style={{ padding: "8px 0" }}>
          <IonItem lines="full">
            <IonLabel position="stacked">Name</IonLabel>
            <IonInput
              value={title}
              onIonInput={(e) => setTitle(e.detail.value ?? "")}
              autoFocus
              placeholder="Design Changes"
            />
          </IonItem>

          <IonItem lines="full">
            <IonLabel position="stacked">Date</IonLabel>
            <IonInput
              type="date"
              value={dateISO}
              onIonInput={(e) => setDateISO(e.detail.value ?? undefined)}
            />
          </IonItem>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
            <IonItem lines="full">
              <IonLabel position="stacked">Start Time</IonLabel>
              <IonInput
                type="time"
                value={startTime}
                onIonInput={(e) => setStartTime(e.detail.value ?? undefined)}
              />
            </IonItem>

            <IonItem lines="full">
              <IonLabel position="stacked">End Time</IonLabel>
              <IonInput
                type="time"
                value={endTime}
                onIonInput={(e) => setEndTime(e.detail.value ?? undefined)}
              />
            </IonItem>
          </div>

          <IonItem lines="full">
            <IonLabel position="stacked">Description</IonLabel>
            <IonTextarea
              autoGrow
              value={description}
              onIonInput={(e) => setDescription(e.detail.value ?? "")}
              placeholder="Write a short description..."
              rows={3}
            />
          </IonItem>
        </IonList>

        <div style={{ marginTop: 20 }}>
          <div className="muted" style={{ marginBottom: 12, fontSize: 14, fontWeight: 600 }}>
            Category
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {CATEGORIES.map((c) => (
              <IonChip
                key={c}
                color={category === c ? "primary" : undefined}
                onClick={() => setCategory(category === c ? undefined : c)}
                aria-label={`Select ${c} category`}
              >
                {c}
              </IonChip>
            ))}
          </div>
        </div>
      </IonContent>
    </IonModal>
  );
}