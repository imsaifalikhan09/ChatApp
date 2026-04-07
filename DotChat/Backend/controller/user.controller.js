import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import createTokenAndSaveCookie from "../jwt/generateToken.js";
import cloudinary from "cloudinary";

// &___________________signup___________________________

export const signup = async (req, res) => {
  try {
    const { fullname, email, password, confirmPassword } = req.body;

    // 1. Validate passwords
    if (password !== confirmPassword) {
      return res.status(400).json({ error: "Passwords do not match" });
    }

    // 2. Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already registered" });
    }

    // 3. Hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // 4. Default avatar
    let avatar = {
      public_id: email,
      secure_url:
        "https://res.cloudinary.com/du9jzqlpt/image/upload/v1674647316/avatar_drzgxv.jpg",
    };

    // 5. Upload file if exists
    if (req.file) {
      console.log("BODY:", req.body);
      console.log("FILE:", req.file);

      const result = await cloudinary.v2.uploader.upload(req.file.path, {
        folder: "chatApp",
        width: 250,
        height: 250,
        gravity: "faces",
        crop: "fill",
      });

      avatar = {
        public_id: result.public_id,
        secure_url: result.secure_url,
      };
    }

    // 6. Create user
    const newUser = new User({
      fullname,
      email,
      password: hashPassword,
      avatar,
    });

    await newUser.save();

    // 7. Token
    createTokenAndSaveCookie(newUser._id, res);

    // 8. Response
    res.status(201).json({
      message: "User created successfully",
      user: {
        _id: newUser._id,
        fullname: newUser.fullname,
        email: newUser.email,
        avatar: newUser.avatar,
      },
    });
  } catch (error) {
    console.log("Signup Error:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

// &_____________________login__________________________

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!user || !isMatch) {
      return res.status(400).json({ error: "Invalid user credential" });
    }
    createTokenAndSaveCookie(user._id, res);
    res.status(201).json({
      message: "User logged in successfully",
      user: {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error" });
  }
};
// &_____________________logout__________________________

export const logout = async (req, res) => {
  try {
    res.clearCookie("jwt");
    res.status(201).json({ message: "User logged out successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error" });
  }
};
// &_____________________fetchAllUsers__________________________

export const allUsers = async (req, res) => {
  try {
    const loggedInUser = req.user._id;
    const filteredUsers = await User.find({
      _id: { $ne: loggedInUser },
    }).select("-password");
    res.status(201).json(filteredUsers);
  } catch (error) {
    console.log("Error in allUsers Controller: " + error);
  }
};
