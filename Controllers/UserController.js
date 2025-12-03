const users = require('../Models/UserModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

exports.registerUser = async (req, res) => {
    console.log("Inside registerUser");

    const { name, email, password } = req.body
    const encryptedPassword = await bcrypt.hash(password, 10)
    console.log(encryptedPassword);



    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(406).json("User Already Exists!!")

        }
        else {
            const result = new users({ name, email, password: encryptedPassword, profile: "" })
            await result.save()
            res.status(200).json(result)


        }

    } catch (err) {
        res.status(401).json(err)
    }

}


exports.loginUserController = async (req, res) => {
    console.log("Inside LoginUserController");
    const { email, password } = req.body

    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            const isCorrectPassword = await bcrypt.compare(password, existingUser.password)
            if (isCorrectPassword) {
                const token = jwt.sign({ userId: existingUser._id }, process.env.JWT_PASSWORD)
                console.log(token);
                res.status(200).json({ token, user: existingUser })
            }
            else {
                res.status(403).json("Invalid Password")
            }
        }
        else {
            res.status(404).json("No user found for this email")
        }

    } catch (err) {
        res.status(401).json(err)
    }

}


exports.updateUserController = async (req, res) => {
    console.log("Inside UpdateUserController");
    console.log(req.body);
    const { profileImage } = req.body


    const userId = req.userId

    try {
        const existingUser = await users.findByIdAndUpdate({ _id: userId },{profile:profileImage},{new:true})
        console.log(existingUser);

        // existingUser.profile = profileImage
        console.log(existingUser);

        // await existingUser.save()
        res.status(200).json(existingUser)

    }
    catch (err) {
        res.status(400).json(err)
    }

}