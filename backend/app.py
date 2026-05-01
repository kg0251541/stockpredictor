from flask import Flask, request, jsonify
from model import predict_stock

app = Flask(__name__)

@app.route("/predict")
def predict():
    stock = request.args.get("stock")
    result = predict_stock(stock)
    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)