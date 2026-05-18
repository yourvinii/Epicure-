import User from "../models/User.js";
import bcrypt from "bcrypt";
import genToken from "../utils/token.js";

export const signup = async (req, res) => {
  try {
    const { fullName, email, password, role, mobile } = req.body;
    console.log(req.body);
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "User already exist.",
      });
    }
    if (password.lenght < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters.",
      });
    }
    if (mobile.lenght < 10) {
      return res.status(400).json({
        message: "mobile number must be 10 digits.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      mobile,
      role,
    });

    const token = await genToken(user._id);

    res.cookie("token", token, {
      secure: false,
      samSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(201).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(500).json(`Signup error : ${error.message}`);
  }
};

//sign-in
export const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "User does not exist.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Incorrect Password.",
      });
    }
    const token = await genToken(user._id);

    res.cookie("token", token, {
      secure: false,
      samSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(201).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(500).json(`Sign-In error : ${error.message}`);
  }
};

export const signOut = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logout successfully" });
  } catch (error) {
    return res.status(500).json(`Signout error : ${error.message}`);
  }
};
