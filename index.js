const express = require("express");
const ip = require('ip')

const app = express();

app.get("/ping", async (req, res) => {
  try {
   

    return res.status(200).json({
      success: true,
      message: "server is up",
      ip: ip.address(),
    });
  } catch (error) {
    console.log(error);
  }
});

app.listen(3000, () => {
  console.log("server is running on 3000");
});
