import { randomUUID } from "node:crypto";

const messages = [
  {
    id: randomUUID(),
    text: "Hi there!",
    user: "Amando",
    addedAt: new Date()
  },
  {
    id: randomUUID(),
    text: "Hello World!",
    user: "Charles",
    addedAt: new Date()
  }
];

export default messages;
