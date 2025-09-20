const express = require("express");
const router = express.Router();
const User = require("../models/User");


// Routes
router.post("/register", async (req, res) => {
   try {
    const { username, password } = req.body;

    const user = new User({ username, password});
    await user.save();
    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ error: "User already exists" });
  }
});

router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ error: "Invalid credentials" });
        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });
        req.session.userId = user._id;

        res.cookie('sid', req.sessionID, { httpOnly: true, maxAge: 1000 * 60 * 60 }); // 1 hour
        res.json({ message: "Login successful" });
    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }



});

router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ error: "Internal server error" });
    res.clearCookie("sid");
    res.clearCookie("connect.sid");
    res.json({ message: "Logout successful" });
  });
});
router.get("/profile", async (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: "Not authorized" });
  }
  const user = await User.findById(req.session.userId).select("-password");
  res.json({ user });
});

module.exports = router;
