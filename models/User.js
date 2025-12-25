import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: String,
    rollNo: String,
    pid: String,
    program: String,
    semester: Number,
});

export default mongoose.model("User", userSchema);
