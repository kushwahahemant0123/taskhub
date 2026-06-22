import { recordActivity } from "../libs/index.js";
import ActivityLog from "../models/activity.js";
import Comment from "../models/comment.js";
import Project from "../models/project.js";
import Task from "../models/task.js";
import Workspace from "../models/workspace.js";






const createTask = async (req, res) => {
    try {
        const { projectId } = req.params;
        const { title, description, status, priority, dueDate, assignees } = req.body;

        const project = await Project.findById(projectId);

        console.log(project)

        const projectRole = project.members.find((member) => member.user.toString())


        if (!project) {
            return res.status(404).json({
                message: "Poroject not found"
            });
        }

        const workspace = await Workspace.findById(project.workspace);

        console.log(workspace);

        if (!workspace) {
            return res.status(404).json({
                message: "Workspace not found"
            });
        }

        const isMember = workspace.members.some(
            (member => member.user.toString() === req.user._id.toString())
        );

        if (!isMember) {
            return req.status(403).json({ message: "You are not a member of this workspace" })
        }

        const newTask = await Task.create({
            title, description, status, priority, dueDate, assignees, project: projectId, createdBy: req.user._id
        })
        project.tasks.push(newTask._id);
        project.save();

        res.status(201).json(newTask);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" })
    }
}

const getTaskById = async (req, res) => {
    try {
        const { taskId } = req.params;
        console.log(taskId);
        const task = await Task.findById(taskId)
            .populate("assignees", "name profilePicture")
            .populate("watchers", "name profilePicture");

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }
        const project = await Project.findById(task.project).populate(
            "members.user", "name profilePicture");

        res.status(200).json({ task, project });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });

    }
}


const watchTask = async (req, res) => {
    try {
        const { taskId } = req.params;

        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        const project = await Project.findById(task.project);

        if (!project) {
            return res.status(404).json({
                message: "Project not found",
            });
        }

        const isMember = project.members.some(
            (member) => member.user.toString() === req.user._id.toString()
        );

        if (!isMember) {
            return res.status(403).json({
                message: "You are not a member of this project",
            });
        }

        const isWatching = task.watchers.includes(req.user._id);

        if (!isWatching) {
            task.watchers.push(req.user._id);
        } else {
            task.watchers = task.watchers.filter(
                (watcher) => watcher.toString() !== req.user._id.toString()
            );
        }

        await task.save();

        // record activity
        await recordActivity(req.user._id, "updated_task", "Task", taskId, {
            description: `${isWatching ? "stopped watching" : "started watching"
                } task ${task.title}`,
        });

        res.status(200).json(task);
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};


const archivedTask = async (req, res) => {
    try {

        const { taskId } = req.params;

        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        const project = await Project.findById(task.project);

        if (!project) {
            return res.status(404).json({
                message: "Project not found",
            });
        }

        const isMember = project.members.some(
            (member) => member.user.toString() === req.user._id.toString()
        )

        if (!isMember) {
            return res.status(403).json({
                message: "you are not a member of this project",
            })
        }
        const isArchived = task.isArchived;

        task.isArchived = !isArchived;

        await task.save();

        await recordActivity(req.user._id, "updated_task", "task", taskId, {
            description: `${isArchived ? "unarchived" : "archived"} task ${task.title}`,
        });

        res.status(200).json(task);

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}




const getMyTask = async (req, res) => {
    try {
        const userId = req.user._id;

        const { search } = req.query;

        const query = {
            assignees: userId,

        };

        // SEARCH FILTER
        if (search) {
            query.$or = [
                {
                    title: {
                        $regex: search,
                        $options: "i",
                    },
                },
                {
                    description: {
                        $regex: search,
                        $options: "i",
                    },
                },
                {
                    tags: {
                        $regex: search,
                        $options: "i",
                    },
                },
            ];
        }

        const tasks = await Task.find(query)
            .populate("project", "title workspace")
            .populate("assignees", "name profilePicture")
            .sort({ createdAt: -1 });

        res.status(200).json(tasks);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });

    }
}



