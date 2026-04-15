from flask import Flask, render_template
from datetime import datetime

current_year = datetime.now().year

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html", current_year=current_year)

@app.route("/write")
def write():
    return render_template("write.html", current_year=current_year)

if __name__ == "__main__":
    app.run(debug=True)
