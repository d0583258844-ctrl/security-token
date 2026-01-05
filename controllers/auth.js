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
    await usersCollection.insertOne(newUser);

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

export const login = async (req, res) => {
  try {
    const usersCollection = req.mongoConn.collection("users");

    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(404)
        .json({ success: false, message: "One filde or more is empty" });
    }
    const user = await usersCollection.findOne({email });
    if (user) {
      const checkPass = await bcrypt.compare( password, user.password);
      if (checkPass) {
        return res.status(200).json({
          success: true,
          message: "You enter to the program successfuly",
        });
      }
      else{
        return res.status(404).json({message: "password is uncorrect"})
      }
    }else{
      return res.status(404).json({message: "email is not found"})
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, data: error.message });
  }
};