const getArchivedTask = async (req, res) => {
    try {


        const { search } = req.query;

        const query = {

            isArchived: true,
        };

        // SEARCH FILTER
        if (search) {
            query.$or = [
                {
                    title: {
                        $regex: search,
                        $options: "i",
                    },
                },
                {
                    description: {
                        $regex: search,
                        $options: "i",
                    },
                },
                {
                    tags: {
                        $regex: search,
                        $options: "i",
                    },
                },
            ];
        }

        const tasks = await Task.find(query)
            .populate("project", "title workspace")
            .populate("assignees", "name profilePicture")
            .sort({ createdAt: -1 });

        res.status(200).json(tasks);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });

    }
}

const updateTaskTitle = async (req, res) => {

    try {
        const { taskId } = req.params;
        const { title } = req.body;

        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            })

        }

        const project = await Project.findById(task.project);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            })
        }

        const isMember = project.members.some(
            (member) => member.user.toString() === req.user._id.toString()
        )
        if (!isMember) {
            return res.status(403).json({
                message: "you are not a member of this project",
            })
        }

        const oldTitle = task.title;

        task.title = title;

        task.save();


        await recordActivity(req.user._id, "update_task", "Task", taskId, {
            description: `update task title form ${oldTitle} to  ${title}`,
        })

        res.status(200).json(task);






    } catch (error) {

        console.log(error);
        return res.status(500).json({ message: "Internal server error" })
    }
}

const updateTaskDescription = async (req, res) => {
    try {


        const { taskId } = req.params;

        const { description } = req.body;
        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            })

        }

        const project = await Project.findById(task.project);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            })
        }

        const isMember = project.members.some(
            (member) => member.user.toString() === req.user._id.toString()
        )
        if (!isMember) {
            return res.status(403).json({
                message: "you are not a member of this project",
            })
        }

        const oldDescription =
            task.description.substring(0, 50) +
            (task.description.length > 50 ? "..." : "");
        const newDescription =
            description.substring(0, 50) + (description.length > 50 ? "..." : "");

        task.description = description;

        task.save();


        await recordActivity(req.user._id, "update_task", "Task", taskId, {
            description: `update task description form ${oldDescription} to  ${newDescription}`,
        })

        res.status(200).json(task);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" })
    }
}

const updateTaskStatus = async (req, res) => {
    try {

        const { taskId } = req.params;

        const { status } = req.body;
        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            })

        }

        const project = await Project.findById(task.project);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            })
        }

        const isMember = project.members.some(
            (member) => member.user.toString() === req.user._id.toString()
        )
        if (!isMember) {
            return res.status(403).json({
                message: "you are not a member of this project",
            })
        }

        const oldStatus = task.status;

        task.status = status;

        task.save();


        await recordActivity(req.user._id, "update_task", "Task", taskId, {
            description: `update task status form ${oldStatus} to  ${status}`,
        })

        res.status(200).json(task);


    } catch (error) {
        console.log(error);

        return res.status(500).json({ message: "Internal server error" });
    }
}

const updateTaskAssignees = async (req, res) => {
    try {

        const { taskId } = req.params;
        const { assignees } = req.body;

        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({ message: "Task not found" })
        }

        const project = await Project.findById(task.project);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        const isMember = project.members.some(
            (member) => member.user.toString() === req.user._id.toString()
        )

        if (!isMember) {
            return res.status(403).json({ message: "You are not a member of this project" })
        }

        const oldAssignees = task.assignees;

        task.assignees = assignees;


        await task.save();

        await recordActivity(req.user._id, "update_task", "Task", taskId, {
            description: `updated task assignees from from ${oldAssignees.length} to ${assignees.length}`,
        });

        res.status(200).json(task)

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}


const updateTaskPriority = async (req, res) => {
    try {
        const { taskId } = req.params;

        const { priority } = req.body;

        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({ message: "Task not found" })
        }

        const project = await Project.findById(task.project);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        const isMember = project.members.some(
            (member) => member.user.toString() === req.user._id.toString()
        )

        if (!isMember) {
            return res.status(403).json({ message: "You are not a member of this project" })
        }

        const oldPriority = task.priority;

        task.priority = priority;

        await task.save();

        await recordActivity(req.user._id, "update_task", "Task", taskId, {
            description: `updated task priority from from ${oldPriority} to ${priority}`,
        });

        res.status(200).json(task)

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}


