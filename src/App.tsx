import { DocumentBuilder } from "./components/DocumentBuilder";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <>
      <DocumentBuilder />
      <Toaster position="top-right" />
    </>
  );
}
export default App;
