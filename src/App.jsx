import { useEffect, useState } from "react";
import Jobs from "./assets/components/Jobs.jsx";
import Header from "./assets/components/Header.jsx";
import  Footer  from "./assets/components/Footer.jsx";
import Pagination from "./assets/components/Pagination.jsx";
import Form from "./assets/components/Form.jsx";

function App() {
  
  const [jobsList, setJobsList] = useState([]);

  useEffect(() => {
    fetch('/jobs.json')
      .then(response => response.json())
      .then(data => setJobsList(data))
      .catch(error => console.error('Error fetching jobs:', error));
  }, []);


  return (
    <>
     <Header />
      <main>
    <section className="jobs-search">
      <h1>Encuentra tu próximo trabajo</h1>
      <p>Explora miles de oportunidades en el sector tecnológico.</p>

      <Form />
      <span id="filter-selected-value"></span>
    </section>

    <section>
      <h2>Resultados de búsqueda</h2>
       <div className="jobs-listings">
        <Jobs list={jobsList}/>
      </div>
      <div className="jobs-listings">

      </div>
    </section>
    <Pagination />
  </main>
  <Footer />
    </>
  )
}

export default App
