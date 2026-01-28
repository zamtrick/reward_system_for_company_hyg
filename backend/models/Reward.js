import mongoose from "mongoose";

const rewardSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    points_change: {
      type: Number,
      required: true, // +10 or -5
    },
    reason: {
      type: String,
      required: true, // "Task Completed", "Penalty"
    },

    type: {
      type: String,
      enum: ["earn", "redeem", "penalty"],
      required: true,
    },
  },
  { timestamps: true },
);

const Reward = mongoose.model("Reward", rewardSchema);
export default Reward;
