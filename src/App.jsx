import Navbar from "./components/Navbar";
import AppRouter from "./routes/AppRouter";

const App = () => {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-black p-2">
      <Navbar />
      <AppRouter />
    </div>
  );
};

export default App;
