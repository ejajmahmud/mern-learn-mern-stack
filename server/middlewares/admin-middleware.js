const adminMiddleware = async (req, res, next) => {
  try {
    const currentUser = req.user

    if (currentUser?.isAdmin) {
      // const users = await User.find({_id: { $ne: currentUser._id }}, { password: 0 })    // removed current logged in user
      // const contacts = await Contact.find();
      // req.users = users;
      // req.contacts = contacts;

      // Move on to the next middleware or route handler
      next();
    } else {
      return res.status(401).json({ message: "Access denied. You don't habe admin previlage." });
    }

  } catch (error) {
    return res.status(401).json({ message: "Unauthorized. Invalid token." });
  }
};

module.exports = adminMiddleware;