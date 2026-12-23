const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

// MongoDB Schema
const scenarioSchema = new mongoose.Schema({
  name: { type: String, required: true },
  users: { type: Number, required: true },
  storage: { type: Number, required: true }
}, { timestamps: true });

const Scenario = mongoose.model("Scenario", scenarioSchema);

// Health Check
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "CloudWise API is running"
  });
});

// Cost Estimation API
app.post("/api/estimate", (req, res) => {
  try {
    const { users, storageGB, dataOutGB } = req.body;

    const userCount = Number(users);
    const storage = Number(storageGB);
    const transfer = Number(dataOutGB);

    if (
      !Number.isFinite(userCount) ||
      !Number.isFinite(storage) ||
      !Number.isFinite(transfer) ||
      userCount < 1 ||
      storage < 0 ||
      transfer < 0
    ) {
      return res.status(400).json({
        error: "Please enter valid workload details"
      });
    }

    // Assumption: 100 users = 1 request per second
    const requestsPerSecond = userCount / 100;

    // Find the lowest-cost IaaS VM option
    const vmOptions = [
      { name: "Small", capacity: 100, rate: 4 },
      { name: "Medium", capacity: 200, rate: 8 },
      { name: "Large", capacity: 400, rate: 16 }
    ];

    const vmCosts = vmOptions.map((vm) => {
      const instances = Math.max(
        1,
        Math.ceil(requestsPerSecond / (vm.capacity * 0.7))
      );

      return {
        instances,
        compute: instances * vm.rate * 720
      };
    });

    const cheapestVM = vmCosts.reduce((best, current) =>
      current.compute < best.compute ? current : best
    );

    const storageCost = storage * 2;
    const transferCost = transfer * 5;

    const onDemandCompute = cheapestVM.compute;
    const reservedCompute = onDemandCompute * 0.6;

    const paasInstances = Math.max(
      1,
      Math.ceil(requestsPerSecond / (150 * 0.7))
    );

    const paasCompute = paasInstances * 6 * 720;
    const saasCompute = userCount * 150;
    const onPremCompute = 240000 / 36 + 3000;

    const breakdown = [
      {
        name: "On-Demand IaaS",
        compute: onDemandCompute,
        storage: storageCost,
        transfer: transferCost,
        total: onDemandCompute + storageCost + transferCost
      },
      {
        name: "Reserved IaaS",
        compute: reservedCompute,
        storage: storageCost,
        transfer: transferCost,
        total: reservedCompute + storageCost + transferCost
      },
      {
        name: "PaaS",
        compute: paasCompute,
        storage: storageCost,
        transfer: transferCost,
        total: paasCompute + storageCost + transferCost
      },
      {
        name: "SaaS",
        compute: saasCompute,
        storage: 0,
        transfer: 0,
        total: saasCompute
      },
      {
        name: "On-Premises",
        compute: onPremCompute,
        storage: storageCost,
        transfer: transferCost,
        total: onPremCompute + storageCost + transferCost
      }
    ];

    res.json({
      success: true,
      assumption: "100 users = 1 request per second",
      breakdown
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Save Scenario
app.post("/api/scenarios", async (req, res) => {
  try {
    const { name, users, storage } = req.body;

    if (
      !name?.trim() ||
      !Number.isFinite(Number(users)) ||
      !Number.isFinite(Number(storage)) ||
      Number(users) < 1 ||
      Number(storage) < 0
    ) {
      return res.status(400).json({
        error: "Invalid scenario data"
      });
    }

    const scenario = await Scenario.create({
      name: name.trim(),
      users: Number(users),
      storage: Number(storage)
    });

    res.status(201).json({
      success: true,
      scenario
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get All Scenarios
app.get("/api/scenarios", async (req, res) => {
  try {
    const scenarios = await Scenario.find().sort({ createdAt: -1 });
    res.json(scenarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Single Scenario
app.get("/api/scenarios/:id", async (req, res) => {
  try {
    const scenario = await Scenario.findById(req.params.id);

    if (!scenario) {
      return res.status(404).json({
        error: "Scenario not found"
      });
    }

    res.json(scenario);

  } catch (error) {
    res.status(400).json({
      error: "Invalid scenario ID"
    });
  }
});

// Delete Scenario
app.delete("/api/scenarios/:id", async (req, res) => {
  try {
    const deleted = await Scenario.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        error: "Scenario not found"
      });
    }

    res.json({
      success: true,
      message: "Scenario deleted"
    });

  } catch (error) {
    res.status(400).json({
      error: "Invalid scenario ID"
    });
  }
});

// Start Server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`CloudWise API running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB Connection Failed:", error.message);
  });