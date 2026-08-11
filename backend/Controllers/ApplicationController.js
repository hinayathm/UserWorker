import APPLICATION from "../Models/Application.js";
import WORKER from "../Models/Worker.js";


// CREATE APPLICATION
export const createApplication = async (
  req,
  res
) => {
  try {

    const {
      workerId,
      userid,
      place,
      date,
      time,
      Description,
    } = req.body;

    console.log(req.body);
    

    const newApplication = new APPLICATION({
      workerid: workerId,
      userid,
      place,
      date,
      time,
      description:Description
    });

    await newApplication.save();

    res.status(201).json({
      success: true,
      message: "Application Submitted",
      data: newApplication,
    });

  } catch (e) {

    console.log(e);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// GET APPLICATIONS OF WORKER
export const workerapplication = async (
  req,
  res
) => {
console.log("hittttttttttttt backend");

  const { workerid } = req.params;

  try {

    const application =
      await APPLICATION.find({ workerid })
        .populate("userid")
        .populate("workerid");

    res.status(200).json({
      success: true,
      message:
        "Application fetched successfully",
      application,
    });

  } catch (e) {

    console.log(e);

    return res.status(500).json({
      success: false,
      message: "Server error",
      error: e.message,
    });
  }
};

////////////user  application  /////////////////
export const userapplication = async (req, res) => {
  try {
    const { userid } = req.params;

    const applications = await APPLICATION.find({
      userid: userid,
    }).populate("workerid");

    res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};



export const workerwork = async (req, res) => {
  try {
    const { workerid } = req.params;
    console.log(workerid,"----------");
    
    const worker = await WORKER.findOne({commonKey:workerid})
    // console.log("workerrrrrrrrrrrr", worker);
    
    const applications = await APPLICATION.find({
      workerid: worker._id,
    }).populate("userid")
    .sort({ createdAt: -1 });

    console.log(applications,"applicationssssssssssssssss");
    

    res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


export const cancelApplication = async (req, res) => {
  try {
    const { applicationid } = req.params;

    const application = await APPLICATION.findByIdAndUpdate(
      applicationid,
      { status: "cancelled" },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application Cancelled",
      application,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const acceptApplication = async (req, res) => {
  try {
    const { applicationid } = req.params;

    const application =
      await APPLICATION.findByIdAndUpdate(
        applicationid,
        { status: "accepted" },
        { new: true }
      );

    res.status(200).json({
      success: true,
      message: "Work Accepted Successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


export const rejectApplication = async (req, res) => {
  try {
    const { applicationid } = req.params;

    const application = await APPLICATION.findByIdAndUpdate(
      applicationid,
      { status: "rejected" },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Application rejected successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const completedApplication = async (req, res) => {
  try {
    const { applicationid } = req.params;

    const application = await APPLICATION.findByIdAndUpdate(
      applicationid,
      { status: "completed" },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Application completed successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const completedApplications = async (req, res) => {
  try {
    const applications = await APPLICATION.find({
      status: "completed",
    })
      .populate("workerid")
      .populate("userid");

    res.status(200).json({
      success: true,
      message: "Completed applications fetched successfully",
      applications,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const PendingApplications = async (req, res) => {
  try {
    const applications = await APPLICATION.find({
      status: "Pending",
    })
      .populate("workerid")
      .populate("userid");

    res.status(200).json({
      success: true,
      message: "pending applications fetched successfully",
      applications,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const cancelledApplications = async (req, res) => {
  try {
    const applications = await APPLICATION.find({
      status: "cancelled",
    })
      .populate("workerid")
      .populate("userid");

    res.status(200).json({
      success: true,
      message: "cancelled applications fetched successfully",
      applications,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};