import bcrypt from "bcryptjs";
import LOGIN from "../Models/Login.js";
import USER from "../Models/User.js";


// ================= REGISTER =================

export const registerUser = async (req, res) => {
  try {
    const { email, name, password, phone, address } = req.body;

    const imagepath = req.file ? req.file.path : "";

    const existingUser = await USER.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // LOGIN TABLE
    const newLogin = new LOGIN({
      username: email,
      password: hashedPassword,
      role: "user",
    });

    await newLogin.save();

    // USER TABLE
    const newUser = new USER({
      commonKey: newLogin._id,
      name,
      email,
      phone,
      address,
      password: hashedPassword,
      profileImage: imagepath,
    });

    await newUser.save();

    res.status(200).json({
      success: true,
      message: "User registered successfully",
      userid: newUser._id,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


// ================= LOGIN =================

export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    const loginData = await LOGIN.findOne({
      username,
    });

    if (!loginData) {
      return res.status(400).json({
        success: false,
        message: "Invalid username",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      loginData.password
    );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }

    // FIND USER
    const user = await USER.findOne({
      commonKey: loginData._id,
    });

    res.status(200).json({
      success: true,
      message: "Login success",
      userid: user._id,
      role: loginData.role,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


// ================= USER PROFILE =================

export const userProfile = async (req, res) => {
  try {
    const { userid } = req.params;
    console.log("userid", userid);
    

    const user = await USER.findById(userid);
    console.log(user);
    

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ================= USER UPDATE =================


export const userupdate = async (req, res) => {
  try {
    const { email, name, phone, address } = req.body;

    const { id } = req.params;
    const imagePath = req.file ? req.file.path : null;

    const edituser = await USER.findById(id);  

    if (!edituser) {
      return res.status(404).json({
        success: false,
        message: "user not found",
      });
    }

    edituser.name = name || edituser.name;
    edituser.email = email || edituser.email;
    edituser.phone = phone || edituser.phone;
    edituser.address = address || edituser.address;

    if (imagePath) {
      edituser.image = imagePath;
    }

    await edituser.save();

    return res.status(200).json({
      success: true,
      message: "user profile updated successfully",
      data: edituser,
    });

  } catch (error) {
    console.log("Error while updating user:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};


export const blockuser = async (req, res) => {
  try {
    const { userid } = req.params;

    const user = await USER.findByIdAndUpdate(
      userid,
      { isBlocked: true },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "user blocked successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
