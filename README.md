# Weather App

A sleek, responsive weather application that allows users to search for current temperature data in any city. Built using HTML, CSS, and JavaScript, with data provided by the [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api).

## Features

- Search for weather by city name  
- Displays current, min, and max temperatures  
- Loading spinner while data is being fetched  
- Error feedback for invalid locations  
- Responsive design for mobile and desktop  
- Clean UX with subtle animations and user-friendly layout  

## Tech Stack

- HTML/CSS/JavaScript  
- Visual Crossing API  
- Optional: Dynamic `import()` logic for weather icons (currently emoji-based)

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/DamianSwarts/weather-app.git
   cd weather-app
   ```

2. Open index.html in your browser (no build tools required).

If you want to host it live, GitHub Pages is already configured.

## Customization
To replace the emoji icons with images, add PNGs to an icons/ folder and uncomment the dynamic import() block in script.js.

To switch temperature units from metric to imperial, update the unitGroup query param in the fetch URL.

## Learnings
This project helped reinforce:

Fetch API and error handling

Async JavaScript and loading feedback

DOM manipulation and accessibility considerations

Responsive design with flexbox and transitions

## Feedback and Contributions
Have suggestions or want to make improvements? Fork this repo and open a pull request — all contributions are welcome.