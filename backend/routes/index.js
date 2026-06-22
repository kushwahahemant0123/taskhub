import express from 'express';
import authRoutes from "./auth.js";
import workspaceRoutes from './workspace.js'
import projectRoutes from "./project.js"
import taskRoutes from "./task.js"
import userRoutes from "./user.js"

const router = express.Router();

router.get('/', (req, res) => {
    res.status(200).json({ message: 'Hi this is main page of application' })
})

router.use('/auth', authRoutes);
router.use('/workspaces', workspaceRoutes);
router.use('/projects', projectRoutes);
router.use('/tasks', taskRoutes);
router.use('/users', userRoutes);

export default router;