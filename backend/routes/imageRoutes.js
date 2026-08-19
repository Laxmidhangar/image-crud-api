import express from "express";
import Image from "../models/Image.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const images = await Image.find();

    res.json(images);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch images",
      error: error.message
    });
  }
});
router.post("/", async (req, res) => {
  try {
    const { title, image } = req.body;

    const newImage = new Image({
      title,
      image
    });

    const savedImage = await newImage.save();

    res.status(201).json(savedImage);
  } catch (error) {
    res.status(500).json({
      message: "Failed to add image",
      error: error.message
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { title, image } = req.body;

    const updatedImage = await Image.findByIdAndUpdate(
      req.params.id,
      {
        title,
        image
      },
      {
        new: true
      }
    );

    if (!updatedImage) {
      return res.status(404).json({
        message: "Image not found"
      });
    }

    res.json(updatedImage);

  } catch (error) {
    res.status(500).json({
      message: "Failed to update image",
      error: error.message
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedImage = await Image.findByIdAndDelete(
      req.params.id
    );

    if (!deletedImage) {
      return res.status(404).json({
        message: "Image not found"
      });
    }

    res.json({
      message: "Image deleted successfully",
      deletedImage
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete image",
      error: error.message
    });
  }
});

export default router;