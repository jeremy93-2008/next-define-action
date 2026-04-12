import { createServerAction } from "next-define-action";

export default function Home() {
  return (
    <main>
      <h1>next-define-action playground</h1>
      <pre>{typeof createServerAction}</pre>
    </main>
  );
}
