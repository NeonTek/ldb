import mongoose from "mongoose";

const LeagueSchema = new mongoose.Schema({
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.League || mongoose.model("League", LeagueSchema);
