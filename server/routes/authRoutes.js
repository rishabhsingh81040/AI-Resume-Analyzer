const getResumeFeedback = require("../services/geminiFeedback");
const generateFeedback = require("../services/resumeFeedback");

const fs = require("fs");
const parseResume = require("../services/resumeParser.js");

const calculateATSScore = require("../services/atsCalculator.js");
const calculateJobMatch = require("../services/jobMatcher.js");

const jwt = require("jsonwebtoken");
const upload = require("../config/multer");
const Resume = require("../models/Resume");
const authMiddleware = require("../middleware/authMiddleware");

const User = require("../models/User");
const express = require("express");

const bcrypt = require("bcryptjs");
const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User Registered Successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
  { userId: user._id },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);

    res.status(200).json({
    message: "Login Successful",
    token,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
router.get("/profile", authMiddleware, async (req, res) => {
  res.json({
    message: "Protected Route Accessed",
    user: req.user,
  });
});


router.post(
  "/upload-resume",
  authMiddleware,
  upload.single("resume"),
  async (req, res) => {
    try {
      const pdfBuffer = fs.readFileSync(req.file.path);

      const parsedText = await parseResume(pdfBuffer);

      console.log("========== PARSED TEXT ==========");
      console.log(parsedText);
      console.log("================================");

      const atsScore = calculateATSScore(parsedText);

      const geminiFeedback = await getResumeFeedback(parsedText);

      console.log("ATS SCORE:", atsScore);

      const resume = await Resume.create({
  userId: req.user.userId,
  fileName: req.file.filename,
  filePath: req.file.path,
  parsedText,
  atsScore,
  geminiFeedback,
});

      res.status(201).json({
        message: "Resume Uploaded Successfully",
        atsScore,
        geminiFeedback,
        resume,
        
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        message: error.message,
      });
    }
  }
);

router.post("/ats-test", async (req, res) => {
  try {
    const { text } = req.body;

    const score = calculateATSScore(text);

    res.json({
      atsScore: score,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.post("/job-match", async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;

    const result = calculateJobMatch(
      resumeText,
      jobDescription
    );

    res.json({
  matchScore: result.matchScore,
  missingSkills: result.missingSkills,
  suggestions: result.suggestions,
});
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/my-resumes",authMiddleware,async (req, res) => {
    try {
      const resumes = await Resume.find({
        userId: req.user.userId,
      }).sort({ createdAt: -1 });

      res.json(resumes);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);
router.get(
  "/resume/:id",
  authMiddleware,
  async (req, res) => {
    try {
      const resume = await Resume.findOne({
        _id: req.params.id,
        userId: req.user.userId,
      });

      if (!resume) {
        return res.status(404).json({
          message: "Resume not found",
        });
      }

      res.json(resume);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);
router.delete(
  "/resume/:id",
  authMiddleware,
  async (req, res) => {
    try {
      const resume = await Resume.findOneAndDelete({
        _id: req.params.id,
        userId: req.user.userId,
      });

      if (!resume) {
        return res.status(404).json({
          message: "Resume not found",
        });
      }

      res.json({
        message: "Resume deleted successfully",
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);

router.post("/resume-feedback", async (req, res) => {
  try {
    const { text } = req.body;

    const feedback = generateFeedback(text);

    res.json({
      feedback,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.post("/gemini-feedback", async (req, res) => {
  try {
    const { text } = req.body;

    const feedback =
      await getResumeFeedback(text);

    res.json({
      feedback,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
console.log(
  "Gemini Key:",
  process.env.GEMINI_API_KEY
);


module.exports = router;