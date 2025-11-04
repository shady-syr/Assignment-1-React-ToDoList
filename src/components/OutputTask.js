import React, { Component } from 'react'

class OutputTask extends Component {

    handleDelete = (taskId) => {
        if (this.props.onTaskDelete) {
            this.props.onTaskDelete(taskId)
        } else {
        }
    }

    render() {
        const { tasks } = this.props
        if (tasks.length === 0) {
            return (
                <div>
                    <h2>Tasks List</h2>
                    <p>No tasks yet. Add one to get started!</p>
                </div>
            )
        }
        return (
            <div>
                <h2>Tasks List</h2>
                <ul className="output-List">
                    {tasks.map((task) => (
                        <li key={task.id}>
                            <div>
                                <h4>{task.title}</h4>
                                <p>{task.description}</p>
                            </div>
                            <button
                                className='btn btn-danger btn-sm'
                                onClick={() => this.handleDelete(task.id)}
                                type="button"
                            >
                                Done
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }
}

export default OutputTask