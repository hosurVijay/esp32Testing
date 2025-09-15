import { EspData } from "../Models/espData.models.js";

const testData = async (req, res) => {
  try {
    const { temperature, heartBeat } = req.body;

    if (temperature == null || heartBeat == null) {
      throw new Error("Both fields are required");
    }

    const data = await EspData.findOneAndUpdate(
      {},
      { temperature, heartBeat },
      { new: true, upsert: true }
    );

    if (!data) {
      throw new Error("something went wong while uploading the data!");
    }

    res.status(201).json({ message: "Success", data: data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { testData };
