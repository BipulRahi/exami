import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
  role: "student" | "teacher" | "admin";
  name: string;
  email:string;
  password:string;
  faceIds: string[];
  meta: Record<string, any>;
}

const UserSchema: Schema<IUser> = new Schema({
  role: { type: String, enum: ["student", "teacher", "admin"], required: true },
  email: { type: String, required: true },
  password: { type: String },
  name: { type: String },
  faceIds: [{ type: String }],
  meta: { type: Object, default: {} },
}, { timestamps: true });

const User: Model<IUser> = mongoose.models?.User || mongoose.model("User", UserSchema);
export default User;
