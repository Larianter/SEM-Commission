API DOCUMENTATION

Overview
This API allows users to submit price reports for scanned products and compare those prices with nearby store prices. The API is built using Node.js, Express, MikroORM, and SQLite. All requests and responses use JSON format.

Base URL
https://localhost:8443/api/v1

Note: The API uses HTTPS with a self-signed certificate. Clients may need to accept the certificate warning.

--------------------------------------------------

ENDPOINT: Create Price Report

Method: POST
Path: /price-reports

Description:
Creates a new price report for a scanned product.

Request Body:
{
  "barcodeType": "EAN13",
  "gtin": 1234567890123,
  "price": 299,
  "latitude": 60.1699,
  "longitude": 24.9384
}

Fields:
barcodeType (string, required) – Type of barcode
gtin (number, required) – Global Trade Item Number
price (number, required) – Scanned product price
latitude (number, required) – User latitude
longitude (number, required) – User longitude

Success Response (201):
{
  "id": 1
}

Error Response (400):
{
  "error": "Missing required fields"
}

--------------------------------------------------

Example REST Client Test

POST https://localhost:8443/api/v1/price-reports
Content-Type: application/json

{
  "barcodeType": "EAN-13",
  "gtin": 1234567890123,
  "price": 20000,
  "latitude": 60.4518,
  "longitude": 22.2666
}

--------------------------------------------------
ENDPOINT: Compare Nearby Prices

Method: POST
Path: /price-reports/compare

Description:
Compares the scanned product price with nearby store prices within a given radius.

Request Body:
{
  "gtin": 1234567890123,
  "price": 299,
  "latitude": 60.1699,
  "longitude": 24.9384,
  "radiusKm": 5
}

Fields:
gtin (number, required) – Product GTIN
price (number, required) – User scanned price
latitude (number, required) – User latitude
longitude (number, required) – User longitude
radiusKm (number, required) – Search radius in kilometers

Success Response (200):
{
  "results": [
    {
      "price": 249,
      "store": Lidl,
      "distanceKm": 1.2,
      "label": "inexpensive"
    },
    {
      "price": 319,
      "store": Tokmanni,
      "distanceKm": 3.8,
      "label": "expensive"
    }
  ]
}

Response Fields:
price – Final product price after reductions
Store - The name of the store where this data was found
distanceKm – Distance to the store in kilometers
label – Price comparison label

Possible label values:
very inexpensive
inexpensive
average
expensive
very expensive

--------------------------------------------------

Price Comparison Logic
Prices are compared against the user’s scanned price. Cheaper prices are labeled as inexpensive, while more expensive prices are labeled as expensive.

--------------------------------------------------

Error Handling
400 – Missing or invalid request data
500 – Internal server error

--------------------------------------------------

Example REST Client Test

POST https://localhost:8443/api/v1/price-reports/compare
Content-Type: application/json

{
  "gtin": 1234567890123,
  "price": 299,
  "latitude": 60.1699,
  "longitude": 24.9384,
  "radiusKm": 5
}

--------------------------------------------------

Notes
The database is reset on server startup (development mode).
All geographic coordinates use decimal degrees.
