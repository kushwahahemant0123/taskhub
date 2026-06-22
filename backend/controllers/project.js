import Project from "../models/project.js"
import Task from "../models/task.js";
import Workspace from "../models/workspace.js";


const createProject = async (req, res) => {
    try {
        const { workspaceId } = req.params;
        const { title, description, status, startDate, dueDate, tags, members } = req.body;

        const workspace = await Workspace.findById(workspaceId);
        console.log(workspace)

        if (!workspace) {
            return res.status(404).json({
                message: 'Workspace not found',
            })
        }

        const isMember = workspace.members.some(
            (member => member.user.toString() === req.user._id.toString())
        );

        if (!isMember) {
            return req.status(403).json({ message: "You are not a member of this workspace" })
        }

        const tagArray = tags ? tags.split(",") : [];

        const newProject = await Project.create({
            title,
            description,
            status,
            startDate,
            dueDate,
            tags: tagArray,
            workspace: workspaceId,
            members,
            createdBy: req.user._id,
        });

        workspace.projects.push(newProject._id);
        await workspace.save();

        return res.status(201).json(newProject);

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        })
    }
}


const getProjectDetails = async (req, res) => {
    try {

        const { projectId } = req.params;
        const project = await Project.findById(projectId);

        if (!project) {
            return res.status(404).json({
                message: "Project not found",

            });
        }

        const isMember = project.members.some(
            (member => member.user.toString() === req.user._id.toString())
        );

        if (!isMember) {
            return res.status(403).json({
                message: "You are not a member of this project",
            })
        }

        res.status(200).json(project);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error",
        });
    }
}

const getProjectTasks = async (req, res) => {
    try {
        const { projectId } = req.params;
        const project = await Project.findById(projectId).populate("members.user");

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            })
        }
        const isMember = project.members.some(
            (member) => member.user._id.toString() === req.user._id.toString()
        );

        if (!isMember) {
            return res.status(403).json({ message: "You are not a member of this project", })
        }

        const tasks = await Task.find({
            project: projectId,
            isArchived: false,
        }).populate("assignees", "name profilePicture").sort({ createdAt: -1 });

        res.status(200).json({
            project, tasks
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error"
        })
    }
}

// const updateProject = async (req, res) => {
//     try {
//         const data = req.body;
//         const { projectId } = req.params;

//         console.log(data);
//         const project = await Project.findById(projectId);
//         if (!project) {
//             res.status(404).json({ message: "Project not found!" })
//         }

//         const isMember = project.members.some(
//             (member) => member.user._id.toString() === req.user._id.toString()
//         );
//         if (!isMember) {
//             return res.status(403).json({ message: "You are not a member of this project", })
//         }
//         const workspace = await Workspace.findById(project.workspace);
//         const workspaceMember =
//             workspace.members.find(
//                 (member) =>
//                     member.user.toString() ===
//                     req.user._id.toString()
//             );

//         const projectMember =
//             project.members.find(
//                 (member) =>
//                     member.user.toString() ===
//                     req.user._id.toString()
//             );

//         const canUpdateProject =
//             workspaceMember?.role === "owner" ||
//             workspaceMember?.role === "admin" ||

//             projectMember?.role === "manager";

//         if (!canUpdateProject) {

//             return res.status(403).json({
//                 message:
//                     "You are not authorized to update this project",
//             });
//         }




//         const updatedProject = await Project.findByIdAndUpdate(
//             projectId,
//             data,
//             { new: true }
//         );

//         return res.status(200).json({
//             message:
//                 "Project updated successfully",

//             project: data,
//         });
//     } catch (error) {
//         console.log(error);
//         return res.status(500).json({ message: "Internal server error" })
//     }
// }

