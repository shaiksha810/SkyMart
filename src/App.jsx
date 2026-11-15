import Navbar from "./components/Navbar";
import AppRouter from "./routes/AppRouter";

const App = () => {
  return (
    <div className="flex flex-col h-screen w-screen p-2 bg-black">

      <Navbar />
      <AppRouter />
      
    </div>
  );
};

export default App;
