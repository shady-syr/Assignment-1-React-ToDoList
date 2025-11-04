import React, { Component } from 'react'
import './App.css'
import InputTask from './components/InputTask'
import OutputTask from './components/OutputTask'

class App extends Component {
  constructor(props) {
    super(props)

    this.state = {
      tasks: [],
    }
  }

  handleTaskAdd = (newTask) => {
    const updatedTasks = [...this.state.tasks, newTask]
    this.setState({ tasks: updatedTasks });
  }

  handleTaskDelete = (taskId) => {
    const updatedTasks = this.state.tasks.filter(task => task.id !== taskId)
    this.setState({ tasks: updatedTasks })
  }

  render() {
    return (
      <div>
        <InputTask onTaskAdd={this.handleTaskAdd} />
        <OutputTask
          tasks={this.state.tasks}
          onTaskDelete={this.handleTaskDelete}
        />
      </div>
    )
  }
}

export default App
