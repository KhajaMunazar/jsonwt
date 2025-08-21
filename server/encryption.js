import jwt from "jsonwebtoken";

const secretKey = "12345";

function encryptData() {
  const data = { name: "khaja munazar", age: 21};
  const token = jwt.sign(data, secretKey, { expiresIn: "10m"});
    console.log("Emcrypted Token:", token);
    return token;
}

encryptData();