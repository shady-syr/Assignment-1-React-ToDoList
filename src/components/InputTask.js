import React, { Component } from 'react'

class InputTask extends Component {
    constructor(props) {
        super(props)

        this.state = {
            title: '',
            description: '',
        }
    }

    handleTitleChange = (e) => {
        this.setState({ title: e.target.value })
    }

    handleDescriptionChange = (e) => {
        this.setState({ description: e.target.value })
    }

    handleAddClick = () => {
        if (this.state.title.trim() === '') {
            alert('Please Enter a Task Name')
            return
        }
        const newTask = {
            id: new Date().toISOString(),
            title: this.state.title,
            description: this.state.description
        }

        if (this.props.onTaskAdd) {
            this.props.onTaskAdd(newTask)
        } else {
        }

        this.setState({
            title: '',
            description: ''
        })
    }

    render() {
        return (
            <div>
                <h2>Add a New Task </h2>

                <div className="mb-4">
                    <input
                        type='text'
                        className="form-control"
                        placeholder='Enter task name'
                        value={this.state.title}
                        onChange={this.handleTitleChange}
                    />
                </div>

                <div className="mb-4">
                    <textarea
                        placeholder='Enter Description'
                        className="form-control"
                        rows='3'
                        value={this.state.description}
                        onChange={this.handleDescriptionChange}
                    />
                </div>

                <button
                    className='btn btn-primary'
                    onClick={this.handleAddClick}
                > Add Task
                </button>
            </div>
        )
    }
}

export default InputTask