# 🚗 Car Price Prediction Web App  

[![Python](https://img.shields.io/badge/Python-3.8%2B-blue)](https://www.python.org/)  
[![Flask](https://img.shields.io/badge/Flask-Framework-black)](https://flask.palletsprojects.com/)  
[![Machine Learning](https://img.shields.io/badge/Machine%20Learning-Random%20Forest-green)]()  
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)  

---

## 🧩 Overview

This is an interactive **Car Price Prediction Web Application** built using **Machine Learning** and **Flask**.  
It allows users to input car details like model year, fuel type, transmission, and other attributes to predict the **selling price** of the car in real time.  

The machine learning model is trained using a **Random Forest Regressor** and achieves high accuracy, providing reliable predictions with a user-friendly web interface styled with **HTML, CSS (gradient UI)**, and **JavaScript**.

---

## 🧠 Model Summary

- **Algorithm Used:** Random Forest Regressor  
- **Performance:**  
  - R² Score: `0.9643`  
  - MAE: `0.5971`  
- **Features Used:**  

['Year', 'Present_Price', 'Driven_kms', 'Owner',
'Fuel_Type_Diesel', 'Fuel_Type_Petrol',
'Selling_type_Individual', 'Transmission_Manual']


---

## 🌟 Features

✅ Predicts car resale value using trained ML model  
✅ Clean and attractive gradient UI design  
✅ Dropdown menus for easy input selection  
✅ Real-time predictions with Flask backend  
✅ Responsive and lightweight web structure  

---

## 🗂️ Project Structure
```
car_price_prediction/
│
├── app.py # Flask backend for prediction
├── car_price_prediction.ipynb # Model training notebook
├── random_forest_model.pkl # Trained model file
├── requirements.txt # Python dependencies
│
├── templates/
│ └── index.html # Frontend HTML file
│
├── static/
│ ├── style.css # Styling (gradient theme)
│ ├── script.js # JavaScript logic
│ └── car_image.png # Car background image (replace with your image)
│
└── README.md # Project documentation
```

## ⚙️ Installation Guide

Follow these steps to run the project locally 👇  

### Step 1 — Clone the Repository

git clone https://github.com/AroobaDesignsDev/car_price_prediction.git
cd car_price_prediction

### Step 2 — Create Virtual Environment (Recommended)

python -m venv venv

### Step 3 — Install Dependencies

pip install -r requirements.txt

### Step 4 — Run the Flask App

python app.py

### Step 5 — Open in Browser


# 📊 Sample Prediction

Example Input:

Feature	Value
| Feature       | Value  |
| ------------- | ------ |
| Year          | 2018   |
| Present Price | 10.5   |
| Driven Kms    | 45000  |
| Owner         | 1      |
| Fuel Type     | Petrol |
| Transmission  | Manual |

Predicted Price: ₹ 7.83 Lakhs

### 🧾 Requirements
Flask
pandas
numpy
scikit-learn

### 📸 Preview
<img width="944" height="431" alt="car_project" src="https://github.com/user-attachments/assets/dd4df98d-495b-4a97-83a6-82d5bbab06eb" />

### 👩‍💻 Author

# Arooba Shahzad
## 💼 Data Science & UI/UX Enthusiast
📧 aroobashahazad@gmail.com

🔗 GitHub — AroobaDesignsDev