const updateProject = async (req, res) => {

    try {

        const data = req.body;

        const { projectId } = req.params;

        const project =
            await Project.findById(projectId);

        if (!project) {

            return res.status(404).json({
                message: "Project not found!",
            });
        }

        // check project membership
        const isMember =
            project.members.some(
                (member) =>
                    member.user.toString() ===
                    req.user._id.toString()
            );

        if (!isMember) {

            return res.status(403).json({
                message:
                    "You are not a member of this project",
            });
        }

        // get workspace
        const workspace =
            await Workspace.findById(
                project.workspace
            );

        if (!workspace) {

            return res.status(404).json({
                message:
                    "Workspace not found",
            });
        }

        // workspace member
        const workspaceMember =
            workspace.members.find(
                (member) =>
                    member.user.toString() ===
                    req.user._id.toString()
            );

        // project member
        const projectMember =
            project.members.find(
                (member) =>
                    member.user.toString() ===
                    req.user._id.toString()
            );

        // can update project?
        const canUpdateProject =
            workspaceMember?.role ===
            "owner" ||

            workspaceMember?.role ===
            "admin" ||

            projectMember?.role ===
            "manager";

        if (!canUpdateProject) {

            return res.status(403).json({
                message:
                    "You are not authorized to update this project",
            });
        }

        // current user role
        const currentUserRole =
            workspaceMember?.role ===
                "owner" ||

                workspaceMember?.role ===
                "admin"

                ? "owner"

                : projectMember?.role;

        // fields allowed by role
        const editableFieldsByRole = {

            owner: [
                "title",
                "description",
                "status",
                "startDate",
                "dueDate",
                "tags",
                "members",
            ],

            manager: [
                "title",
                "description",
                "status",
                "startDate",
                "dueDate",
                "tags",
                "members",
            ],

            contributor: [],

            viewer: [],
        };

        // allowed fields
        const allowedFields =
            editableFieldsByRole[
            currentUserRole
            ] || [];

        // safe data
        const safeData = {};

        for (const key of Object.keys(data)) {

            if (
                allowedFields.includes(key)
            ) {

                safeData[key] =
                    data[key];
            }
        }

        // MEMBERS VALIDATION
        if (safeData.members) {

            // creator must exist
            const creatorStillExists =
                safeData.members.some(
                    (member) =>
                        member.user.toString() ===
                        project.createdBy.toString()
                );

            if (!creatorStillExists) {

                return res.status(403).json({
                    message:
                        "Project creator cannot be removed",
                });
            }

            // validate every member
            for (const updatedMember of safeData.members) {

                // existing member
                const existingMember =
                    project.members.find(
                        (member) =>
                            member.user.toString() ===
                            updatedMember.user.toString()
                    );

                // newly added member
                if (!existingMember) {

                    // manager cannot add manager
                    if (
                        currentUserRole ===
                        "manager" &&

                        updatedMember.role ===
                        "manager"
                    ) {

                        return res.status(403).json({
                            message:
                                "Managers cannot assign manager role",
                        });
                    }

                    continue;
                }

                const oldRole =
                    existingMember.role;

                const newRole =
                    updatedMember.role;

                // self immutable
                const isSelf =
                    updatedMember.user.toString() ===
                    req.user._id.toString();

                if (
                    isSelf &&
                    oldRole !== newRole
                ) {

                    return res.status(403).json({
                        message:
                            "You cannot change your own role",
                    });
                }

                // creator immutable
                const isProjectCreator =
                    updatedMember.user.toString() ===
                    project.createdBy.toString();

                if (
                    isProjectCreator &&
                    oldRole !== newRole
                ) {

                    return res.status(403).json({
                        message:
                            "Project creator role cannot be changed",
                    });
                }

                // manager hierarchy rules
                if (
                    currentUserRole ===
                    "manager"
                ) {

                    // cannot modify managers
                    if (
                        oldRole ===
                        "manager" &&

                        oldRole !== newRole
                    ) {

                        return res.status(403).json({
                            message:
                                "Managers cannot modify managers",
                        });
                    }

                    // cannot assign manager
                    if (
                        newRole ===
                        "manager" &&

                        oldRole !==
                        "manager"
                    ) {

                        return res.status(403).json({
                            message:
                                "Managers cannot assign manager role",
                        });
                    }
                }
            }
        }

        // update project
        const updatedProject =
            await Project.findByIdAndUpdate(
                projectId,
                safeData,
                {
                    new: true,
                    runValidators: true,
                }
            );

        return res.status(200).json({
            message:
                "Project updated successfully",

            project: updatedProject,
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message:
                "Internal server error",
        });
    }
};


export {
    createProject,
    getProjectDetails,
    getProjectTasks,
    updateProject,
}