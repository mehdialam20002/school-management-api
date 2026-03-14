# School Management API

A Node.js API built with **Express.js** and **MySQL** to manage school data.

The API allows users to:
- Add new schools
- Retrieve schools sorted by proximity to a given location

---

# Live API

Base URL

https://school-api-t10e.onrender.com/api


---

# Tech Stack

- Node.js
- Express.js
- MySQL
- Render (API Hosting)
- FreeSQLDatabase (MySQL Hosting)
- Postman (API Testing)

---

# Database

MySQL database hosted on:

FreeSQLDatabase.com

Table structure:

| Field | Type |
|------|------|
| id | INT (Primary Key, Auto Increment) |
| name | VARCHAR |
| address | VARCHAR |
| latitude | FLOAT |
| longitude | FLOAT |

SQL used:

```sql
CREATE TABLE schools (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(255),
 address VARCHAR(255),
 latitude FLOAT,
 longitude FLOAT
);
API Endpoints
Add School
Endpoint

POST /api/addSchool


Example Request

{
 "name": "St Xavier School",
 "address": "Patna",
 "latitude": 25.5941,
 "longitude": 85.1376
}
List Schools
Endpoint

GET /api/listSchools


Example Request

/api/listSchools?latitude=28.6&longitude=77.27
Returns schools sorted by distance from the user location.

Running Locally
Clone repository

https://github.com/mehdialam20002/school-management-api.git
Install dependencies

npm install
Create .env file

DB_HOST=sql12.freesqldatabase.com
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=your_database
DB_PORT=3306
PORT=5000
Start server

npm run dev



Import the Postman collection file

School Management API.postman_collection.json



Author
Mehdi Alam