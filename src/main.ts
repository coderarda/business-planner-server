import Express from "express";
import cors from "cors";
import * as dotenv from "dotenv";
import { CalendarEvent } from "../../business-planner-shared/src/CalendarEvent.js";


dotenv.config();

const app = Express();
app.use(cors());

const sampleEvents: CalendarEvent[] = [
    {
        id: 1,
        title: "Team planning",
        description: "Review priorities for the week and lock in deliverables.",
        date: "2026-06-24T09:30:00.000Z",
    },
    {
        id: 2,
        title: "Client check-in",
        description: "Walk through progress, open questions, and next steps.",
        date: "2026-06-24T15:00:00.000Z",
    },
    {
        id: 3,
        title: "Design review",
        description: "Finalize the agenda deck and confirm stakeholder feedback.",
        date: "2026-06-26T13:00:00.000Z",
    },
    {
        id: 4,
        title: "Quarterly planning",
        description: "Map goals, milestones, and dependencies for the quarter.",
        date: "2026-07-02T11:00:00.000Z",
    },
    {
        id: 5,
        title: "Invoice review",
        description: "Verify billing items and send the monthly invoice batch.",
        date: "2026-07-08T16:30:00.000Z",
    },
    {
        id: 6,
        title: "Product demo",
        description: "Demo the latest updates and collect notes from the team.",
        date: "2026-07-15T14:00:00.000Z",
    },
];

app.listen(3000, () => console.log("Listening at port 3000!"));


app.get("/events", (_req, res) => {
    res.json(sampleEvents);
});
