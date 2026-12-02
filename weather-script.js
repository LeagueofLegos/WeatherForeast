document.addEventListener('DOMContentLoaded', function() {
    const cityInput = document.getElementById('cityInput');
    const searchButton = document.getElementById('searchButton');
    const loadingMessage = document.getElementById('loadingMessage');
    const errorMessage = document.getElementById('errorMessage');
    const weatherDisplay = document.getElementById('weatherDisplay');

    const API_KEY = 'a77a9704a354a8d1e9f63c0f62126e48';
    const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

    console.log('Weather app initialized');
})