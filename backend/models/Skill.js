import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true }, // e.g. 'Frontend', 'Backend', 'DevOps & Tools'
  percentage: { type: Number, required: true, min: 0, max: 100 },
  iconName: { type: String },
}, { timestamps: true });

export default mongoose.models.Skill || mongoose.model('Skill', skillSchema);
