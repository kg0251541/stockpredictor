import yfinance as yf
import numpy as np
from sklearn.linear_model import LinearRegression

def predict_stock(stock):
    df = yf.download(stock, period="6mo")

    X = np.array(range(len(df))).reshape(-1,1)
    y = df['Close'].values

    model = LinearRegression()
    model.fit(X, y)

    future = np.array(range(len(df), len(df)+7)).reshape(-1,1)
    preds = model.predict(future)

    signal = "BUY" if preds[-1] > y[-1] else "SELL"

    result = []

    for i in range(len(df)):
        result.append({
            "date": str(df.index[i])[:10],
            "price": float(df['Close'].iloc[i]),
            "volume": int(df['Volume'].iloc[i])
        })

    return {
        "data": result,
        "signal": signal
    }