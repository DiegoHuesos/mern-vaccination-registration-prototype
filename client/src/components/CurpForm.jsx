import React, { Component } from 'react';

export default class CreateUser extends Component {
  constructor(props) {
    super(props);

    this.onChangeUsername = this.onChangeUsername.bind(this);
    this.onSubmit = this.onSubmit.bind(this);

    this.state = {
      username: ''
    }
  }

  onChangeUsername(e) {
    this.setState({
      username: e.target.value
    })
  }

  onSubmit(event) {
    event.preventDefault();
    this.props.history.push("/datos");
  }

  render() {
    return (
        <div className="curp-div">
            <div className="curp-container">
                <div className="local-header">
                    <p className="text-local-header">Tengo 60 años cumplidos y me quiero vacunar</p>
                </div>

                <div className="local-body">
                    <form className="curp-form" onSubmit={this.onSubmit}>
                        <div className="form-group"> 
                            <input  type="text" placeholder="Introducir CURP"
                                required
                                className="form-control"
                                value={this.state.username}
                                onChange={this.onChangeUsername}
                            />
                        </div>
                        <div className="form-group">
                            <input type="submit" value="Confirmar CURP" className="btn btn-primary"/>
                        </div>
                        <div>
                            <a target='_blank' rel="noopener noreferrer" href="https://www.gob.mx/curp/">¿No conoces tu CURP?</a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
  }
}