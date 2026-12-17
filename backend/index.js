
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Server health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "TravelMate AI Backend is running!"
  });
});

// Travel planning API
app.post("/api/plan", (req, res) => {
  try {
    const {
      from,
      destination,
      date,
      budget,
      transport
    } = req.body;

    // Validate required fields
    if (!from || !destination || !date || !budget || !transport) {
      return res.status(400).json({
        success: false,
        message: "Please provide all travel details."
      });
    }

    if (from.trim().toLowerCase() === destination.trim().toLowerCase()) {
      return res.status(400).json({
        success: false,
        message: "Starting location and destination cannot be the same."
      });
    }

    if (!Number.isFinite(Number(budget)) || Number(budget) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid budget."
      });
    }

    const validTransport = ["All", "Train", "Bus", "Flight"];

    if (!validTransport.includes(transport)) {
      return res.status(400).json({
        success: false,
        message: "Invalid transport selection."
      });
    }

    const travelPlan = {
      from: from.trim(),
      destination: destination.trim(),
      date,
      budget: Number(budget),
      transport,
      status: "Request received"
    };

    res.status(200).json({
      success: true,
      message: "Your travel request has been received successfully!",
      plan: travelPlan,
      nextStep: "Transport search integration is the next development stage."
    });

  } catch (error) {
    console.error("Travel planning error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again."
    });
  }
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found."
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`TravelMate AI server running at http://localhost:${PORT}`);
});
