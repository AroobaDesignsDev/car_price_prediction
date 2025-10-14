from flask import Flask, render_template, request, jsonify
import pickle
import numpy as np

app = Flask(__name__)

# Load the trained model
model = pickle.load(open('random_forest_model.pkl', 'rb'))

@app.route('/')
def home():
    return render_template('index.html')   # <-- must match file in templates/

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    features = np.array([
        data['Year'],
        data['Present_Price'],
        data['Driven_kms'],
        data['Owner'],
        data['Fuel_Type_Diesel'],
        data['Fuel_Type_Petrol'],
        data['Selling_type_Individual'],
        data['Transmission_Manual']
    ]).reshape(1, -1)
    
    prediction = model.predict(features)[0]
    return jsonify({'prediction': round(prediction, 2)})

if __name__ == '__main__':
    app.run(debug=True)
