







export function verifyAdminAgent(req, res, next) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    if (req.user.role !== "admin" && req.user.role !== "agent") {
      return res.status(401).json({ msg: "Forbidden" });
    }
    next();
  } catch (err) {
    return res.json({ error: err.message });
  }
}

export function verifyAdmin(req, res, next) {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ msg: "Unauthorized" });
    }
    if (user.role !== "admin") {
      return res.status(401).json({ msg: "Forbidden (You are not 'admin')" });
    }
    next();
  } catch (err) {
    return res.json({ error: err.message });
  }
}