const addSubTask = async (req, res) => {
    try {
        const { taskId } = req.params;
        const { title } = req.body;

        const task = await Task.findById(taskId);



        if (!task) {
            return res.status(404).json({ message: "Task not found" })
        }

        const project = await Project.findById(task.project);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        const isMember = project.members.some(
            (member) => member.user.toString() === req.user._id.toString()
        )

        if (!isMember) {
            return res.status(403).json({ message: "You are not a member of this project" })
        }

        const newSubTask = {
            title,
            completed: false,
        };

        task.subTasks.push(newSubTask);
        await task.save();

        //recourd activity
        await recordActivity(req.user._id, "created_subtask", "Task", taskId, {
            description: ` created subtask ${title}`
        })
        res.status(201).json(task);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });
    }
}


const updateSubTask = async (req, res) => {
    try {
        const { taskId, subTaskId } = req.params;
        const { completed } = req.body;

        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        const subTask = task.subTasks.find(
            (subTask) => subTask._id.toString() === subTaskId
        )
        if (!subTask) {
            return res.status(404).json({ message: "Subtask not found" });
        }
        const project = await Project.findById(task.project);

        if (!project) {
            return res.status(404).json({ message: "Project not found" })
        }

        const isMember = project.members.some(
            (member) => member.user.toString() === req.user._id.toString()
        )

        if (!isMember) {
            return res.status(403).json({ message: "You are not a member of this project" });
        }

        subTask.completed = completed;
        await task.save();

        await recordActivity(req.user._id, "updated_subtask", "Task", taskId, {
            description: `updated subtask ${subTask.title}`,
        });


        res.status(200).json(task)



    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

const deleteTask = async (req, res) => {
    try {




        const { taskId } = req.params;
        const task = await Task.findById(taskId);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        const project = await Project.findById(task.project);

        if (!project) {
            return res.status(404).json({ message: "Project not found" })
        }

        const isMember = project.members.some(
            (member) => member.user.toString() === req.user._id.toString()
        )

        if (!isMember) {
            return res.status(403).json({ message: "You are not a member of this project" });
        }
        await Task.findByIdAndDelete(taskId);

        // remove task id from project.tasks
        await Project.findByIdAndUpdate(
            task.project,
            {
                $pull: {
                    tasks: taskId,
                },
            }
        );
        res.status(200).json({
            message: "Task deleted successfully",
        });

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

const getCommentsByTaskId = async (req, res) => {
    try {
        const { taskId } = req.params;
        const comments = await Comment.find({ task: taskId }).populate("author", "name profilePicture").sort({ createdAt: -1 });

        res.status(200).json(comments)
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}
const addComment = async (req, res) => {
    try {
        const { taskId } = req.params;
        const { text } = req.body;

        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        const project = await Project.findById(task.project);

        if (!project) {
            return res.status(404).status({ message: "Project not found" });
        }

        const isMember = project.members.some(
            (member) => member.user.toString() == req.user._id.toString()
        );

        if (!isMember) {
            return res.status(403).json({ message: "You are not a member of this projecgt" });
        }

        const newComment = await Comment.create({
            text,
            task: taskId,
            author: req.user._id,
        })

        task.comment.push(newComment._id);
        await task.save();

        await recordActivity(req.user._id, "added_comment", "Task", taskId, {
            description: `added comment ${text.substring(0, 50) + (text.length > 50 ? "..." : "")}`
        })
        res.status(201).json(newComment);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

const getActivityByResourceId = async (req, res) => {
    try {
        const { resourceId } = req.params;
        const activity = await ActivityLog.find({ resourceId }).populate("user", "name profilePicture").sort({ createdAt: -1 });
        res.status(200).json(activity);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export {
    getMyTask,
    createTask,
    getTaskById,
    updateSubTask,
    updateTaskAssignees,
    updateTaskDescription,
    updateTaskPriority,
    updateTaskStatus,
    updateTaskTitle,
    archivedTask,
    addSubTask,
    watchTask,
    deleteTask,
    getCommentsByTaskId,
    addComment,
    getActivityByResourceId,
    getArchivedTask,
}