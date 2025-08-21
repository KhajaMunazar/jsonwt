import jwt from "jsonwebtoken";

const secretKey = "12345";

function decryptData() {
  try {
    let token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoia2hhamEgbXVuYXphciIsImFnZSI6MjEsImlhdCI6MTc1NTc4ODg0MCwiZXhwIjoxNzU1Nzg5NDQwfQ.GnAsCHswmEcYNGOz4mpb1VAOzzoavXG-X8kguDDT3_A"
  const decoded = jwt.verify(token, secretKey);
  console.log("Decrypted Data:", decoded);
  } catch (err) {
    console.log("Invalid or expired token:", err.message);
  }
}
decryptData();