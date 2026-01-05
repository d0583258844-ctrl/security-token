import bcrypt from "bcrypt";

export const signin = async (req, res) => {
  try {
    const usersmongoConn = req.mongoConn;
    const usersCollection = usersmongoConn.collection("users");

    const { firstName, lastName, addres, email, password } = req.body;
    console.log(req.body);

    if (!firstName || !lastName || !addres || !email || !password) {
      res.status(404).json({
        message: "You missed one filed or more .You must send all the info",
      });
      return;
    }
    const saltRounds = 10;
    const hashPassword = await bcrypt.hash(password, saltRounds);
    const newUser = {
      firstName: firstName,
      lastName: lastName,
      addres: addres,
      email: email,
      password: hashPassword,
    };
    console.log(newUser)
    await usersCollection.insertOne(newUser)

    return res.status(200).json({ success: true, message: "User created" });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        data: {},
        message: "A user with this email already exists",
      });
    }
    console.error(error);
    res.status(500).json({ success: false, data: error.message });
  }
};
