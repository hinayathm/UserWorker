import bcrypt from "bcryptjs";
import LOGIN from "../Models/Login.js";
import WORKER from "../Models/Worker.js";
import USER from "../Models/User.js";

export const registerlogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    const login = await LOGIN.findOne({ username });

    if (!login) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      login.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid Password",
      });
    }

    // ================= ADMIN =================

    if (login.role === "Admin" || login.role === "admin") {
      return res.status(200).json({
        message: "Admin Login Successful",
        role: "Admin",
        loginId: login._id,
      });
    }

    // ================= WORKER =================

    if (login.role === "worker") {
      const worker = await WORKER.findOne({
        commonKey: login._id,
      });

      if (!worker) {
        return res.status(404).json({
          message: "Worker not found",
        });
      }

      if (worker.isBlocked) {
        return res.status(403).json({
          message: "Your account has been blocked by admin",
        });
      }

      return res.status(200).json({
        message: "Login Successful",
        role: "worker",
        loginId: login._id,
        workerId: worker._id,
        worker,
      });
    }

    // ================= USER =================

    if (login.role === "user") {
      const user = await USER.findOne({
        commonKey: login._id,
      });

      if (!user) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      if (user.isBlocked) {
        return res.status(403).json({
          message: "Your account has been blocked by admin",
        });
      }

      return res.status(200).json({
        message: "Login Successful",
        role: "user",
        loginId: login._id,
        userId: user._id,
        user,
      });
    }

    return res.status(400).json({
      message: "Invalid role",
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};