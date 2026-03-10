# 🌦 Weather Dashboard

A simple and responsive **Weather Dashboard Web Application** that displays **current weather conditions and a 5-day forecast** for any city using the **OpenWeatherMap API**.

This project also supports **GPS-based weather detection**, allowing users to view weather data for their **current location**.

---

## 🚀 Live Demo

After deployment on GitHub Pages, the app will be available at:

```
https://yourusername.github.io/weather-app
```

---

## 📌 Features

* 🌍 Search weather by city name
* 📍 Get weather using **current GPS location**
* 🌡 Display **current temperature, humidity, and wind speed**
* 📅 Show **5-day weather forecast**
* ☁ Weather icons from OpenWeatherMap
* 🎨 Modern responsive UI
* ⚡ Real-time data from Weather API

---

## 🛠 Technologies Used

* **HTML5**
* **CSS3**
* **JavaScript (ES6)**
* **OpenWeatherMap API**
* **Geolocation API**
* **GitHub Pages (Deployment)**

---

## 📂 Project Structure

```
weather-app
│
├── index.html      # Main UI structure
├── style.css       # Styling and layout
└── script.js       # Weather API logic
```

---

## ⚙ How It Works

1. User enters a **city name**.
2. JavaScript sends a **request to OpenWeatherMap API**.
3. The API returns **JSON weather data**.
4. The application extracts:

   * temperature
   * humidity
   * wind speed
   * weather condition
5. The UI updates dynamically with the weather information.

---

## 🌐 API Used

OpenWeatherMap API

Example request:

```
https://api.openweathermap.org/data/2.5/weather?q=city&appid=API_KEY&units=metric
```

Forecast request:

```
https://api.openweathermap.org/data/2.5/forecast?q=city&appid=API_KEY&units=metric
```

---

## 📍 Current Location Feature

The app uses the **Geolocation API** to detect the user's location.

```javascript
navigator.geolocation.getCurrentPosition()
```

This allows the app to automatically fetch weather data based on **latitude and longitude**.

---

## ▶ How to Run Locally

1. Clone the repository

```
git clone https://github.com/yourusername/weather-app.git
```

2. Open the project folder

3. Run the application by opening:

```
index.html
```

in your browser.

---

## 🚀 Deployment (GitHub Pages)

1. Push project to GitHub
2. Go to **Repository Settings**
3. Open **Pages**
4. Select:

```
Branch: main
Folder: /root
```

5. Save

Your site will be live at:

```
https://yourusername.github.io/weather-app
```

---

## 🔒 Note

The API key is included for demonstration purposes.
In production applications, API keys should be stored securely using **environment variables or backend servers**.

---

## 📈 Future Improvements

* 🌤 Animated weather backgrounds
* 📊 Temperature charts
* ⚡ Loading animation
* ❌ Better error handling
* 📱 Fully responsive mobile UI

---

## 👨‍💻 Author

**Prakhyat Singh**

---

⭐ If you found this project helpful, feel free to **star the repository**!
