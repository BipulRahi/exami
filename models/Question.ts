import mongoose, { Schema, Document, Model } from "mongoose";

export interface IQuestion extends Document {
  testId: mongoose.Types.ObjectId;
  type: "mcq" | "msq" | "num" | "text";
  text: string;
  options?: string[];
  answerKey?: string;
  reason?: string;
  marks: number;
}

const QuestionSchema: Schema<IQuestion> = new Schema({
  testId: { type: Schema.Types.ObjectId, ref: "Test", required: true },
  type: { type: String, enum: ["mcq", "single", "coding", "text"], required: true },
  text: { type: String, required: true },
  options: [{ type: String }],
  answerKey: { type: String },
  reason: { type: String },
  marks: { type: Number, default: 1 },
}, { timestamps: true }); 

const Question: Model<IQuestion> = mongoose.models.Question || mongoose.model("Question", QuestionSchema);
export default Question;
