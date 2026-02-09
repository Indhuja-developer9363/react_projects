import './App.css'
import Course from './Course'
import anime1 from './assets/anime1.jpg'
import anime2 from './assets/anime2.avif'
import anime3 from './assets/anime3.avif'

function App() {
   return (
    <>
      <Course name="FullStack" para="Introduction to Fullstack" price="₹ 599" rating="9.6/10" image={anime1} show={true}/>
      <Course name="DataAnalysis" para="Full course of Dataanalysis" price="₹ 999" image={anime2} show={true}/>
      <Course name="CyberSecurity" para="All about Cybersecurity" price="₹ 999" image={anime3} show={true}/>
    </>
  )
}

export default App
