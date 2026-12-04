import React, { Component } from 'react';
import { formatTime } from '../utils/format';


export default class LocalClock extends Component {
  state = {
    now: Date.now(),
  };


  componentDidMount() {
    this.timer = setInterval(() => this.setState({ now: Date.now() }), 1000 * 30);
  }


  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    const local = new Date(this.state.now + this.props.timezone * 1000);
    return <p className="local-time">Local time {formatTime(local)}</p>;
  }
}