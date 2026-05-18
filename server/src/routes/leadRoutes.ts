import express from "express";
import Lead from "../models/Lead";
import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

/* TEST PROTECTED ROUTE */
router.get("/test", authMiddleware, (req: any, res) => {
  res.json({
    message: "Protected route working",
    user: req.user,
  });
});

/* CREATE LEAD */
router.post("/", authMiddleware, async (req: any, res) => {
  try {
    const { name, email, status, source } = req.body;

    const lead = await Lead.create({
      name,
      email,
      status,
      source,
      user: req.user.id,
    });

    res.status(201).json({
      message: "Lead created successfully",
      lead,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

/* GET LEADS WITH FILTERS + SEARCH + PAGINATION */
router.get("/", authMiddleware, async (req: any, res) => {
  try {
    const { status, source, search, sort, page } = req.query;

    const limit = 10;
    const currentPage = Number(page) || 1;
    const skip = (currentPage - 1) * limit;

    const query: any = {
      user: req.user.id,
    };

    if (status) query.status = status;
    if (source) query.source = source;

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const sortOption = sort === "oldest" ? 1 : -1;

    const totalRecords = await Lead.countDocuments(query);

    const leads = await Lead.find(query)
      .sort({ createdAt: sortOption })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      message: "Leads fetched successfully",
      pagination: {
        currentPage,
        totalPages: Math.ceil(totalRecords / limit),
        totalRecords,
        limit,
      },
      leads,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

/* GET SINGLE LEAD */
router.get("/:id", authMiddleware, async (req: any, res) => {
  try {
    const lead = await Lead.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found",
      });
    }

    res.status(200).json({
      message: "Lead fetched successfully",
      lead,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

/* UPDATE LEAD */
router.put("/:id", authMiddleware, async (req: any, res) => {
  try {
    const lead = await Lead.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found",
      });
    }

    res.status(200).json({
      message: "Lead updated successfully",
      lead,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

/* DELETE LEAD */
router.delete("/:id", authMiddleware, async (req: any, res) => {
  try {
    const lead = await Lead.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found",
      });
    }

    res.status(200).json({
      message: "Lead deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;