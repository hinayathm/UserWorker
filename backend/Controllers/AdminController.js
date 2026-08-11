import USER from "../Models/User.js";

export const viewUsers = async (req, res) => {
  try {
    const users = await USER.find();

    res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};