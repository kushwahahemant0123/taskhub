import express from "express"
import { acceptInviteByToken, createWorkspace, getWorkspaceDetails, getWorkspaceProjects, getWorkspaces, getWorkspaceStats, inviteUserToWorkspace } from "../controllers/workspace.js";
import { validateRequest } from 'zod-express-middleware';
import { inviteMemberSchema, workspaceSchema } from "../libs/validate-schema.js";
import authMiddleware from "../middleware/auth-middleware.js";
import z from "zod";

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    validateRequest({ body: workspaceSchema }),
    createWorkspace
)

router.get('/', authMiddleware, getWorkspaces);
router.get('/:workspaceId', authMiddleware, getWorkspaceDetails);
router.get('/:workspaceId/projects', authMiddleware, getWorkspaceProjects);
router.get('/:workspaceId/stats', authMiddleware, getWorkspaceStats);
router.post("/accept-invite-token", authMiddleware, validateRequest({ body: z.object({ token: z.string() }) }), acceptInviteByToken);
router.post("/:workspaceId/invite-member", authMiddleware, validateRequest({
    params: z.object({ workspaceId: z.string() }),
    body: inviteMemberSchema
}), inviteUserToWorkspace)
export default router;