import { useState } from "react";
import Assessment from "./components/AssessmentForm";

export default function App() {
  const [done, setDone] = useState(false);

  return done ? <Result /> : <Assessment onSubmit={() => setDone(true)} />;
}
