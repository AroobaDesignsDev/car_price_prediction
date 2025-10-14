// script.js — handles form, validation, mapping to model features, and POST to Flask API

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('predict-form');
  const resultPanel = document.getElementById('result');
  const resultText = document.getElementById('result-text');
  const resultValue = document.getElementById('result-value');
  const resultDetails = document.getElementById('result-details');
  const predictBtn = document.getElementById('predict-btn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    predictBtn.disabled = true;
    predictBtn.textContent = 'Predicting...';

    try {
      // Read values
      const year = Number(document.getElementById('year').value);
      const presentPrice = Number(document.getElementById('present_price').value);
      const drivenKms = Number(document.getElementById('driven_kms').value);
      const owner = Number(document.getElementById('owner').value);

      const fuel = document.getElementById('fuel_type').value; // Petrol / Diesel / CNG
      const sellingType = document.getElementById('selling_type').value; // Dealer / Individual
      const transmission = document.getElementById('transmission').value; // Manual / Automatic

      // --- Map categorical to model's expected 8 features:
      // Order expected by model:
      // ['Year', 'Present_Price', 'Driven_kms', 'Owner',
      //  'Fuel_Type_Diesel', 'Fuel_Type_Petrol',
      //  'Selling_type_Individual', 'Transmission_Manual']

      const fuel_petrol = (fuel === 'Petrol') ? 1 : 0;
      const fuel_diesel = (fuel === 'Diesel') ? 1 : 0;
      const selling_individual = (sellingType === 'Individual') ? 1 : 0;
      const transmission_manual = (transmission === 'Manual') ? 1 : 0;

      // Build payload matching that exact order
      const payload = {
        Year: year,
        Present_Price: presentPrice,
        Driven_kms: drivenKms,
        Owner: owner,
        Fuel_Type_Diesel: fuel_diesel,
        Fuel_Type_Petrol: fuel_petrol,
        Selling_type_Individual: selling_individual,
        Transmission_Manual: transmission_manual
      };

      // Call Flask API — adjust URL if your Flask server runs on different host/port
      const resp = await fetch('/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!resp.ok) {
        const text = await resp.text();
        throw new Error(`Server error: ${resp.status} ${text}`);
      }

      const data = await resp.json();
      const price = data.predicted_price ?? data.prediction ?? null;

      if (price === null) throw new Error('Prediction not returned (invalid response)');

      // Show result
      resultPanel.hidden = false;
      resultValue.textContent = `${Number(price).toFixed(2)} Lakhs`;
      resultDetails.textContent = `Model output — inputs used: Year ${year}, ${drivenKms} km, ${fuel}, ${transmission}`;
      resultText.textContent = 'Estimated Selling Price';
      window.scrollTo({ top: resultPanel.offsetTop - 20, behavior: 'smooth' });

    } catch (err) {
      resultPanel.hidden = false;
      resultText.textContent = 'Error';
      resultValue.textContent = '—';
      resultDetails.textContent = String(err);
      console.error(err);
    } finally {
      predictBtn.disabled = false;
      predictBtn.textContent = 'Predict Price';
    }
  });
});
