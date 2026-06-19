import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import card from "./components/card"
function App() {


  return (
    <>
      <Navbar />
      <main>
        this is my site main content
      </main>
      <div className="card">

        <card title = "card 1" description = " card 1 desc" />{/*isme (title or discription) props  hy  isme bta rhe h ki title desc ye kardo */}
        {/* <card />
        <card />jitni baare isko lagao ge utne caed add ho jayenge 
        <card />
        <card /> */}
      </div>
      <Footer />
    </>
  )
}

export default App
