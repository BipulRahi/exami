import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAuditLog extends Document {
  testId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  type: "TAB_SWITCH" | "FOCUS_LOST" | "FACE_MISSING" | "MULTI_FACE" | "AUDIO";
  value: number;
  ts: Date;
  meta?: Record<string, any>;
}

const AuditLogSchema: Schema<IAuditLog> = new Schema({
  testId: { type: Schema.Types.ObjectId, ref: "Test", required: true },
  studentId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  type: { type: String, enum: ["TAB_SWITCH","FOCUS_LOST","FACE_MISSING","MULTI_FACE","AUDIO"], required: true },
  value: { type: Number, default: 0 },
  ts: { type: Date, default: Date.now },
  meta: { type: Object, default: {} }
}, { timestamps: true });

const AuditLog: Model<IAuditLog> = mongoose.models.AuditLog || mongoose.model("AuditLog", AuditLogSchema);
export default AuditLog;
