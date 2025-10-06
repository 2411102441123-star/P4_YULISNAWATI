
// Simulasi data cuaca
const weatherData = {
  "Jakarta": { temperature: 30, condition: "Cerah" },
  "Bandung": { temperature: 25, condition: "Hujan Ringan" },
  "Surabaya": { temperature: 33, condition: "Panas Terik" },
  "Samarinda": { temperature: 28, condition: "Mendung" },
  "Medan": { temperature: 31, condition: "Berawan" },
};

function showWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const data = weatherData[city];

  if (data) {
    console.log('Cuaca di {Samarinda}:');
    console.log('Suhu: {28}°C');
    console.log('Kondisi: {mendung}');
  } else {
    console.log('Data cuaca untuk kota "{Samarinda)" tidak ditemukan.');
  }
}