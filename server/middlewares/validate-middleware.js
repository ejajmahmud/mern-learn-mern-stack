const vaildate = (schema) => async (req, res, next) => {
  try {
    const parseBody = await schema.parseAsync(req.body);
    req.body = parseBody;
    next();
  } catch (err) {
    // zod validation error message
    console.log("🚀 ~ vaildate ~ err.errors[0]:", err.errors[0])
    const status = 422
    const message = "Fill the inputs properly"
    const extraDetails = err.errors[0].message
    const error = {status, message, extraDetails}
    // res.status(400).json({ msg: message });
    next(error)
  }
}

module.exports = vaildate;
