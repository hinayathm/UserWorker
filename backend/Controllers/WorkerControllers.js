import bcrypt from "bcryptjs";
import LOGIN from "../Models/Login.js";
import WORKER from "../Models/Worker.js";


// ================= REGISTER WORKER =================

export const registerworker = async (req, res) => {
  try {

    const {
      email,
      name,
      password,
      phone,
      address,
      workType,
    } = req.body;

    // CHECK EXISTING WORKER
    const existingworker = await WORKER.findOne({
      email,
    });

    if (existingworker) {
      return res.status(400).json({
        success: false,
        message: "Worker already exists",
      });
    }

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // LOGIN TABLE
    const newLogin = new LOGIN({
      username: email,
      password: hashedPassword,
      role: "worker",
    });

    await newLogin.save();

    // WORKER TABLE
    const newWorker = new WORKER({
      commonKey: newLogin._id,
      name,
      email,
      phone,
      address,
      workType,
      password: hashedPassword,
    });

    await newWorker.save();

    res.status(200).json({
      success: true,
      message: "Worker registered successfully",
      workerid: newWorker._id,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


// ================= WORKER PROFILE =================

export const workerProfile = async (req, res) => {
  try {
    const { workerid } = req.params;

    const worker = await WORKER.findById(workerid);

    if (!worker) {
      return res.status(404).json({
        success: false,
        message: "Worker not found",
      });
    }

    res.status(200).json({
      success: true,
      worker,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
// ================= GET ALL WORKER  =================


export const workers = async (req, res) => {
  try {
    const workers = await WORKER.find(
      { isBlocked: false,}
    )
    .sort({ createdAt: -1 });; 

    if (!workers || workers.length === 0) {
      return res.status(404).json({
        message: "No worker found"
      });
    }

    return res.status(200).json({
      message: "worker fetched successfully",
      workers
    });

  } catch (e) {
    console.log(e);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};



export const blockWorker = async (req, res) => {
  try {
    const { workerid } = req.params;

    const worker = await WORKER.findByIdAndUpdate(
      workerid,
      { isBlocked: true },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Worker blocked successfully",
      worker,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};




export const workerupdate = async (req, res) => {
  try {
    const { email, name, phone, address } = req.body;

    const { id } = req.params;
    const imagePath = req.file ? req.file.path : null;

    const edit = await WORKER.findById(id);  

    if (!edit) {
      return res.status(404).json({
        success: false,
        message: "user not found",
      });
    }

    edit.name = name || edit.name;
    edit.email = email || edit.email;
    edit.phone = phone || edit.phone;
    edit.address = address || edit.address;

   

    await edituser.save();

    return res.status(200).json({
      success: true,
      message: " profile updated successfully",
      data: edit,
    });

  } catch (error) {
    console.log("Error while updating :", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};
