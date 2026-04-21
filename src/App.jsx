import Navbar from "./components/Navbar";
import Card from "./components/Card";

function App() {
  

  return (
    <>
      <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="flex justify-center gap-6 mt-10 flex-wrap">
        <Card
          title="Frontend Development"
          description="Learn how to build beautiful interfaces using React."
          buttonText="Read More"
        />

        <Card
          title="Tailwind CSS"
          description="Quickly style your applications with utility classes."
          buttonText="Explore"
        />

        <Card
          title="JavaScript"
          description="Understand the language behind dynamic websites."
          buttonText="Start"
        />
      </div>
    </div>
    </>
  )
}

export default App
