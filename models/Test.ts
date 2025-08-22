import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITest extends Document {
 title: string;
  subject: string;
  description?: string;
  duration: number;
  totalMarks: number;
  instructions?: string;
  scheduledDate: Date;
  scheduledTime?: string;
  startTime: Date;
  endTime: Date;
  cheatingDetection: boolean;
  randomizeQuestions: boolean;
  showResults: boolean;
  allowRetake: boolean;
  settings: {
    negMarking?: boolean;
    shuffle?: boolean;
    allowReview?: boolean;
  };
  teacherId: mongoose.Types.ObjectId;

}

const TestSchema: Schema<ITest> = new Schema({
   title: { type: String, required: true },
    subject: { type: String, required: true },
    description: { type: String },
    duration: { type: Number, required: true }, // in minutes
    totalMarks: { type: Number, required: true },
    instructions: { type: String },

    scheduledDate: { type: Date, required: true },
    scheduledTime: { type: String }, // optional if you want separate time
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },

    cheatingDetection: { type: Boolean, default: false },
    randomizeQuestions: { type: Boolean, default: false },
    showResults: { type: Boolean, default: true },
    allowRetake: { type: Boolean, default: false },

    settings: {
      negMarking: { type: Boolean, default: false },
      shuffle: { type: Boolean, default: false },
      allowReview: { type: Boolean, default: true },
    },

    teacherId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true });

const Test: Model<ITest> = mongoose.models.Test || mongoose.model("Test", TestSchema);
export default Test;
