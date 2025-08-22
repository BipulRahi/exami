import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAttemptAnswer {
  questionId: string;
  selected: any;
  markedForReview?: boolean;
  ts: Date;
}

export interface ICheatSignals {
  tabSwitches?: number;
  focusLostMs?: number;
  multiFaces?: number;
}

export interface IAttempt extends Document {
  studentId: mongoose.Types.ObjectId;
  testId: mongoose.Types.ObjectId;
  status: "in_progress" | "submitted" | "disqualified";
  answers: IAttemptAnswer[];
  cheatSignals: ICheatSignals;
  obtainedMarks:number;
  percentage:number;
}

const AttemptSchema: Schema<IAttempt> = new Schema({
  studentId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  testId: { type: Schema.Types.ObjectId, ref: "Test", required: true },
  status: { type: String, enum: ["in_progress", "submitted", "disqualified"], default: "in_progress" },
  answers: [{
    questionId: { type: Schema.Types.ObjectId, ref: "Question" },
    selected: Schema.Types.Mixed,
    markedForReview: { type: Boolean, default: false },
    ts: { type: Date, default: Date.now },
  marks: { type: Number, default: 1 },
  }],
  cheatSignals: {
    tabSwitches: { type: Number, default: 0 },
    focusLostMs: { type: Number, default: 0 },
    multiFaces: { type: Number, default: 0 }
  },
  obtainedMarks:{type:Number},
  percentage:{type:Number}
}, { timestamps: true });

const Attempt: Model<IAttempt> = mongoose.models.Attempt || mongoose.model("Attempt", AttemptSchema);
export default Attempt;
