import { Toaster } from "react-hot-toast";
import Form from "./components/Form";
import Header from "./components/Header";
import ContactList from "./components/ContactList";

const App = () => {
  const token = localStorage.getItem("token");

  return (
    <div className="min-h-screen flex flex-col bg-neutral-800">
      <Header />
      <main className="flex-1 flex items-center justify-center w-full">
        <div className="w-full px-4">
          {token ? <ContactList /> : <Form />}
        </div>
      </main>
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  );
};

export default App;
