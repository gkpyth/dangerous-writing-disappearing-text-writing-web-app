# Dangerous Writing

A web-based writing app that deletes everything if you stop typing. Built with Flask, JavaScript, HTML, and CSS.

## Features
- Full-screen distraction-free writing area
- 5-second inactivity timer — stop typing and lose everything
- Progressive warning system (red vignette + text blur)
- "You failed" screen with try again option
- Live word counter
- Dark/light mode toggle


## Requirements
- Python 3
- Flask

## Installation
```
pip install -r requirements.txt
```

## How to Run
```
python app.py
```

## How to Use
- Start typing — the timer begins on your first keystroke
- Keep typing to stay alive
- If you stop for more than 5 seconds, all your text is deleted
- Watch the screen edges for the red vignette warning
- Click **Try Again** to start over after failing

## Project Structure
```
dangerous-writing/
├── app.py              # Flask app entry point
├── requirements.txt    # Python dependencies
├── templates/
│   └── index.html      # Main page template
├── static/
│   ├── css/
│   │   └── style.css   # Styling and animations
│   └── js/
│       └── script.js   # Timer, vignette, and deletion logic
└── .gitignore
```

## Limitations
- No save/export functionality (by design)
- Single-session only (no persistence)

## Author
Ghaleb Khadra