import { useState } from "react";
function Jobs({list}){
      const [isApplied, setIsApplied] = useState(false);
    const textApply = isApplied ? "Aplicado" : "Aplicar"; 
    const applyButtonClass = isApplied ? "is-applied" : "";
    const isAppliedText = isApplied? 'si': 'no';

     function handleApply(){                   
      setIsApplied(!isApplied);
    }
   return list.map((job,index) => {
    
   
      return (
        <article className="job-listing-card"
        id={index}
         key={index}
         data-modalidad={job.data.modalidad}
         data-nivel={job.data.nivel}
         data-tecnologia={job.data.technology}
      >
        <div>
          <h3>{job.title} {index}</h3>
          <small>{job.company} | {job.ubicacion} | He aplicado? {isAppliedText}</small>
          <p>{job.description}</p>
        </div>
        <button disabled= {isApplied} onClick={handleApply} className={`button-apply-job ${applyButtonClass}`}>{textApply}</button>
        </article>
      )
    })
  }

  export default Jobs;