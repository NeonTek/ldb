import mongoose from "mongoose";

const MatchSchema = new mongoose.Schema({
  league: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "League",
    required: true,
  },
  home: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
  away: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
  date: { type: Date },
  leg: { type: Number, default: 1 },
  played: { type: Boolean, default: false },
  result: {
    homeGoals: { type: Number, default: null },
    awayGoals: { type: Number, default: null },
  },
});

export default mongoose.models.Match || mongoose.model("Match", MatchSchema);
