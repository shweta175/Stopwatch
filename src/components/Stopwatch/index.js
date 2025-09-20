import {Component} from 'react'
import './index.css'

class Stopwatch extends Component {
  state = {
    isTiming: false,
    isStart: 0,
  }

  updateTime = () => {
    this.setState(prevState => ({
      isStart: prevState.isStart + 1,
    }))
  }

  onClickStart = () => {
    this.timer = setInterval(this.updateTime, 1000)
    this.setState({isTiming: true})
  }

  onClickStop = () => {
    clearInterval(this.timer)
    this.setState({isTiming: false})
  }

  onClickReset = () => {
    clearInterval(this.timer)
    this.setState({isTiming: false, isStart: 0})
  }

  isSecond = () => {
    const {isStart} = this.state
    const second = Math.floor(isStart % 60)

    if (second < 10) {
      return `0${second}`
    }
    return second
  }

  isMinute = () => {
    const {isStart} = this.state
    const minute = Math.floor(isStart / 60)
    if (minute < 10) {
      return `0${minute}`
    }
    return minute
  }

  render() {
    const time = `${this.isMinute()}:${this.isSecond()}`
    return (
      <div className="bg-container">
        <div className="container">
          <h1 className="heading">Stopwatch</h1>
          <div className="time-watch">
            <div className="content">
              <img
                src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
                alt="stopwatch"
                className="image"
              />
              <p>Timer</p>
            </div>
            <h1>{time}</h1>
            <div className="time-button">
              <button
                className="btn1 button"
                type="button"
                onClick={this.onClickStart}
              >
                Start
              </button>
              <button
                className="btn2 button"
                type="button"
                onClick={this.onClickStop}
              >
                Stop
              </button>
              <button
                className="btn3 button"
                type="button"
                onClick={this.onClickReset}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
