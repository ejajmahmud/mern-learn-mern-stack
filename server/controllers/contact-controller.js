const Contact = require("../models/contact-model");

const contactForm = async (req, res, next) => {
  try {
    const { username, email, message } = req.body; // Destructure message from req.body
    const userExist = await Contact.findOne({ email });

    if (userExist) {
      // Update the existing contact
      const updatedContact = await Contact.findOneAndUpdate(
        { _id: userExist._id },
        { $push: { message: message } },
        { new: true, upsert: true } // upsert option ensures a new document is created if not found
      );
    } else {
      // Create a new contact
      const newContact = {
        username,
        email,
        message: [message], // Initialize with an array containing the new message
      }
      await Contact.create(newContact)
    }

    return res.status(200).json({ message: "Message sent successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to send message" });
  }
};

module.exports = { contactForm };
