const express = require("express");

const router = express.Router();


//REST API 
router.get("/", async(req, res) => {
  const allDbUsers = await User.find({});
  console.log(req.headers);
  return res.json(allDbUsers);
});

router.get("/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  if(!user) return res.status(404).json({error: "user not found"});
  return res.json(user);
});

router.patch("/:id", async (req, res) => {
  await User.findByIdAndUpdate(req-params.id, {lastName:"Changed"});
  return res.join({ status: "Success"});
});

router.delete("/:id", async(req, res) => {
  await User.findByIdAndDelete(req.params.id);
  return res.json({ status: "Success" });
});

router.post("/", async(req, res) => {
  const body = req.body;
  if(!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title
  ) {
    return res.status(400).json({msg: "all fiels are req..."});
  }
    const result = await User.create({
      firstName: body.first_name,
      lastName: body.last_name,
      email: body.email,
      gender: body.gender,
      jobTitle: body.job_title,
    });

    console.log("result", result);

    return res.status(201).json({ msg: "success" });
});

module.exports = router;