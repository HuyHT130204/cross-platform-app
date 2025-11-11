"use client";
import { IonFooter, IonIcon, IonTabBar, IonTabButton, IonToolbar } from "@ionic/react";
import { calendar, home, notifications, search } from "ionicons/icons";

export default function BottomNav() {
	return (
		<IonFooter>
			<IonToolbar>
				<IonTabBar slot="bottom">
					<IonTabButton tab="home" href="#">
						<IonIcon icon={home} />
					</IonTabButton>
					<IonTabButton tab="calendar" href="#">
						<IonIcon icon={calendar} />
					</IonTabButton>
					<IonTabButton tab="alerts" href="#">
						<IonIcon icon={notifications} />
					</IonTabButton>
					<IonTabButton tab="search" href="#">
						<IonIcon icon={search} />
					</IonTabButton>
				</IonTabBar>
			</IonToolbar>
		</IonFooter>
	);
}


