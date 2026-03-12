import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export function atbashCipher(input) {
  return input
    .toLowerCase()
    .split("")
    .map((char) => {
      if (char >= "a" && char <= "z") {
        // a=97, z=122. Mirror: 97 + (122 - charCode) = 219 - charCode
        return String.fromCharCode(219 - char.charCodeAt(0));
      }
      return char;
    })
    .join("");
}

export async function login(req, res) {
  try {
     console.log("BODY:", req.body);
    console.log("MONGO EXISTS:", !!req.mongoConn);
    console.log("JWT_SECRET EXISTS:", !!process.env.JWT_SECRET);

    const { agentCode, password } = req.body;
    if (!agentCode || !password) {
      res.status(400).json({ message: "agentCode or password is not found" });
      return;
    }
    const userCollection = req.mongoConn.collection("users");

    const user = await userCollection.findOne({ agentCode });

    if (!user)
      return res.status(401).json({ message: "the user is not exist" });

    const isMatch = atbashCipher(password);
    if (isMatch !== user.passwordHash)
      return res.status(401).json({ msg: "the password is not good!" });

    const token = jwt.sign(
      {
        id: user._id.toString(),
        agentCode: user.agentCode,
        fullName: user.fullName,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "5m" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 5,
    });

    return res.json({
      msg: "login success",
      user: {
        id: user._id.toString(),
        agentCode: user.agentCode,
        fullname: user.fullName,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ message: err.message, stack: err.stack });
  }
}
export function logOut(req, res) {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(200).json({ msg: "you are not log in" });
  }

  res.clearCookie('token', {
    httpOnly:true
  })

  return res.json({ msg: 'logout success' });
}
export async function getMe(req, res) {
  try {
    res.json({ user: req.user });
  } catch (err) {
    console.log(err.message)
    res.status(500).json({ message: "Server error" });
  }
}
