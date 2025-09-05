document.getElementById("symptomForm").addEventListener("submit", function(e) {
    e.preventDefault();
  
    const form = e.target;
    const fever = form.fever.value;
    const cough = form.cough.value;
    const headache = form.headache.value;
    const breath = form.breath.value;
  
    let diagnosis = "Unable to diagnose. Please consult a doctor.";
  
    // Rule-based logic (Expert System)
    if (fever === "yes" && cough === "yes" && breath === "yes") {
      diagnosis = "Possible COVID-19. Recommend testing and isolation.";
    } else if (fever === "yes" && headache === "yes" && cough === "no") {
      diagnosis = "Possible Dengue or Viral Fever. Hydration and rest recommended.";
    } else if (cough === "yes" && breath === "yes" && fever === "no") {
      diagnosis = "Possible Asthma or Bronchitis. Consult a pulmonologist.";
    } else if (headache === "yes" && fever === "no" && cough === "no") {
      diagnosis = "Mild headache. Rest and hydration advised.";
    }
  
    document.getElementById("diagnosis").innerText = diagnosis;
  });