# 🗺️ Geoapify Interactive Map Project

An interactive web application that displays a map using Geoapify and allows users to search for locations by address or place name.

## 📋 Features

- **Interactive Map**: Powered by Leaflet.js and Geoapify map tiles
- **Location Search**: Search for any address or place name worldwide
- **Autocomplete**: Real-time search suggestions as you type
- **Detailed Information**: Display comprehensive location details including:
  - Full address
  - Latitude and longitude coordinates
  - Country, city, and postcode
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations
- **Docker Support**: Containerized application for easy deployment

## 🛠️ Technologies Used

- **HTML5**: Structure and semantic markup
- **CSS3**: Styling with modern gradients, animations, and responsive design
- **JavaScript**: Vanilla JS for application logic
- **Leaflet.js**: Interactive map library
- **Geoapify API**: Map tiles and geocoding services
- **Docker**: Containerization with nginx:alpine
- **Nginx**: Web server for serving static files

## 🚀 Getting Started

### Prerequisites

- Docker installed on your system
- Geoapify API key (already configured in the project)

### Installation & Running

1. **Clone or download the project**
   ```bash
   cd geoapify-map-project
   ```

2. **Build the Docker image**
   ```bash
   docker build -t geoapify-map .
   ```

3. **Run the container**
   ```bash
   docker run -p 8080:80 geoapify-map
   ```

4. **Access the application**
   Open your browser and navigate to:
   ```
   http://localhost:8080
   ```

### Running without Docker

If you prefer to run without Docker:

1. Open the `src/index.html` file in a web browser
2. Or use a simple HTTP server:
   ```bash
   cd src
   python -m http.server 8080
   ```

## 📁 Project Structure

```
geoapify-map-project/
├── Dockerfile              # Docker configuration
├── nginx.conf             # Nginx server configuration
├── README.md              # Project documentation
└── src/
    ├── index.html         # Main HTML file
    ├── css/
    │   └── style.css      # Styling and animations
    └── js/
        └── app.js         # Application logic and API integration
```

## 🔑 API Configuration

The Geoapify API key is configured in `src/js/app.js`:

```javascript
const GEOAPIFY_API_KEY = '07ace061f7d84fcea336d6b48b35bed3';
```

To use your own API key:
1. Sign up at [Geoapify](https://www.geoapify.com/)
2. Get your API key
3. Replace the API key in `src/js/app.js`

## 🎨 Features Explained

### Search Functionality
- Type any address or place name in the search box
- Autocomplete suggestions appear as you type (after 3 characters)
- Press Enter or click the Search button to search
- Click on any suggestion to select that location

### Map Interaction
- The map centers on the selected location with a smooth animation
- A marker is placed at the exact coordinates
- Click the marker to see a popup with basic information

### Location Details Panel
- Displays comprehensive information about the selected location
- Includes address, coordinates, country, city, and postcode
- Can be closed using the × button

## 🐳 Docker Details

- **Base Image**: nginx:alpine (lightweight, ~5MB)
- **Exposed Port**: 80
- **Serving Directory**: /usr/share/nginx/html
- **Features**:
  - Gzip compression for faster loading
  - Static asset caching
  - Security headers
  - Custom error pages

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers (1400px and above)
- Tablets (768px - 1399px)
- Mobile phones (below 768px)

## 🔒 Security Features

- X-Frame-Options: Prevents clickjacking
- X-Content-Type-Options: Prevents MIME-type sniffing
- X-XSS-Protection: Enables XSS filter

## 🎯 Performance Optimizations

- CSS and JavaScript minification ready
- Gzip compression enabled
- Static asset caching (1 year)
- Debounced search input (300ms)
- Lazy loading of search results

## 📄 License

This project was created as an educational demonstration.

## 👨‍💻 Author

**Project created by Nguyễn Hoàng Hưng – MSSV: 28219205334**

## 🤝 Contributing

This is an educational project, but suggestions and improvements are welcome!

## 📞 Support

For issues or questions about Geoapify API:
- Visit [Geoapify Documentation](https://www.geoapify.com/docs)
- Check [Leaflet.js Documentation](https://leafletjs.com/reference.html)

## 🔄 Version History

- **v1.0.0** (2026-01-09): Initial release
  - Interactive map with Geoapify integration
  - Location search with autocomplete
  - Detailed location information display
  - Docker support with Nginx
  - Responsive design

---

Enjoy exploring the world with Geoapify Interactive Map! 🌍
