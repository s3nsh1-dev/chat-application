import type { Message } from "@chat-app/shared";

export default function App() {
  const messages: Message[] = [];

  return (
    <div className="app">
      <h1>Chat Application</h1>
      <p>
        Client app — talks to server via API. Shared types from
        @chat-app/shared.
      </p>
      <pre>{JSON.stringify(messages, null, 2)}</pre>
    </div>
  );
}
