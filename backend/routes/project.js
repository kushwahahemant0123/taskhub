import express from 'express';
import authMiddleware from '../middleware/auth-middleware.js';
import { validateRequest } from 'zod-express-middleware';
import { projectSchema } from '../libs/validate-schema.js';
import { createProject, getProjectDetails, getProjectTasks, updateProject } from '../controllers/project.js';
import z from 'zod';

const router = express.Router();


router.post("/:workspaceId/create-project", authMiddleware,
    validateRequest({
        params: z.object({
            workspaceId: z.string(),
        }), body: projectSchema
    }),
    createProject
),
    router.get("/:projectId",
        authMiddleware,
        validateRequest({ params: z.object({ projectId: z.string() }), }),
        getProjectDetails
    )
router.get("/:projectId/tasks",
    authMiddleware,
    validateRequest({ params: z.object({ projectId: z.string() }), }),
    getProjectTasks
)
router.put("/:projectId", authMiddleware, validateRequest({ params: z.object({ projectId: z.string() }), body: projectSchema }), updateProject)
router.get('/', (req, res) => {
    res.json({ message: "this is working" })
})

export default router;