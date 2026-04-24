require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// For now, no strict mongodb dependency, just try to connect if URI is present
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));
} else {
  console.log('No MONGODB_URI provided in .env, skipping MongoDB connection.');
}

const AssessmentSchema = new mongoose.Schema({
  user: {
    name: String,
    age: String,
    dob: String,
    gender: String,
    college: String,
    dept: String,
  },
  reportData: {
    secScores: Object,
    total: Number,
    totalPct: Number,
    prof: Object
  },
  date: { type: Date, default: Date.now }
});

let Assessment;
try {
  Assessment = mongoose.model('Assessment', AssessmentSchema);
} catch (e) {
  Assessment = mongoose.model('Assessment');
}

app.post('/api/assessments', async (req, res) => {
  try {
    const { user, reportData } = req.body;
    if (process.env.MONGODB_URI) {
      const newAssessment = new Assessment({ user, reportData });
      await newAssessment.save();
      return res.status(201).json({ success: true, message: 'Assessment saved', data: newAssessment });
    } else {
      // In-memory mock response if db not connected
      console.log('Mock saving assessment to db:', user.name);
      return res.status(201).json({ success: true, message: 'Assessment received (Mock)' });
    }
  } catch (error) {
    console.error('Error saving assessment:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.get('/api/assessments', async (req, res) => {
  try {
    if (process.env.MONGODB_URI) {
      const all = await Assessment.find().sort({ date: -1 });
      return res.json(all);
    } else {
      return res.json([]);
    }
  } catch (error) {
    console.error('Error fetching assessments:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
