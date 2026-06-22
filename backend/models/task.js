import mongoose, { Schema } from 'mongoose';


const taskSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        trim: true,
    },
    project: {
        type: Schema.Types.ObjectId,
        ref: 'Project',
        required: true,

    },
    status: {
        type: String,
        enum: ['To Do', 'In Progress', 'Review', 'Done'],
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium',
    },
    assignees: [{
        type: Schema.Types.ObjectId,
        ref: 'User',

    }],
    watchers: [
        {
            type: Schema.Types.ObjectId,
            ref: 'User',
        }
    ],
    dueDate: {
        type: Date,
    },
    completedAt: {
        type: Date,
    },
    estimateHours: {
        type: Number,
        min: 0,
    },
    actualHours: {
        type: Number,
        min: 0,
    },
    tags: [{
        type: String,
    }],
    subTasks: [
        {
            title: {
                type: String,
                required: true,
            },
            completed: {
                type: Boolean,
                required: true,
            },
        },
    ],
    comments: [{ type: Schema.Types.ObjectId, ref: "Comment" }],

    attachments: [
        {
            fileName: {
                type: String,
                required: true
            },
            fileUrl: {
                type: String,
                required: true
            },
            fileType: {
                type: String

            },
            fileSize: {
                type: Number
            },
            uploadedBy: {
                type: Schema.Types.ObjectId,
                ref: "User"
            },
            uploadedAt: {
                type: Date,
                default: Date.now
            },
        },
    ],
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User", required: true
    },
    isArchived: {
        type: Boolean,
        default: false
    },
},
    { timestamps: true }
);

const Task = mongoose.model('Task', taskSchema);

export default Task;