import { Setting } from "../models/Setting.js";

export async function getSettings(_req, res, next) {
  try {
    const settings = await Setting.findOne();
    res.json({ settings });
  } catch (error) {
    next(error);
  }
}

export async function updateSettings(req, res, next) {
  try {
    const settings = await Setting.findOneAndUpdate({}, req.body, {
      new: true,
      upsert: true,
      runValidators: true
    });
    res.json({ settings });
  } catch (error) {
    next(error);
  }
}
