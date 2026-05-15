export const getUsers = async (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: "Users fetched successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};