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

export async function createUser(req, res) {
  let passHash;
  try {
    const usersColelection = req.mongoConn.collection("users");
    console.log(req.body)
    const { agentCode, fullName, role, password } = req.body;
    if (!agentCode || !fullName || !role) {
      return res.status(400).json({ msg: "one or more of field is null!" });
    }
    if (role !== "admin" && role !== "agent") {
      return res.status(400).json({ msg: "the role is not good" });
    }
    const user = await usersColelection.findOne({ agentCode });
    if (user) {
      return res.status(409).json({ msg: "the agent is exist" });
    }
    if (!password) {
      passHash = atbashCipher(fullName);
    }

    const result = await usersColelection.insertOne({
      agentCode,
      fullName,
      passwordHash: password !== undefined ? password : passHash,
      role,
    });
    return res
      .status(201)
      .json({ msg: "user created successfully", userId: result.insertedId , user: {agentCode, fullName, role, passwordHash: password !== undefined ? password : passHash,}});
  } catch (err) {
    return res.status(500).json({ err: err.message });
  }
}

export async function getAllUsers(req , res) {
    const users = await req.mongoConn.collection("users").find().toArray()
    res.status(200).json({Users: [...users]})
}