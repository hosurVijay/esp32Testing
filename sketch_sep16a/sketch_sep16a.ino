#include <WiFi.h>
#include <HTTPClient.h>

// Replace these with real credentials before running on ESP32
const char* ssid = "Airtel_sudh_6771";
const char* password = "Varad2011";
const char* serverUrl = "http://192.168.1.4:3000/api/v1/testData/data";

void setup() {
  Serial.begin(115200);

  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nConnected to WiFi!");
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;

    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");

    float temperature = random(350, 400) / 10.0; // 35–40°C
    int heartBeat = random(60, 120);             // 60–120 BPM

    String jsonPayload = "{\"temperature\": " + String(temperature, 1) + 
                         ", \"heartBeat\": " + String(heartBeat) + "}";

    int httpResponseCode = http.POST(jsonPayload);

    if (httpResponseCode > 0) {
      Serial.println("Data sent successfully!");
      String response = http.getString();
      Serial.println("Server response: " + response);
    } else {
      Serial.println("Error sending data: " + String(httpResponseCode));
    }

    http.end();
  } else {
    Serial.println("WiFi disconnected. Reconnecting...");
    WiFi.reconnect();
  }

  delay(5000);
}
