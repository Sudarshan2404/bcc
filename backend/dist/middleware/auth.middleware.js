import prisma from "../config/prismaConfig.js";
export const isAuthenticated = async (req, res, next) => {
    if (req.session.user) {
        const user = await prisma.user.findUnique({
            where: {
                id: req.session.user.id,
            },
        });
        if (!user) {
            return res.status(400).json({
                success: false,
                payload: {
                    message: "User not authenticated please login to continue",
                    type: "user not logged in or registered",
                },
            });
        }
        const { password, ...safeuser } = user;
        req.user = safeuser;
        return next();
    }
    return res.status(400).json({
        success: false,
        payload: {
            message: "User not authenticated please login to continue",
            type: "user not logged in or registered",
        },
    });
};
//# sourceMappingURL=auth.middleware.js.map