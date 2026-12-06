
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const Patient = require("../models/Patient");

// ==========================================
// GENERATE JWT TOKEN
// ==========================================
const generateToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in .env file");
  }

  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// Allowed account roles
const allowedRoles = [
  "patient",
  "doctor",
  "receptionist",
  "admin",
];

// ==========================================
// REGISTER USER
// POST /api/v1/auth/register
// ==========================================
const registerUser = async (req, res) => {
  let createdUser = null;

  try {
    const {
      fullName,
      email,
      phone,
      password,
      role,
    } = req.body;

    // 1. Validate required fields
    if (
      !fullName ||
      !email ||
      !phone ||
      !password ||
      !role
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields including role are required",
      });
    }

    // 2. Clean input values
    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();
    const cleanRole = role.trim().toLowerCase();

    // 3. Validate name
    if (cleanName.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Name must contain at least 2 characters",
      });
    }

    // 4. Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    // 5. Validate phone
    if (!/^[0-9]{10}$/.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: "Phone number must contain 10 digits",
      });
    }

    // 6. Validate password
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 6 characters",
      });
    }

    // 7. Validate role
    if (!allowedRoles.includes(cleanRole)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role selected",
      });
    }

    // 8. Check existing email
    const existingUser = await User.findOne({
      email: cleanEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User with this email already exists",
      });
    }

    // 9. Hash password
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // 10. Create user
    const user = await User.create({
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      password: hashedPassword,
      role: cleanRole,
    });

    createdUser = user;

    // 11. Create Patient profile for patient role
    if (cleanRole === "patient") {
      const nameParts = cleanName.split(/\s+/);

      const firstName = nameParts[0];
      const lastName =
        nameParts.slice(1).join(" ") || "Not Provided";

      const existingPatient = await Patient.findOne({
        email: cleanEmail,
      });

      if (existingPatient) {
        // Link an existing patient record to this user
        existingPatient.user = user._id;
        existingPatient.firstName = firstName;
        existingPatient.lastName = lastName;
        existingPatient.phone = cleanPhone;

        await existingPatient.save();
      } else {
        // Create new patient profile
        await Patient.create({
          user: user._id,
          firstName,
          lastName,
          email: cleanEmail,
          phone: cleanPhone,
        });
      }
    }

    // 12. Generate token
    const token = generateToken(user._id);

    // 13. Send response
    return res.status(201).json({
      success: true,
      message: `${cleanRole} registration successful`,
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("Registration Error:", error);

    // Roll back newly created user if registration fails
    if (createdUser) {
      try {
        await User.findByIdAndDelete(createdUser._id);
      } catch (rollbackError) {
        console.error("User rollback Error:", rollbackError);
      }
    }

    // Duplicate email protection
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Registration failed",
      error: error.message,
    });
  }
};

// ==========================================
// LOGIN USER
// POST /api/v1/auth/login
// ==========================================
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // 2. Find user
    const cleanEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: cleanEmail,
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 3. Compare password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 4. Validate stored role
    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({
        success: false,
        message: "Invalid account role. Contact administrator.",
      });
    }

    // 5. Generate token
    const token = generateToken(user._id);

    // 6. Send response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    });
  }
};

// ==========================================
// GET CURRENT LOGGED-IN USER
// GET /api/v1/auth/me
// ==========================================
const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(
      req.user.id
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("Get Current User Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get current user",
      error: error.message,
    });
  }
};

// ==========================================
// EXPORT CONTROLLERS
// ==========================================
module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
};
