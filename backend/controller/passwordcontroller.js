import Password from "../model/model.js";

export const addpassword = async (req, res) => {
  console.log("POST body received:", req.body);
  try {
    const { name, email, password } = req.body;
    const newp = new Password({ name, email, password });
    await newp.save();
    res.status(200).json(newp);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to save password" });
  }
};

export const getall = async (req, res) => {
  try {
    const passwords = await Password.find().sort({ createdAt: -1 });
    res.status(200).json(passwords);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch passwords" });
  }
};

export const deletepassword = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Password.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.status(200).json({ message: "Password deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete password" });
  }
};
