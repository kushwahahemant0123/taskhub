import User from "../models/user.js";


const getUserProfile = async (req, res) => {
    try {

        const user = await User.findById(req.user._id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }
        delete user.password;

        res.status(200).json(user);
    } catch (error) {
        console.log("Error fetching user profile", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export {
    getUserProfile
}