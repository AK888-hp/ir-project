import './App.css'
import ImageUpload from "./components/ImageUpload";
import SearchImages from "./components/SearchImages";

function App() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-6 gap-8">
      <h1 className="text-4xl font-bold text-blue-400">🧠 Medical Image Retrieval System</h1>
      <ImageUpload />
      <SearchImages />
    </div>
  );
}

export default App;
